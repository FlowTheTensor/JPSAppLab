package localfolder

import (
	"errors"
	"os"
	"path/filepath"
	"testing"
)

func TestCreateApp(t *testing.T) {
	folders := Load(filepath.Join(t.TempDir(), "folders.json"))
	parent := t.TempDir()
	root, err := folders.CreateApp(parent, "Mein Würfel")
	if err != nil {
		t.Fatal(err)
	}
	yaml, err := folders.Read(root, "app.yaml")
	if err != nil || yaml != "name: \"Mein Würfel\"\nicon: 😀\nports: []\nbricks: []\n" {
		t.Errorf("app.yaml = %q, %v", yaml, err)
	}
	if _, err := os.Stat(filepath.Join(root, "sketch", "sketch.yaml")); err != nil {
		t.Error(err)
	}

	for name, code := range map[string]string{"Mein Würfel": CodeExists, "a/b": CodeName, "..": CodeName, "": CodeName, "a:b": CodeName, "a.": CodeName} {
		var coded *Error
		if _, err := folders.CreateApp(parent, name); !errors.As(err, &coded) || coded.Code != code {
			t.Errorf("CreateApp(%q) = %v, want %s", name, err, code)
		}
	}
}
