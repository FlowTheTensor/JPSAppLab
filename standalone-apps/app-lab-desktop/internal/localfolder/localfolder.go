// Package localfolder reads and writes files in folders on this computer that the user opened, without a board.
//
// The webview can ask for any path, so every call checks that the user picked the folder in the system dialog, now or
// in an earlier session, and that the path stays below it.
package localfolder

import (
	"encoding/json"
	"errors"
	"fmt"
	"io/fs"
	"os"
	"path/filepath"
	"slices"
	"strings"
	"sync"
	"unicode/utf8"
)

const (
	maxRecent   = 8
	maxFileSize = 2 << 20
)

const (
	CodeNotOpened = "ERR_LOCAL_NOT_OPENED"
	CodeNotText   = "ERR_LOCAL_NOT_TEXT"
	CodeTooLarge  = "ERR_LOCAL_TOO_LARGE"
	CodeChanged   = "ERR_LOCAL_CHANGED"
	CodeExists    = "ERR_LOCAL_EXISTS"
	CodeName      = "ERR_LOCAL_NAME"
)

// Error carries a code that the frontend words for the user.
type Error struct {
	Code    string `json:"code"`
	Message string `json:"message"`
}

func (e *Error) Error() string     { return e.Message }
func (e *Error) ErrorCode() string { return e.Code }

// Entry is a file or folder. Path is relative to the opened folder, with forward slashes.
type Entry struct {
	Name  string
	Path  string
	IsDir bool
}

// Folders holds the folders the user opened, the latest first. They are kept in a file for the next session.
type Folders struct {
	mu    sync.Mutex
	store string
	roots []string
}

// Load reads the folders kept in the file store. A missing or damaged file means none.
func Load(store string) *Folders {
	f := &Folders{store: store}
	if data, err := os.ReadFile(store); err == nil {
		_ = json.Unmarshal(data, &f.roots)
	}
	return f
}

// Add records a folder that the user picked in the system dialog.
func (f *Folders) Add(root string) error {
	f.mu.Lock()
	defer f.mu.Unlock()
	roots := slices.DeleteFunc(slices.Clone(f.roots), func(r string) bool { return r == root })
	f.roots = append([]string{root}, roots...)
	if len(f.roots) > maxRecent {
		f.roots = f.roots[:maxRecent]
	}
	data, err := json.Marshal(f.roots)
	if err != nil {
		return err
	}
	if err := os.MkdirAll(filepath.Dir(f.store), 0o755); err != nil {
		return err
	}
	return os.WriteFile(f.store, data, 0o600)
}

// Check reports whether the user opened the folder root.
func (f *Folders) Check(root string) error {
	_, err := f.resolve(root, "")
	return err
}

// Recent returns the folders that still exist.
func (f *Folders) Recent() []string {
	f.mu.Lock()
	defer f.mu.Unlock()
	recent := []string{}
	for _, r := range f.roots {
		if info, err := os.Stat(r); err == nil && info.IsDir() {
			recent = append(recent, r)
		}
	}
	return recent
}

// resolve returns the path of rel in the opened folder root.
func (f *Folders) resolve(root, rel string) (string, error) {
	f.mu.Lock()
	opened := slices.Contains(f.roots, root)
	f.mu.Unlock()
	local := filepath.FromSlash(rel)
	if !opened || (rel != "" && !filepath.IsLocal(local)) {
		return "", &Error{CodeNotOpened, fmt.Sprintf("access denied: %s was not opened", filepath.Join(root, local))}
	}
	// A link inside the folder can point anywhere, so no part of the path may be one.
	path := root
	for part := range strings.SplitSeq(filepath.Clean(local), string(filepath.Separator)) {
		path = filepath.Join(path, part)
		if path == root {
			continue
		}
		info, err := os.Lstat(path)
		if errors.Is(err, fs.ErrNotExist) {
			break
		}
		if err != nil {
			return "", err
		}
		if info.Mode()&fs.ModeSymlink != 0 {
			return "", &Error{CodeNotOpened, fmt.Sprintf("access denied: %s is a link", path)}
		}
	}
	return filepath.Join(root, local), nil
}

// resolveEntry is resolve for a path that must name something inside the folder, not the folder itself.
func (f *Folders) resolveEntry(root, rel string) (string, error) {
	path, err := f.resolve(root, rel)
	if err == nil && path == filepath.Clean(root) {
		err = &Error{CodeName, "a name is missing"}
	}
	return path, err
}

func hidden(name string) bool {
	return name == ".git" || name == ".DS_Store" || strings.EqualFold(name, "desktop.ini") || strings.EqualFold(name, "thumbs.db")
}

// List returns what the folder rel holds, folders first.
func (f *Folders) List(root, rel string) ([]Entry, error) {
	dir, err := f.resolve(root, rel)
	if err != nil {
		return nil, err
	}
	found, err := os.ReadDir(dir)
	if err != nil {
		return nil, err
	}
	entries := []Entry{}
	for _, e := range found {
		// Only links are left out: Go does not call a OneDrive file on Windows a regular file.
		if hidden(e.Name()) || e.Type()&fs.ModeSymlink != 0 {
			continue
		}
		path := e.Name()
		if rel != "" {
			path = rel + "/" + path
		}
		entries = append(entries, Entry{Name: e.Name(), Path: path, IsDir: e.IsDir()})
	}
	slices.SortFunc(entries, func(a, b Entry) int {
		if a.IsDir != b.IsDir {
			if a.IsDir {
				return -1
			}
			return 1
		}
		return strings.Compare(strings.ToLower(a.Name), strings.ToLower(b.Name))
	})
	return entries, nil
}

// Read returns the content of a text file.
func (f *Folders) Read(root, rel string) (string, error) {
	path, err := f.resolveEntry(root, rel)
	if err != nil {
		return "", err
	}
	return readText(path)
}

func readText(path string) (string, error) {
	info, err := os.Stat(path)
	if err != nil {
		return "", err
	}
	if info.Size() > maxFileSize {
		return "", &Error{CodeTooLarge, fmt.Sprintf("%s is too large to edit", path)}
	}
	data, err := os.ReadFile(path)
	if err != nil {
		return "", err
	}
	if !utf8.Valid(data) || slices.Contains(data, 0) {
		return "", &Error{CodeNotText, fmt.Sprintf("%s is not a text file", path)}
	}
	return string(data), nil
}

// Write saves content. base is the content the user started from: if the file holds something else by now, another
// program or OneDrive changed it, and Write leaves it alone.
func (f *Folders) Write(root, rel, content, base string) error {
	path, err := f.resolveEntry(root, rel)
	if err != nil {
		return err
	}
	current, err := readText(path)
	var coded *Error
	switch {
	case errors.Is(err, fs.ErrNotExist), errors.As(err, &coded), err == nil && current != base && current != content:
		return &Error{CodeChanged, fmt.Sprintf("%s was changed outside the app", path)}
	case err != nil:
		return err
	}
	return os.WriteFile(path, []byte(content), 0o644)
}

// Overwrite saves content whatever the file holds.
func (f *Folders) Overwrite(root, rel, content string) error {
	path, err := f.resolveEntry(root, rel)
	if err != nil {
		return err
	}
	if err := os.MkdirAll(filepath.Dir(path), 0o755); err != nil {
		return err
	}
	return os.WriteFile(path, []byte(content), 0o644)
}

// Create makes an empty file or a folder.
func (f *Folders) Create(root, rel string, isDir bool) error {
	path, err := f.resolveNew(root, rel)
	if err != nil {
		return err
	}
	if isDir {
		return os.Mkdir(path, 0o755)
	}
	file, err := os.OpenFile(path, os.O_CREATE|os.O_EXCL|os.O_WRONLY, 0o644)
	if err != nil {
		return err
	}
	return file.Close()
}

// Rename moves a file or folder to a path that is still free.
func (f *Folders) Rename(root, from, to string) error {
	oldPath, err := f.resolveEntry(root, from)
	if err != nil {
		return err
	}
	// On Windows only the case of a name may change, and the new name then exists already.
	newPath, err := f.resolveNew(root, to)
	var coded *Error
	if errors.As(err, &coded) && coded.Code == CodeExists && strings.EqualFold(from, to) && sameFile(oldPath, newPath) {
		err = nil
	}
	if err != nil {
		return err
	}
	return os.Rename(oldPath, newPath)
}

func sameFile(a, b string) bool {
	infoA, errA := os.Lstat(a)
	infoB, errB := os.Lstat(b)
	return errA == nil && errB == nil && os.SameFile(infoA, infoB)
}

// resolveNew also returns the path when it is taken, with a CodeExists error.
func (f *Folders) resolveNew(root, rel string) (string, error) {
	path, err := f.resolveEntry(root, rel)
	if err != nil {
		return "", err
	}
	// Not allowed on Windows. A colon would even write to a hidden part of another file.
	if strings.ContainsAny(filepath.Base(path), `<>:"|?*\`) {
		return "", &Error{CodeName, fmt.Sprintf("%s has a character that Windows does not allow", rel)}
	}
	if _, err := os.Lstat(path); err == nil {
		return path, &Error{CodeExists, fmt.Sprintf("%s already exists", path)}
	}
	return path, nil
}

// Remove deletes a file, or a folder with everything in it.
func (f *Folders) Remove(root, rel string) error {
	path, err := f.resolveEntry(root, rel)
	if err != nil {
		return err
	}
	return os.RemoveAll(path)
}
