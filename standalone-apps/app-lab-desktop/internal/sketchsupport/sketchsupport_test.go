package sketchsupport

import (
	"context"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"testing"
)

func write(t *testing.T, name, content string, mode os.FileMode) {
	t.Helper()
	if err := os.MkdirAll(filepath.Dir(name), 0o755); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(name, []byte(content), mode); err != nil {
		t.Fatal(err)
	}
}

func TestInstall(t *testing.T) {
	if runtime.GOOS == "windows" {
		t.Skip("the fake arduino-cli is a shell script")
	}
	retryWait = 0
	dir, home := t.TempDir(), t.TempDir()
	write(t, filepath.Join(dir, versionFile), "1.1.0\r\n", 0o644)
	write(t, filepath.Join(dir, "staging", "packages", "a.zip"), "archive", 0o644)
	write(t, filepath.Join(dir, "data", "package_index.json"), "new", 0o644)
	write(t, filepath.Join(home, "data", "package_index.json"), "old", 0o644)
	write(t, filepath.Join(home, "staging", "packages", "other.zip"), "x", 0o644)

	// Fails once, then succeeds when everything is in place.
	cli := filepath.Join(t.TempDir(), "arduino-cli")
	write(t, cli, `#!/bin/sh
[ "$1 $2 $3 $4 $5" = "core install arduino:zephyr@1.1.0 --config-file cfg.yaml" ] || exit 3
[ "$(cat "`+home+`/data/package_index.json")" = new ] && [ -f "`+home+`/staging/packages/a.zip" ] || exit 4
[ -f "`+home+`/tried" ] || { touch "`+home+`/tried"; exit 1; }
`, 0o755)

	if err := Install(context.Background(), dir, cli, "cfg.yaml", home); err != nil {
		t.Fatal(err)
	}
	if _, err := os.Stat(filepath.Join(home, "staging", "packages", "a.zip")); !os.IsNotExist(err) {
		t.Error("the copied archive must be gone")
	}
	if _, err := os.Stat(filepath.Join(home, "staging", "packages", "other.zip")); err != nil {
		t.Error("other downloads must stay")
	}
}

// The build runs this on Windows with the real files and no network.
func TestInstallRealPackage(t *testing.T) {
	dir, cli := os.Getenv("SKETCH_SUPPORT_DIR"), os.Getenv("ARDUINO_CLI")
	if dir == "" || cli == "" {
		t.Skip("needs SKETCH_SUPPORT_DIR and ARDUINO_CLI")
	}
	t.Setenv("HTTP_PROXY", "http://127.0.0.1:9")
	t.Setenv("HTTPS_PROXY", "http://127.0.0.1:9")
	home := t.TempDir()
	config := filepath.Join(home, "arduino-cli.yaml")
	run := func(args ...string) {
		t.Helper()
		if out, err := exec.Command(cli, args...).CombinedOutput(); err != nil {
			t.Fatalf("%v: %v\n%s", args, err, out)
		}
	}
	run("config", "init", "--dest-dir", home)
	for key, folder := range map[string]string{"data": "data", "downloads": "staging", "user": "user"} {
		run("config", "set", "directories."+key, filepath.Join(home, folder), "--config-file", config)
	}

	if err := Install(context.Background(), dir, cli, config, home); err != nil {
		t.Fatal(err)
	}
	// This is how lsp.isCoreInstalled knows that nothing is left to do.
	if found, _ := filepath.Glob(filepath.Join(home, "data", "packages", "arduino", "hardware", "zephyr", "*", "installed.json")); len(found) != 1 {
		t.Errorf("installed.json: %v", found)
	}
	sketch := filepath.Join(home, "Blink", "Blink.ino")
	write(t, sketch, "void setup() { pinMode(LED_BUILTIN, OUTPUT); }\nvoid loop() {}\n", 0o644)
	run("compile", "--only-compilation-database", "-b", "arduino:zephyr:unoq", "--config-file", config, filepath.Dir(sketch))
}
