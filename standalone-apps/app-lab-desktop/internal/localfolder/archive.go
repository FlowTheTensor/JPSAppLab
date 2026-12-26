package localfolder

import (
	"archive/tar"
	"archive/zip"
	"compress/gzip"
	"errors"
	"fmt"
	"io"
	"io/fs"
	"os"
	"path"
	"path/filepath"
	"strings"

	"github.com/arduino/arduino-app-cli/pkg/release"
	"github.com/goccy/go-yaml"
)

const (
	CodeNoArchive = "ERR_LOCAL_NO_ARCHIVE"
	// The same code as for a folder that is too large to upload.
	CodeArchiveTooLarge = "ERR_COPY_TOO_LARGE"
)

// maxUnpacked is what a folder may hold to be uploaded to a board.
var maxUnpacked int64 = 200 << 20

// Unpacked is the result of UnpackApp.
type Unpacked struct {
	Folder string `json:"folder"`
	// HasModels tells that the archive brings AI models, which only an import on the board installs.
	HasModels bool `json:"hasModels"`
}

func badArchive(reason string) error { return &Error{CodeNoArchive, reason} }

// readArchive calls add for every file of the app in the archive, with a path relative to the app folder. The path is
// as the archive states it, so it is not to be trusted. It returns a name for the app folder.
func readArchive(archive string, add func(rel string, content io.Reader) error) (name string, hasModels bool, err error) {
	switch strings.ToLower(filepath.Ext(archive)) {
	case ".ard":
		return readRelease(archive, add)
	case ".zip":
		name, err = readZip(archive, add)
		return name, false, err
	}
	return "", false, badArchive(archive + " is neither .ard nor .zip")
}

// readRelease reads an App release: a packed folder with the app in src and its data in data. What else it holds is
// made for the board, which makes it again when the app starts there.
func readRelease(archive string, add func(rel string, content io.Reader) error) (name string, hasModels bool, err error) {
	file, err := os.Open(archive)
	if err != nil {
		return "", false, err
	}
	defer file.Close()
	unzipped, err := gzip.NewReader(file)
	if err != nil {
		return "", false, badArchive(err.Error())
	}
	defer unzipped.Close()
	files := tar.NewReader(unzipped)
	var manifest release.ReleaseManifest
	for {
		header, err := files.Next()
		if errors.Is(err, io.EOF) {
			break
		}
		if err != nil {
			return "", false, badArchive(err.Error())
		}
		_, entry, _ := strings.Cut(strings.TrimPrefix(header.Name, "./"), "/")
		top, rest, _ := strings.Cut(entry, "/")
		if top == "custom-ei" && rest != "" {
			hasModels = true
		}
		if header.Typeflag != tar.TypeReg {
			continue
		}
		switch top {
		case "release.yaml":
			if err := yaml.NewDecoder(files).Decode(&manifest); err != nil {
				return "", false, badArchive(err.Error())
			}
		case "src":
			err = add(rest, files)
		case "data":
			err = add(entry, files)
		}
		if err != nil {
			return "", false, err
		}
	}
	if manifest.Name == "" {
		return "", false, badArchive("it is not an App release")
	}
	return manifest.Name, hasModels, nil
}

// readZip reads an exported app: its files, or one folder with them.
func readZip(archive string, add func(rel string, content io.Reader) error) (string, error) {
	reader, err := zip.OpenReader(archive)
	if errors.Is(err, zip.ErrFormat) {
		return "", badArchive(err.Error())
	}
	if err != nil {
		return "", err
	}
	defer reader.Close()

	entryName := func(f *zip.File) string { return strings.ReplaceAll(f.Name, `\`, "/") }
	prefix, found := "", false
	for _, f := range reader.File {
		dir, base := path.Split(entryName(f))
		if base == "app.yaml" && strings.Count(dir, "/") <= 1 && (!found || dir == "") {
			prefix, found = dir, true
		}
	}
	if !found {
		return "", badArchive("app.yaml is missing")
	}
	for _, f := range reader.File {
		rel, ok := strings.CutPrefix(entryName(f), prefix)
		if !ok || strings.HasSuffix(rel, "/") || rel == "" || !f.Mode().IsRegular() {
			continue
		}
		content, err := f.Open()
		if err != nil {
			return "", badArchive(err.Error())
		}
		err = add(rel, content)
		content.Close()
		if err != nil {
			return "", err
		}
	}
	if prefix != "" {
		return strings.TrimSuffix(prefix, "/"), nil
	}
	return strings.TrimSuffix(filepath.Base(archive), filepath.Ext(archive)), nil
}

// folderName turns the name of an app into one that a folder can have.
func folderName(name string) string {
	name = strings.Map(func(r rune) rune {
		if r < ' ' || strings.ContainsRune(`<>:"/|?*\`, r) {
			return '-'
		}
		return r
	}, name)
	if runes := []rune(name); len(runes) > 60 {
		name = string(runes[:60])
	}
	name = strings.TrimLeft(strings.TrimRight(name, " ."), " .")
	if CheckAppName(name) != nil {
		return "App"
	}
	return name
}

// makeFreeFolder makes a new folder in parent: name, or "name 2" and so on when that exists.
func makeFreeFolder(parent, name string) (string, error) {
	for n := 1; ; n++ {
		root := filepath.Join(parent, name)
		if n > 1 {
			root = fmt.Sprintf("%s %d", root, n)
		}
		if err := os.Mkdir(root, 0o755); !errors.Is(err, fs.ErrExist) {
			return root, err
		}
	}
}

// CheckArchive reports whether the archive holds an app that UnpackApp can unpack.
func CheckArchive(archive string) error {
	_, _, err := scanArchive(archive)
	return err
}

// scanArchive checks everything before the first file is written.
func scanArchive(archive string) (name string, hasModels bool, err error) {
	size := int64(0)
	hasApp := false
	name, hasModels, err = readArchive(archive, func(rel string, content io.Reader) error {
		if skipEntry(rel) {
			return nil
		}
		// Also keeps a Windows computer from reading a name with a colon or a backslash in its own way.
		if path.Clean(rel) != rel || strings.ContainsAny(rel, `<>:"|?*\`) || !filepath.IsLocal(filepath.FromSlash(rel)) {
			return badArchive("the archive has a file with the name " + rel)
		}
		hasApp = hasApp || rel == "app.yaml"
		n, err := io.Copy(io.Discard, io.LimitReader(content, maxUnpacked-size+1))
		if err != nil {
			return badArchive(err.Error())
		}
		if size += n; size > maxUnpacked {
			return &Error{CodeArchiveTooLarge, "the app is too large"}
		}
		return nil
	})
	if err == nil && !hasApp {
		err = badArchive("app.yaml is missing")
	}
	return folderName(name), hasModels, err
}

// skipEntry leaves out what an app generates, and the mark of an installed release.
func skipEntry(rel string) bool {
	return rel == "release.yaml" || rel == ".cache" || strings.HasPrefix(rel, ".cache/") ||
		strings.Contains("/"+rel, "/__pycache__/")
}

// UnpackApp unpacks an App release (.ard) or an exported app (.zip) into a new folder in parent and opens the folder.
// It never writes into a folder that exists.
func (f *Folders) UnpackApp(archive, parent string) (Unpacked, error) {
	name, hasModels, err := scanArchive(archive)
	if err != nil {
		return Unpacked{}, err
	}
	root, err := makeFreeFolder(parent, name)
	if err != nil {
		return Unpacked{}, err
	}
	_, _, err = readArchive(archive, func(rel string, content io.Reader) error {
		if skipEntry(rel) {
			return nil
		}
		target := filepath.Join(root, filepath.FromSlash(rel))
		if err := os.MkdirAll(filepath.Dir(target), 0o755); err != nil {
			return err
		}
		file, err := os.OpenFile(target, os.O_CREATE|os.O_EXCL|os.O_WRONLY, 0o644)
		if err != nil {
			return err
		}
		_, err = io.Copy(file, content)
		return errors.Join(err, file.Close())
	})
	if err != nil {
		_ = os.RemoveAll(root)
		return Unpacked{}, err
	}
	return Unpacked{Folder: root, HasModels: hasModels}, f.Add(root)
}
