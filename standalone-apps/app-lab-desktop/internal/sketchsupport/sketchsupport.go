// Package sketchsupport installs the board package that the help for sketches needs from the files that the installer
// put next to the program. It takes no network, which in a classroom is slow, blocked or shared by everyone.
package sketchsupport

import (
	"context"
	"errors"
	"fmt"
	"io"
	"io/fs"
	"log/slog"
	"os"
	"path/filepath"
	"strings"
	"time"

	"github.com/arduino/go-paths-helper"
)

// CoreID is the board package in the folder.
const CoreID = "arduino:zephyr"

const (
	folderName  = "sketch-support"
	versionFile = "version.txt"
	attempts    = 3
)

// A var so tests can shorten it.
var retryWait = 3 * time.Second

// Dir is the folder next to the program, or "" without one.
func Dir() string {
	exe, err := os.Executable()
	if err != nil {
		return ""
	}
	dir := filepath.Join(filepath.Dir(exe), folderName)
	if _, err := os.Stat(filepath.Join(dir, versionFile)); err != nil {
		return ""
	}
	return dir
}

// Install installs the package from dir. The folder holds what arduino-cli would download: the archives in staging and
// the indexes in data. arduino-cli checks the archives against the signed index and uses them instead of downloading.
func Install(ctx context.Context, dir, cliPath, configPath, arduino15Path string) error {
	raw, err := os.ReadFile(filepath.Join(dir, versionFile))
	if err != nil {
		return err
	}
	copied, err := copyFiles(filepath.Join(dir, "staging"), filepath.Join(arduino15Path, "staging"))
	// Unpacked once, the archives are of no more use.
	defer func() {
		for _, file := range copied {
			_ = os.Remove(file)
		}
	}()
	if err != nil {
		return err
	}
	if _, err := copyFiles(filepath.Join(dir, "data"), filepath.Join(arduino15Path, "data")); err != nil {
		return err
	}

	spec := CoreID + "@" + strings.TrimSpace(string(raw))
	for attempt := range attempts {
		if attempt > 0 {
			// A virus scanner that looks at the new files can make a try fail.
			time.Sleep(retryWait)
		}
		var cmd *paths.Process
		if cmd, err = paths.NewProcess(nil, cliPath, "core", "install", spec, "--config-file", configPath); err != nil {
			return err
		}
		var out []byte
		if out, err = cmd.RunAndCaptureCombinedOutput(ctx); err == nil {
			return nil
		}
		slog.Warn("failed to install the bundled core", "spec", spec, "attempt", attempt+1, "error", err, "output", string(out))
	}
	return fmt.Errorf("installing %s: %w", spec, err)
}

// copyFiles copies the files in from to the folder to, and returns the copies it made.
func copyFiles(from, to string) (copied []string, err error) {
	err = filepath.WalkDir(from, func(p string, entry fs.DirEntry, err error) error {
		if err != nil {
			return err
		}
		rel, err := filepath.Rel(from, p)
		if err != nil {
			return err
		}
		target := filepath.Join(to, rel)
		if entry.IsDir() {
			return os.MkdirAll(target, 0o755)
		}
		copied = append(copied, target)
		return copyFile(p, target)
	})
	return copied, err
}

func copyFile(from, to string) (err error) {
	source, err := os.Open(from)
	if err != nil {
		return err
	}
	defer source.Close()
	target, err := os.Create(to)
	if err != nil {
		return err
	}
	defer func() { err = errors.Join(err, target.Close()) }()
	_, err = io.Copy(target, source)
	return err
}
