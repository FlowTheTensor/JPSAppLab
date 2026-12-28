// Package boardcopy copies an app folder between this computer and the connected board.
//
// The folder on the computer is the original, the one on the board a copy. The board keeps a list of what the last upload
// wrote, outside of the app. It tells a file that was changed on the board from one that is only out of date, and a file
// that was deleted on the computer from one that the app made.
package boardcopy

import (
	"archive/tar"
	"bytes"
	"compress/gzip"
	"context"
	"crypto/rand"
	"crypto/sha256"
	"encoding/base64"
	"encoding/hex"
	"errors"
	"fmt"
	"io"
	"io/fs"
	"maps"
	"os"
	"path"
	"path/filepath"
	"regexp"
	"slices"
	"strings"

	"github.com/arduino/arduino-app-cli/pkg/board/remote"

	boardfs "app-lab-desktop/internal/fs"
)

const (
	CodeNotApp   = "ERR_COPY_NOT_APP"
	CodeAppYaml  = "ERR_COPY_APP_YAML"
	CodeTooLarge = "ERR_COPY_TOO_LARGE"
	CodeFull     = "ERR_COPY_BOARD_FULL"
	CodeExists   = "ERR_LOCAL_EXISTS"
)

const (
	maxSize   = 200 << 20
	boardUser = "arduino"
	// dataDir is where an app keeps what it collects. The board's own files in it always win.
	dataDir = "data"
)

// Error carries a code that the frontend words for the user.
type Error struct {
	Code    string `json:"code"`
	Message string `json:"message"`
}

func (e *Error) Error() string     { return e.Message }
func (e *Error) ErrorCode() string { return e.Code }

// Result is what an upload did. With Conflicts it did nothing: these files differ on the board from the last upload, and
// the upload would replace or delete them.
type Result struct {
	AppID     string   `json:"appId"`
	Folder    string   `json:"folder"`
	Conflicts []string `json:"conflicts"`
	Written   int      `json:"written"`
	Deleted   int      `json:"deleted"`
}

// The scripts get their paths as arguments, never as part of the text. Entries end in NUL, because a name can hold
// anything else and adb on Windows rewrites line ends.
const (
	scanScript = `set -e
if [ -d "$1" ]; then cd "$1"
find . \( -path ./.cache -o -path ./data -o -name __pycache__ \) -prune -o -type f -exec sha256sum -z {} +
printf 'data\0'
[ ! -d data ] || find ./data -type f -print0
else printf 'data\0'; fi
printf 'last\0'
[ ! -f "$2" ] || cat "$2"
printf 'end\0'`

	// The archive comes in on stdin, in base64 because adb on Windows rewrites line ends. One command does it all: each
	// one costs a process on the laptop and a way to the board. Everything is unpacked and complete before the first file
	// of the app changes. Over USB the script runs as root, and the folders must still belong to the board's user.
	applyScript = `set -e
own() { if [ "$(id -u)" = 0 ] && id "$user" >/dev/null 2>&1; then chown "$user:$user" "$@"; fi; }
user=$4
state=$(dirname "$3")
uploads=$(dirname "$2")
trap 'cd /; rm -rf "$3"' EXIT
mkdir -p "$uploads" "$3"
own "$state" "$uploads" "$3"
cd "$3"
base64 -d > upload.tgz
gzip -t upload.tgz
tar -xzf upload.tgz
mkdir -p "$1"
(cd "$1" && xargs -0 -r rm -f --) < deleted
cp -a --remove-destination files/. "$1"/
mv -f list "$2"
sync`

	packScript = `set -e
cd "$1"
[ -f app.yaml ]
tar -czf "$2" --exclude=./.cache --exclude=./data --exclude=__pycache__ .`

	listScript = `cd "$1" || exit 1
for d in *; do [ ! -f "$d/app.yaml" ] || printf '%s\0' "$d"; done
printf 'end\0'`
)

type hashes map[string]string

func hashOf(content []byte) string {
	sum := sha256.Sum256(content)
	return hex.EncodeToString(sum[:])
}

// FolderName is the name the board accepts for the app in the local folder root.
func FolderName(root string) string {
	name := strings.NewReplacer("ä", "ae", "ö", "oe", "ü", "ue", "Ä", "Ae", "Ö", "Oe", "Ü", "Ue", "ß", "ss").Replace(filepath.Base(root))
	name = regexp.MustCompile(`[^a-zA-Z0-9_ -]+`).ReplaceAllString(name, "-")
	name = strings.TrimRight(strings.TrimLeft(name, "_ -"), " -")
	if name == "" {
		return "app"
	}
	return name
}

func skipped(rel string, isDir bool) bool {
	name := path.Base(rel)
	if isDir {
		return rel == ".cache" || name == ".git" || name == "__pycache__"
	}
	return name == ".DS_Store" || strings.EqualFold(name, "desktop.ini") || strings.EqualFold(name, "thumbs.db")
}

func readFolder(root string) (map[string][]byte, error) {
	files := map[string][]byte{}
	size := int64(0)
	err := filepath.WalkDir(root, func(p string, d fs.DirEntry, err error) error {
		if err != nil || p == root {
			return err
		}
		rel, err := filepath.Rel(root, p)
		if err != nil {
			return err
		}
		rel = filepath.ToSlash(rel)
		if skipped(rel, d.IsDir()) {
			if d.IsDir() {
				return fs.SkipDir
			}
			return nil
		}
		// Only links are left out: Go does not call a OneDrive file on Windows a regular file.
		if d.IsDir() || d.Type()&fs.ModeSymlink != 0 {
			return nil
		}
		info, err := d.Info()
		if err != nil {
			return err
		}
		if size += info.Size(); size > maxSize {
			return &Error{CodeTooLarge, "the folder is too large to upload"}
		}
		files[rel], err = os.ReadFile(p)
		return err
	})
	if err != nil {
		return nil, err
	}
	for _, needed := range []string{"app.yaml", "python/main.py"} {
		if _, ok := files[needed]; !ok {
			return nil, &Error{CodeNotApp, needed + " is missing"}
		}
	}
	return files, nil
}

type boardState struct {
	files hashes          // without data
	data  map[string]bool // the files in data
	last  hashes          // what the last upload wrote
}

func parseHash(entry string) (rel, hash string, err error) {
	hash, rel, ok := strings.Cut(entry, "  ")
	if !ok || len(hash) != sha256.Size*2 {
		return "", "", fmt.Errorf("unexpected answer from the board: %q", entry)
	}
	return strings.TrimPrefix(rel, "./"), hash, nil
}

func parseScan(out []byte) (boardState, error) {
	state := boardState{files: hashes{}, data: map[string]bool{}, last: hashes{}}
	section := "files"
	for entry := range strings.SplitSeq(string(out), "\x00") {
		switch {
		case entry == "data" || entry == "last":
			section = entry
		case entry == "end":
			return state, nil
		case section == "data":
			state.data[strings.TrimPrefix(entry, "./")] = true
		default:
			rel, hash, err := parseHash(entry)
			if err != nil {
				return state, err
			}
			if section == "files" {
				state.files[rel] = hash
			} else {
				state.last[rel] = hash
			}
		}
	}
	return state, errors.New("the board's answer is not complete")
}

func run(ctx context.Context, conn remote.RemoteConn, script string, args ...string) ([]byte, error) {
	out, err := conn.GetCmd("sh", append([]string{"-c", script, "sh"}, args...)...).Output(ctx)
	return checked(out, err)
}

// runWithInput runs script like run and sends it input, in base64.
func runWithInput(conn remote.RemoteConn, input []byte, script string, args ...string) ([]byte, error) {
	stdin, stdout, stderr, closer, err := conn.GetCmd("sh", append([]string{"-c", script, "sh"}, args...)...).Interactive()
	if err != nil {
		return nil, err
	}
	go func() {
		// A failed write ends the input early. The script notices that, so its exit status tells.
		encoder := base64.NewEncoder(base64.StdEncoding, stdin)
		_, _ = encoder.Write(input)
		_ = encoder.Close()
		_ = stdin.Close()
	}()
	var problems []byte
	done := make(chan struct{})
	go func() {
		defer close(done)
		problems, _ = io.ReadAll(stderr)
	}()
	out, _ := io.ReadAll(stdout)
	<-done
	return checked(append(out, problems...), closer())
}

func checked(out []byte, err error) ([]byte, error) {
	if err == nil {
		return out, nil
	}
	if bytes.Contains(out, []byte("No space left on device")) {
		return nil, &Error{CodeFull, "the board's storage is full"}
	}
	return nil, fmt.Errorf("the board refused the command: %w: %s", err, bytes.TrimSpace(out))
}

// makeStateDir makes each level on its own: over USB only the last one would belong to the board's user.
func makeStateDir(conn remote.RemoteConn, appsDir string, below ...string) (string, error) {
	dir := path.Join(path.Dir(appsDir), ".jps-app-lab")
	for _, name := range append([]string{""}, below...) {
		dir = path.Join(dir, name)
		if err := conn.MkDirAll(dir); err != nil {
			return "", err
		}
	}
	return dir, nil
}

func listPath(appsDir, folder string) string {
	return path.Join(path.Dir(appsDir), ".jps-app-lab", "uploads", folder)
}

func formatList(list hashes) []byte {
	var b bytes.Buffer
	for _, rel := range slices.Sorted(maps.Keys(list)) {
		fmt.Fprintf(&b, "%s  ./%s\x00", list[rel], rel)
	}
	return b.Bytes()
}

// Upload makes the app on the board the same as the local folder root. Files that the board has on its own stay, and so
// does what the app collected in data. Unless force is set, it changes nothing when that would lose a change made on the
// board.
func Upload(ctx context.Context, conn remote.RemoteConn, appsDir, root string, force bool) (Result, error) {
	folder := FolderName(root)
	result := Result{
		AppID:     base64.RawURLEncoding.EncodeToString([]byte("user:" + folder)),
		Folder:    folder,
		Conflicts: []string{},
	}
	local, err := readFolder(root)
	if err != nil {
		return result, err
	}
	// The board shows an app without a name, too, but drops one that it cannot read.
	if problem := boardfs.CheckAppYaml(string(local["app.yaml"])); problem != nil && problem.Kind != "name" {
		return result, &Error{CodeAppYaml, fmt.Sprintf("app.yaml has a problem (%s) in line %d", problem.Kind, problem.Line)}
	}
	appDir := path.Join(appsDir, folder)
	out, err := run(ctx, conn, scanScript, appDir, listPath(appsDir, folder))
	if err != nil {
		return result, err
	}
	board, err := parseScan(out)
	if err != nil {
		return result, err
	}

	list, write := hashes{}, map[string][]byte{}
	for rel, content := range local {
		if strings.HasPrefix(rel, dataDir+"/") {
			if !board.data[rel] {
				write[rel] = content
			}
			continue
		}
		list[rel] = hashOf(content)
		onBoard, exists := board.files[rel]
		if onBoard == list[rel] {
			continue
		}
		write[rel] = content
		if exists && onBoard != board.last[rel] {
			result.Conflicts = append(result.Conflicts, rel)
		}
	}
	var remove []string
	for rel, uploaded := range board.last {
		onBoard, exists := board.files[rel]
		if _, stays := local[rel]; stays || !exists {
			continue
		}
		remove = append(remove, rel)
		if onBoard != uploaded {
			result.Conflicts = append(result.Conflicts, rel)
		}
	}
	slices.Sort(result.Conflicts)
	if len(result.Conflicts) > 0 && !force {
		return result, nil
	}

	result.Conflicts = []string{}
	if len(write) == 0 && len(remove) == 0 && maps.Equal(list, board.last) {
		return result, nil // the board has it all already
	}

	archive, err := pack(write, remove, list)
	if err != nil {
		return result, err
	}
	incoming := path.Join(path.Dir(appsDir), ".jps-app-lab", "incoming-"+rand.Text())
	if _, err = runWithInput(conn, archive, applyScript, appDir, listPath(appsDir, folder), incoming, boardUser); err != nil {
		return result, err
	}
	result.Written, result.Deleted = len(write), len(remove)
	return result, nil
}

func pack(write map[string][]byte, remove []string, list hashes) ([]byte, error) {
	var b bytes.Buffer
	zipper := gzip.NewWriter(&b)
	archive := tar.NewWriter(zipper)
	add := func(name string, content []byte, isDir bool) error {
		// Over USB the commands run as root, and tar then gives the files to the user named here.
		header := &tar.Header{Name: name, Mode: 0o644, Size: int64(len(content)), Uname: boardUser, Gname: boardUser, Uid: 1000, Gid: 1000}
		if isDir {
			header.Typeflag, header.Mode = tar.TypeDir, 0o755
		}
		if err := archive.WriteHeader(header); err != nil {
			return err
		}
		_, err := archive.Write(content)
		return err
	}

	dirs := map[string]bool{"files": true}
	for rel := range write {
		for dir := path.Dir(rel); dir != "."; dir = path.Dir(dir) {
			dirs["files/"+dir] = true
		}
	}
	var err error
	for _, dir := range slices.Sorted(maps.Keys(dirs)) {
		err = errors.Join(err, add(dir+"/", nil, true))
	}
	for _, rel := range slices.Sorted(maps.Keys(write)) {
		err = errors.Join(err, add("files/"+rel, write[rel], false))
	}
	deleted := ""
	for _, rel := range remove {
		deleted += "./" + rel + "\x00"
	}
	err = errors.Join(err, add("deleted", []byte(deleted), false), add("list", formatList(list), false), archive.Close(), zipper.Close())
	return b.Bytes(), err
}

// List returns the folder names of the apps on the board.
func List(ctx context.Context, conn remote.RemoteConn, appsDir string) ([]string, error) {
	out, err := run(ctx, conn, listScript, appsDir)
	if err != nil {
		return nil, err
	}
	entries := strings.Split(string(out), "\x00")
	end := slices.Index(entries, "end")
	if end < 0 {
		return nil, errors.New("the board's answer is not complete")
	}
	return entries[:end], nil
}

// Download copies an app from the board into a new folder in parent and returns that folder. What the app collected in
// data stays on the board.
func Download(ctx context.Context, conn remote.RemoteConn, appsDir, folder, parent string) (root string, err error) {
	if folder == "" || folder != path.Base(folder) || folder == ".." || folder == "." {
		return "", fmt.Errorf("%q is not the name of an app folder", folder)
	}
	root = filepath.Join(parent, folder)
	if _, err := os.Lstat(root); err == nil {
		return "", &Error{CodeExists, root + " already exists"}
	}
	if _, err := makeStateDir(conn, appsDir, "uploads"); err != nil {
		return "", err
	}
	outgoing, err := makeStateDir(conn, appsDir, "outgoing-"+rand.Text())
	if err != nil {
		return "", err
	}
	defer func() { _ = conn.Remove(outgoing) }()
	archivePath := path.Join(outgoing, "app.tgz")
	if _, err := run(ctx, conn, packScript, path.Join(appsDir, folder), archivePath); err != nil {
		return "", err
	}
	archive, err := conn.ReadFile(archivePath)
	if err != nil {
		return "", err
	}
	defer archive.Close()

	if err := os.Mkdir(root, 0o755); err != nil {
		return "", err
	}
	list, err := unpack(archive, root)
	if err == nil {
		// Both sides are the same now, so the next upload has nothing to ask.
		err = conn.WriteFile(bytes.NewReader(formatList(list)), listPath(appsDir, folder))
	}
	if err != nil {
		_ = os.RemoveAll(root)
		return "", err
	}
	return root, nil
}

func unpack(archive io.Reader, root string) (hashes, error) {
	unzipped, err := gzip.NewReader(archive)
	if err != nil {
		return nil, err
	}
	list, size := hashes{}, int64(0)
	for files := tar.NewReader(unzipped); ; {
		header, err := files.Next()
		if errors.Is(err, io.EOF) {
			// The end of the gzip stream holds its checksum.
			_, err = io.Copy(io.Discard, unzipped)
			return list, err
		}
		if err != nil {
			return nil, err
		}
		rel := path.Clean(header.Name)
		if rel == "." || (header.Typeflag != tar.TypeReg && header.Typeflag != tar.TypeDir) {
			continue
		}
		if !filepath.IsLocal(filepath.FromSlash(rel)) {
			return nil, fmt.Errorf("%q cannot be a file name on this computer", rel)
		}
		target := filepath.Join(root, filepath.FromSlash(rel))
		if header.Typeflag == tar.TypeDir {
			if err := os.MkdirAll(target, 0o755); err != nil {
				return nil, err
			}
			continue
		}
		if size += header.Size; size > maxSize {
			return nil, &Error{CodeTooLarge, "the app is too large to copy"}
		}
		content, err := io.ReadAll(files)
		if err != nil {
			return nil, err
		}
		if err := os.MkdirAll(filepath.Dir(target), 0o755); err != nil {
			return nil, err
		}
		if err := os.WriteFile(target, content, 0o644); err != nil {
			return nil, err
		}
		list[rel] = hashOf(content)
	}
}
