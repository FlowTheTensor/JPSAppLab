package fs

import (
	"archive/tar"
	"bytes"
	"compress/gzip"
	"context"
	"encoding/base64"
	"errors"
	"fmt"
	"io"
	"mime"
	"path"
	"slices"
	"sort"
	"strings"
	"time"
	"unicode/utf8"

	"github.com/arduino/arduino-app-cli/pkg/board/remote"
)

// AppSnapshot is what an app holds at one moment. It is there to show folders and files at once; what it leaves out is
// read when it is needed.
type AppSnapshot struct {
	// Dirs holds the entries of the folders by path below the app, "" for the app itself. Empty and skipped folders are left out.
	Dirs map[string][]FSNode `json:"dirs"`
	// Files holds the small text files by path below the app.
	Files map[string]string `json:"files"`
}

const (
	// A busy board must not hold up the app longer than the usual single reads would.
	snapshotTimeout    = 6 * time.Second
	maxSnapshotEntries = 5000
)

// Both parts are packed: adb on Windows rewrites line ends, and in the WLAN of a class every byte counts. The archive is
// cut off after 4 MB, and what came before the cut is used.
const snapshotScript = `cd "$1" || exit 1
find . -mindepth 1 -maxdepth 8 \( -path ./data -o -name .cache -o -name .git -o -name __pycache__ -o -name node_modules -o -name .venv \) -prune -printf '%y %P\0' -o -printf '%y %P\0' 2>/dev/null | gzip -1 | base64 -w0
echo
find . -maxdepth 8 \( -path ./data -o -name .cache -o -name .git -o -name __pycache__ -o -name node_modules -o -name .venv \) -prune -o -type f -size -257 -print0 2>/dev/null | tar -cf - --null -T - 2>/dev/null | head -c 4194304 | gzip -1 | base64 -w0
echo
echo end`

// LoadApp reads the folders and the small text files of the app at root with one command.
func LoadApp(ctx context.Context, conn remote.RemoteConn, root string) (AppSnapshot, error) {
	ctx, cancel := context.WithTimeout(ctx, snapshotTimeout)
	defer cancel()
	var out []byte
	err := retryBoardRead(root, func() error {
		var err error
		out, err = conn.GetCmd("sh", "-c", snapshotScript, "sh", root).Output(ctx)
		return err
	})
	if err != nil {
		return AppSnapshot{}, err
	}
	return parseSnapshot(root, out)
}

func parseSnapshot(root string, out []byte) (AppSnapshot, error) {
	parts := strings.Fields(string(out))
	if len(parts) != 3 || parts[2] != "end" {
		return AppSnapshot{}, errors.New("the board's answer is not complete")
	}
	packedNames, err := unpackPart(parts[0])
	if err != nil {
		return AppSnapshot{}, err
	}
	names, err := io.ReadAll(packedNames)
	if err != nil {
		return AppSnapshot{}, err
	}

	entries := strings.Split(strings.TrimSuffix(string(names), "\x00"), "\x00")
	if len(entries) > maxSnapshotEntries {
		return AppSnapshot{}, fmt.Errorf("the app has %d files", len(entries))
	}
	snapshot := AppSnapshot{Dirs: map[string][]FSNode{}, Files: map[string]string{}}
	for _, entry := range entries {
		kind, rel, ok := strings.Cut(entry, " ")
		name := path.Base(rel)
		if !ok || slices.Contains(defaultIgnorePatterns, name) {
			continue
		}
		dir := path.Dir(rel)
		if dir == "." {
			dir = ""
		}
		node := newRemoteFSNode(path.Join(root, dir), remote.FileInfo{Name: name, IsDir: kind == "d"})
		snapshot.Dirs[dir] = append(snapshot.Dirs[dir], node)
	}
	for _, nodes := range snapshot.Dirs {
		sort.Slice(nodes, func(i, j int) bool {
			if nodes[i].IsDir != nodes[j].IsDir {
				return nodes[i].IsDir
			}
			return nodes[i].Name < nodes[j].Name
		})
	}

	unpacked, err := unpackPart(parts[1])
	if err != nil {
		return AppSnapshot{}, err
	}
	for files := tar.NewReader(unpacked); ; {
		header, err := files.Next()
		if err != nil {
			return snapshot, nil // the end, or the cut
		}
		content, err := io.ReadAll(files)
		if err != nil {
			return snapshot, nil
		}
		rel := path.Clean(header.Name)
		if header.Typeflag == tar.TypeReg && isText(rel, content) {
			snapshot.Files[rel] = string(content)
		}
	}
}

func unpackPart(part string) (io.Reader, error) {
	return gzip.NewReader(base64.NewDecoder(base64.StdEncoding, strings.NewReader(part)))
}

// isText leaves out images, which GetFileContent hands over in another form.
func isText(name string, content []byte) bool {
	return !strings.Contains(mime.TypeByExtension(path.Ext(name)), "image") &&
		utf8.Valid(content) && !bytes.Contains(content, []byte{0})
}
