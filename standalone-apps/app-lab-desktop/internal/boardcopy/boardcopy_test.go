package boardcopy

import (
	"crypto/rand"
	"errors"
	"os"
	"path/filepath"
	"runtime"
	"slices"
	"strings"
	"testing"

	"github.com/arduino/arduino-app-cli/pkg/board/remote"
	"github.com/arduino/arduino-app-cli/pkg/board/remote/local"
)

// The board is a folder on this computer, and the scripts run in its shell.
type bench struct {
	*testing.T
	root, apps string
}

func newBench(t *testing.T) *bench {
	if runtime.GOOS != "linux" {
		t.Skip("the scripts are for the board's Linux")
	}
	b := &bench{T: t, root: filepath.Join(t.TempDir(), "Übung 1"), apps: filepath.Join(t.TempDir(), "ArduinoApps")}
	b.write(b.root, "app.yaml", "name: Übung")
	b.write(b.root, "python/main.py", "one")
	if err := os.MkdirAll(b.apps, 0o755); err != nil {
		t.Fatal(err)
	}
	return b
}

func (b *bench) board() string { return filepath.Join(b.apps, "Uebung 1") }

func (b *bench) write(dir, rel, content string) {
	b.Helper()
	p := filepath.Join(dir, rel)
	if err := errors.Join(os.MkdirAll(filepath.Dir(p), 0o755), os.WriteFile(p, []byte(content), 0o644)); err != nil {
		b.Fatal(err)
	}
}

func (b *bench) want(dir, rel, content string) {
	b.Helper()
	got, err := os.ReadFile(filepath.Join(dir, rel))
	if content == "" && errors.Is(err, os.ErrNotExist) {
		return
	}
	if err != nil || string(got) != content {
		b.Errorf("%s = %q, %v, want %q", rel, got, err, content)
	}
}

func (b *bench) upload(force bool, conflicts ...string) Result {
	b.Helper()
	result, err := Upload(b.Context(), &local.LocalConnection{}, b.apps, b.root, force)
	if err != nil {
		b.Fatal(err)
	}
	if !slices.Equal(result.Conflicts, conflicts) {
		b.Fatalf("conflicts = %v, want %v", result.Conflicts, conflicts)
	}
	return result
}

func TestUploadKeepsWhatTheBoardMade(t *testing.T) {
	b := newBench(t)
	b.write(b.root, "it's a \"file\"\nname.txt", "odd")
	b.write(b.root, "old.py", "old")
	b.write(b.root, "data/start.csv", "from the laptop")
	b.write(b.root, ".cache/x", "local cache")
	if r := b.upload(false); r.Written != 5 || r.AppID != "dXNlcjpVZWJ1bmcgMQ" {
		t.Errorf("result = %+v", r)
	}
	b.want(b.board(), "it's a \"file\"\nname.txt", "odd")
	b.want(b.board(), "data/start.csv", "from the laptop")
	b.want(b.board(), ".cache/x", "")

	b.write(b.board(), "data/start.csv", "collected")
	b.write(b.board(), "log.txt", "made by the app")
	b.write(b.board(), ".cache/build", "built")
	b.write(b.root, "python/main.py", "two")
	if err := os.Remove(filepath.Join(b.root, "old.py")); err != nil {
		t.Fatal(err)
	}
	if r := b.upload(false); r.Written != 1 || r.Deleted != 1 {
		t.Errorf("result = %+v", r)
	}
	b.want(b.board(), "python/main.py", "two")
	b.want(b.board(), "old.py", "")
	b.want(b.board(), "data/start.csv", "collected")
	b.want(b.board(), "log.txt", "made by the app")
	b.want(b.board(), ".cache/build", "built")
	if r := b.upload(false); r.Written != 0 || r.Deleted != 0 {
		t.Errorf("nothing changed, but result = %+v", r)
	}
	if left, _ := filepath.Glob(filepath.Join(b.apps, "../.jps-app-lab/incoming-*")); len(left) != 0 {
		t.Errorf("left on the board: %v", left)
	}
}

// Each command costs time on the way to the board, above all over Wi-Fi.
type countingConn struct {
	local.LocalConnection
	commands int
}

func (c *countingConn) GetCmd(cmd string, args ...string) remote.Cmder {
	c.commands++
	return c.LocalConnection.GetCmd(cmd, args...)
}

func TestUploadTakesFewCommands(t *testing.T) {
	b := newBench(t)
	// More than a pipe holds, so that sending and answering overlap.
	b.write(b.root, "big.bin", strings.Repeat(rand.Text(), 20000))
	for _, want := range []int{2, 1} { // look and write, then only look
		conn := &countingConn{}
		if _, err := Upload(b.Context(), conn, b.apps, b.root, false); err != nil {
			t.Fatal(err)
		}
		if conn.commands != want {
			t.Errorf("%d commands, want %d", conn.commands, want)
		}
	}
}

func TestApplyLeavesTheAppAloneWhenTheUploadBreaksOff(t *testing.T) {
	b := newBench(t)
	b.upload(false)
	archive, err := pack(map[string][]byte{"python/main.py": []byte("two")}, nil, hashes{})
	if err != nil {
		t.Fatal(err)
	}
	incoming := filepath.Join(b.apps, "../.jps-app-lab/incoming-x")
	_, err = runWithInput(&local.LocalConnection{}, archive[:len(archive)/2], applyScript, b.board(), listPath(b.apps, "Uebung 1"), incoming, boardUser)
	if err == nil {
		t.Error("half an archive was accepted")
	}
	b.want(b.board(), "python/main.py", "one")
	if _, err := os.Stat(incoming); !errors.Is(err, os.ErrNotExist) {
		t.Errorf("left on the board: %v", err)
	}
}

func TestUploadAsksBeforeItLosesAChangeOnTheBoard(t *testing.T) {
	b := newBench(t)
	b.write(b.root, "gone.py", "x")
	b.upload(false)

	b.write(b.board(), "app.yaml", "name: with a brick")
	b.write(b.board(), "gone.py", "changed")
	b.write(b.root, "python/main.py", "two")
	if err := os.Remove(filepath.Join(b.root, "gone.py")); err != nil {
		t.Fatal(err)
	}
	b.upload(false, "app.yaml", "gone.py")
	b.want(b.board(), "python/main.py", "one")

	b.upload(true)
	b.want(b.board(), "app.yaml", "name: Übung")
	b.want(b.board(), "python/main.py", "two")
	b.want(b.board(), "gone.py", "")
	b.upload(false)
}

func TestUploadAsksWhenAnotherAppHasTheName(t *testing.T) {
	b := newBench(t)
	b.write(b.board(), "app.yaml", "name: other")
	b.write(b.board(), "python/main.py", "one")
	b.upload(false, "app.yaml")
}

func TestUploadNeedsAnApp(t *testing.T) {
	b := newBench(t)
	if err := os.Remove(filepath.Join(b.root, "app.yaml")); err != nil {
		t.Fatal(err)
	}
	_, err := Upload(t.Context(), &local.LocalConnection{}, b.apps, b.root, false)
	var coded *Error
	if !errors.As(err, &coded) || coded.Code != CodeNotApp {
		t.Errorf("err = %v, want %s", err, CodeNotApp)
	}
}

func TestDownloadThenUploadAsksNothing(t *testing.T) {
	b := newBench(t)
	conn := &local.LocalConnection{}
	b.write(b.board(), "app.yaml", "name: Übung")
	b.write(b.board(), "python/main.py", "board")
	b.write(b.board(), "data/big.db", "collected")
	b.write(b.board(), ".cache/build", "built")
	b.write(filepath.Join(b.apps, "no app"), "x.txt", "x")

	if apps, err := List(t.Context(), conn, b.apps); err != nil || !slices.Equal(apps, []string{"Uebung 1"}) {
		t.Fatalf("List = %v, %v", apps, err)
	}
	parent := t.TempDir()
	root, err := Download(t.Context(), conn, b.apps, "Uebung 1", parent)
	if err != nil {
		t.Fatal(err)
	}
	b.want(root, "python/main.py", "board")
	b.want(root, "data/big.db", "")
	b.want(root, ".cache/build", "")

	b.root = root
	b.write(root, "python/main.py", "laptop")
	b.upload(false)
	b.want(b.board(), "python/main.py", "laptop")

	var coded *Error
	if _, err := Download(t.Context(), conn, b.apps, "Uebung 1", parent); !errors.As(err, &coded) || coded.Code != CodeExists {
		t.Errorf("second download: err = %v, want %s", err, CodeExists)
	}
	b.want(root, "python/main.py", "laptop")
}

func TestFolderName(t *testing.T) {
	for in, want := range map[string]string{"Größe & Gewicht": "Groesse - Gewicht", "_x": "x", "Blink LED": "Blink LED", "日本": "app", "v1.2": "v1-2"} {
		if got := FolderName(filepath.Join("a", in)); got != want {
			t.Errorf("FolderName(%q) = %q, want %q", in, got, want)
		}
	}
}

func TestUploadRefusesABrokenAppYaml(t *testing.T) {
	b := newBench(t)
	b.write(b.root, "app.yaml", "name: x\nports: [80\n")
	_, err := Upload(t.Context(), &local.LocalConnection{}, b.apps, b.root, false)
	var coded *Error
	if !errors.As(err, &coded) || coded.Code != CodeAppYaml {
		t.Errorf("err = %v, want %s", err, CodeAppYaml)
	}
}
