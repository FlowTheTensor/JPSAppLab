package localfolder

import (
	"os"
	"path/filepath"
	"testing"

	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"
)

func open(t *testing.T) (*Folders, string) {
	t.Helper()
	root := t.TempDir()
	f := Load(filepath.Join(t.TempDir(), "sub", "folders.json"))
	require.NoError(t, f.Add(root))
	return f, root
}

func put(t *testing.T, root, rel, content string) {
	t.Helper()
	path := filepath.Join(root, filepath.FromSlash(rel))
	require.NoError(t, os.MkdirAll(filepath.Dir(path), 0o755))
	require.NoError(t, os.WriteFile(path, []byte(content), 0o644))
}

func code(t *testing.T, err error) string {
	t.Helper()
	var coded *Error
	require.ErrorAs(t, err, &coded)
	return coded.Code
}

func TestOnlyOpenedFoldersCanBeReached(t *testing.T) {
	f, root := open(t)
	outside := t.TempDir()
	put(t, outside, "secret.txt", "x")
	require.NoError(t, os.Symlink(outside, filepath.Join(root, "link")))

	_, err := f.Read(outside, "secret.txt")
	assert.Equal(t, CodeNotOpened, code(t, err))
	for _, rel := range []string{"../secret.txt", "a/../../secret.txt", "/etc/passwd", "link/secret.txt", "link/new.txt"} {
		_, err := f.Read(root, rel)
		assert.Equal(t, CodeNotOpened, code(t, err), rel)
		assert.Equal(t, CodeNotOpened, code(t, f.Overwrite(root, rel, "y")), rel)
	}
	assert.Equal(t, CodeName, code(t, f.Remove(root, "")))
	assert.Equal(t, CodeName, code(t, f.Remove(root, ".")))
	assert.DirExists(t, root)
}

func TestFoldersAreKeptForTheNextSession(t *testing.T) {
	f, root := open(t)
	second := t.TempDir()
	require.NoError(t, f.Add(second))
	require.NoError(t, f.Add(root))

	next := Load(f.store)
	assert.Equal(t, []string{root, second}, next.Recent())
	require.NoError(t, os.RemoveAll(second))
	assert.Equal(t, []string{root}, next.Recent())
}

func TestList(t *testing.T) {
	f, root := open(t)
	put(t, root, "b.txt", "")
	put(t, root, "App.yaml", "")
	put(t, root, "python/main.py", "")
	put(t, root, ".git/config", "")

	top, err := f.List(root, "")
	require.NoError(t, err)
	assert.Equal(t, []Entry{{"python", "python", true}, {"App.yaml", "App.yaml", false}, {"b.txt", "b.txt", false}}, top)

	sub, err := f.List(root, "python")
	require.NoError(t, err)
	assert.Equal(t, []Entry{{"main.py", "python/main.py", false}}, sub)
}

func TestReadRefusesWhatIsNotText(t *testing.T) {
	f, root := open(t)
	put(t, root, "a.bin", "a\x00b")
	put(t, root, "big.txt", string(make([]byte, maxFileSize+1)))

	_, err := f.Read(root, "a.bin")
	assert.Equal(t, CodeNotText, code(t, err))
	_, err = f.Read(root, "big.txt")
	assert.Equal(t, CodeTooLarge, code(t, err))
}

func TestWriteKeepsChangesMadeOutside(t *testing.T) {
	f, root := open(t)
	put(t, root, "main.py", "old")
	require.NoError(t, f.Write(root, "main.py", "mine", "old"))

	put(t, root, "main.py", "outside")
	assert.Equal(t, CodeChanged, code(t, f.Write(root, "main.py", "mine 2", "mine")))
	got, err := f.Read(root, "main.py")
	require.NoError(t, err)
	assert.Equal(t, "outside", got)

	require.NoError(t, os.Remove(filepath.Join(root, "main.py")))
	assert.Equal(t, CodeChanged, code(t, f.Write(root, "main.py", "mine 2", "mine")))
	require.NoError(t, f.Overwrite(root, "main.py", "mine 2"))
	got, err = f.Read(root, "main.py")
	require.NoError(t, err)
	assert.Equal(t, "mine 2", got)
}

func TestCreateRenameRemove(t *testing.T) {
	f, root := open(t)
	require.NoError(t, f.Create(root, "python", true))
	require.NoError(t, f.Create(root, "python/a.py", false))
	assert.Equal(t, CodeExists, code(t, f.Create(root, "python/a.py", false)))
	assert.Equal(t, CodeName, code(t, f.Create(root, "a:b.py", false)))
	require.NoError(t, f.Create(root, "b.py", false))
	assert.Equal(t, CodeExists, code(t, f.Rename(root, "b.py", "python/a.py")))
	require.NoError(t, f.Rename(root, "python/a.py", "python/A.py"))
	require.NoError(t, f.Remove(root, "python"))
	assert.NoDirExists(t, filepath.Join(root, "python"))
	assert.FileExists(t, filepath.Join(root, "b.py"))
}
