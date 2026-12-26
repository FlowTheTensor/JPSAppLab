package localfolder

import (
	"archive/tar"
	"archive/zip"
	"compress/gzip"
	"errors"
	"io/fs"
	"os"
	"path/filepath"
	"slices"
	"strings"
	"testing"
)

const manifest = "schema: 1\nname: 'Würfel: 1/2'\ntarget: unoq\ncreated_at: 2026-12-01T10:00:00Z\n"

type entry struct{ name, content string }

func makeArd(t *testing.T, entries ...entry) string {
	t.Helper()
	archive := filepath.Join(t.TempDir(), "wuerfel.ard")
	file, err := os.Create(archive)
	if err != nil {
		t.Fatal(err)
	}
	zipped := gzip.NewWriter(file)
	w := tar.NewWriter(zipped)
	for _, e := range entries {
		header := &tar.Header{Name: e.name, Mode: 0o644, Size: int64(len(e.content)), Typeflag: tar.TypeReg}
		if target, ok := strings.CutPrefix(e.content, "-> "); ok {
			header.Typeflag, header.Linkname, header.Size = tar.TypeSymlink, target, 0
		}
		if err := w.WriteHeader(header); err != nil {
			t.Fatal(err)
		}
		if header.Size > 0 {
			if _, err := w.Write([]byte(e.content)); err != nil {
				t.Fatal(err)
			}
		}
	}
	if err := errors.Join(w.Close(), zipped.Close(), file.Close()); err != nil {
		t.Fatal(err)
	}
	return archive
}

func makeZip(t *testing.T, entries ...entry) string {
	t.Helper()
	archive := filepath.Join(t.TempDir(), "Mein Export.zip")
	file, err := os.Create(archive)
	if err != nil {
		t.Fatal(err)
	}
	w := zip.NewWriter(file)
	for _, e := range entries {
		out, err := w.Create(e.name)
		if err != nil {
			t.Fatal(err)
		}
		if _, err := out.Write([]byte(e.content)); err != nil {
			t.Fatal(err)
		}
	}
	if err := errors.Join(w.Close(), file.Close()); err != nil {
		t.Fatal(err)
	}
	return archive
}

func filesIn(t *testing.T, root string) []string {
	t.Helper()
	files := []string{}
	err := filepath.WalkDir(root, func(p string, d fs.DirEntry, err error) error {
		if err == nil && !d.IsDir() {
			rel, _ := filepath.Rel(root, p)
			files = append(files, filepath.ToSlash(rel))
		}
		return err
	})
	if err != nil {
		t.Fatal(err)
	}
	return files
}

func TestUnpackRelease(t *testing.T) {
	folders := Load(filepath.Join(t.TempDir(), "folders.json"))
	parent := t.TempDir()
	archive := makeArd(t,
		entry{"w-unoq/custom-ei/m1/model.eim", "x"},
		entry{"w-unoq/data/scores.json", "[]"},
		entry{"w-unoq/prebuild/venv/bin/python", "-> /usr/bin/python3"},
		entry{"w-unoq/prebuild/app-compose.yaml", "services: {}"},
		entry{"w-unoq/release.yaml", manifest},
		entry{"w-unoq/src/app.yaml", "name: Würfel"},
		entry{"w-unoq/src/python/main.py", "print()"},
		entry{"w-unoq/src/link", "-> /etc/passwd"},
	)
	want := []string{"app.yaml", "data/scores.json", "python/main.py"}
	for _, name := range []string{"Würfel- 1-2", "Würfel- 1-2 2"} {
		got, err := folders.UnpackApp(archive, parent)
		if err != nil {
			t.Fatal(err)
		}
		if got.Folder != filepath.Join(parent, name) || !got.HasModels {
			t.Errorf("got %+v, want %s", got, name)
		}
		if files := filesIn(t, got.Folder); !slices.Equal(files, want) {
			t.Errorf("files = %v", files)
		}
		if text, err := folders.Read(got.Folder, "python/main.py"); err != nil || text != "print()" {
			t.Errorf("main.py = %q, %v", text, err)
		}
	}
}

func TestUnpackZip(t *testing.T) {
	folders := Load(filepath.Join(t.TempDir(), "folders.json"))
	for prefix, name := range map[string]string{"": "Mein Export", "blinker/": "blinker"} {
		archive := makeZip(t, entry{prefix + "app.yaml", "name: Blinker"}, entry{prefix + "python/main.py", "1"},
			entry{prefix + "python/__pycache__/a.pyc", "1"}, entry{prefix + ".cache/x", "1"})
		got, err := folders.UnpackApp(archive, t.TempDir())
		if err != nil {
			t.Fatal(err)
		}
		if filepath.Base(got.Folder) != name || got.HasModels {
			t.Errorf("got %+v, want %s", got, name)
		}
		if files := filesIn(t, got.Folder); !slices.Equal(files, []string{"app.yaml", "python/main.py"}) {
			t.Errorf("files = %v", files)
		}
	}
}

func TestUnpackRefused(t *testing.T) {
	folders := Load(filepath.Join(t.TempDir(), "folders.json"))
	text := filepath.Join(t.TempDir(), "text.ard")
	if err := os.WriteFile(text, []byte("no archive"), 0o600); err != nil {
		t.Fatal(err)
	}
	app, release := entry{"w/src/app.yaml", "name: x"}, entry{"w/release.yaml", manifest}
	for what, archive := range map[string]string{
		"not packed":    text,
		"no manifest":   makeArd(t, app),
		"no app":        makeArd(t, release),
		"outside":       makeArd(t, release, app, entry{"w/src/../../evil", "x"}),
		"outside, data": makeArd(t, release, app, entry{"w/data/../../evil", "x"}),
		"absolute":      makeArd(t, release, app, entry{"w/src//etc/evil", "x"}),
		"drive":         makeArd(t, release, app, entry{"w/src/C:/evil", "x"}),
		"backslash":     makeArd(t, release, app, entry{`w/src/..\evil`, "x"}),
		"zip, no app":   makeZip(t, entry{"a/b/app.yaml", "name: x"}),
		"zip, outside":  makeZip(t, entry{"app.yaml", "name: x"}, entry{"../evil", "x"}),
	} {
		parent := t.TempDir()
		var coded *Error
		if _, err := folders.UnpackApp(archive, parent); !errors.As(err, &coded) || coded.Code != CodeNoArchive {
			t.Errorf("%s: %v", what, err)
		}
		if files := filesIn(t, filepath.Dir(parent)); slices.ContainsFunc(files, func(f string) bool { return strings.Contains(f, "evil") }) {
			t.Errorf("%s: wrote %v", what, files)
		}
		if left, _ := os.ReadDir(parent); len(left) > 0 {
			t.Errorf("%s: left %v", what, left)
		}
	}

	maxUnpacked = 10
	defer func() { maxUnpacked = 200 << 20 }()
	var coded *Error
	if err := CheckArchive(makeArd(t, release, app, entry{"w/src/big", "12345678901"})); !errors.As(err, &coded) || coded.Code != CodeArchiveTooLarge {
		t.Errorf("too large: %v", err)
	}
}
