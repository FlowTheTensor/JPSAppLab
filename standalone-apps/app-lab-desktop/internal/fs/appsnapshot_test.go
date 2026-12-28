package fs

import (
	"context"
	"os"
	"path/filepath"
	"strings"
	"testing"

	"github.com/arduino/arduino-app-cli/pkg/board/remote/local"
)

func TestLoadApp(t *testing.T) {
	root := filepath.Join(t.TempDir(), "mein spiel")
	for name, content := range map[string]string{
		"app.yaml":                 "name: Spiel",
		"python/main.py":           "print('hallo')\r\n",
		"python/lib/übung 1.py":    "x = 1",
		"sketch/sketch.ino":        "",
		"assets/logo.svg":          "<svg/>",
		"assets/model.bin":         "a\x00b",
		"assets/big.txt":           strings.Repeat("x", 200_000),
		"data/log.txt":             "1",
		".cache/sketch/build.json": "{}",
	} {
		p := filepath.Join(root, name)
		if err := os.MkdirAll(filepath.Dir(p), 0o755); err != nil {
			t.Fatal(err)
		}
		if err := os.WriteFile(p, []byte(content), 0o644); err != nil {
			t.Fatal(err)
		}
	}
	if err := os.Mkdir(filepath.Join(root, "leer"), 0o755); err != nil {
		t.Fatal(err)
	}

	got, err := LoadApp(context.Background(), &local.LocalConnection{}, root)
	if err != nil {
		t.Fatal(err)
	}

	for dir, want := range map[string]string{
		"":           "assets/ data/ leer/ python/ sketch/ app.yaml",
		"python":     "lib/ main.py",
		"python/lib": "übung 1.py",
		"assets":     "big.txt logo.svg model.bin",
	} {
		var names []string
		for _, node := range got.Dirs[dir] {
			name := node.Name
			if node.IsDir {
				name += "/"
			}
			names = append(names, name)
			if node.Path != filepath.Join(root, dir, node.Name) {
				t.Errorf("path of %q = %q", node.Name, node.Path)
			}
		}
		if strings.Join(names, " ") != want {
			t.Errorf("Dirs[%q] = %q, want %q", dir, names, want)
		}
	}
	// A folder whose entries were not read must be listed later, not shown as empty.
	for _, dir := range []string{"data", "leer", ".cache"} {
		if nodes, ok := got.Dirs[dir]; ok {
			t.Errorf("Dirs[%q] = %v, want it left out", dir, nodes)
		}
	}

	want := map[string]string{
		"app.yaml": "name: Spiel", "python/main.py": "print('hallo')\r\n", "python/lib/übung 1.py": "x = 1", "sketch/sketch.ino": "",
	}
	if len(got.Files) != len(want) {
		t.Errorf("Files = %v", got.Files)
	}
	for name, content := range want {
		if have, ok := got.Files[name]; !ok || have != content {
			t.Errorf("Files[%q] = %q, %v", name, have, ok)
		}
	}
}

func TestLoadAppFails(t *testing.T) {
	if _, err := LoadApp(context.Background(), &local.LocalConnection{}, filepath.Join(t.TempDir(), "weg")); err == nil {
		t.Error("a missing app must fail")
	}
	if _, err := parseSnapshot("/apps/x", []byte("H4sI")); err == nil {
		t.Error("a broken off answer must fail")
	}
}
