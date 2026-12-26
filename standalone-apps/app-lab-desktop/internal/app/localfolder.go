package app

import (
	"path/filepath"

	"github.com/wailsapp/wails/v2/pkg/runtime"

	"app-lab-desktop/internal/airuntime"
	"app-lab-desktop/internal/fs"
	"app-lab-desktop/internal/localfolder"
)

func loadLocalFolders() *localfolder.Folders {
	dir, err := airuntime.AppDataDir()
	if err != nil {
		dir = "" // the folders are then kept next to the program or not at all
	}
	return localfolder.Load(filepath.Join(dir, "local-folders.json"))
}

// PickLocalFolder asks the user for a folder on this computer. An empty result means the user cancelled.
func (a *App) PickLocalFolder(title string) (string, error) {
	root, err := runtime.OpenDirectoryDialog(a.ctx(), runtime.OpenDialogOptions{Title: title, CanCreateDirectories: true})
	if err != nil || root == "" {
		return "", err
	}
	return root, a.localFolders.Add(root)
}

// OpenLocalFolder opens a folder of GetRecentLocalFolders again.
func (a *App) OpenLocalFolder(root string) ([]fs.FSNode, error) {
	nodes, err := a.ListLocalFolder(root, "")
	if err != nil {
		return nil, err
	}
	return nodes, a.localFolders.Add(root)
}

func (a *App) GetRecentLocalFolders() []string {
	return a.localFolders.Recent()
}

func (a *App) ListLocalFolder(root string, path string) ([]fs.FSNode, error) {
	entries, err := a.localFolders.List(root, path)
	if err != nil {
		return nil, err
	}
	nodes := make([]fs.FSNode, 0, len(entries))
	for _, e := range entries {
		nodes = append(nodes, fs.FSNode{Name: e.Name, Path: e.Path, IsDir: e.IsDir})
	}
	return nodes, nil
}

func (a *App) ReadLocalFile(root string, path string) (string, error) {
	return a.localFolders.Read(root, path)
}

// WriteLocalFile saves content if the file still holds base.
func (a *App) WriteLocalFile(root string, path string, content string, base string) error {
	return a.localFolders.Write(root, path, content, base)
}

// OverwriteLocalFile saves content whatever the file holds.
func (a *App) OverwriteLocalFile(root string, path string, content string) error {
	return a.localFolders.Overwrite(root, path, content)
}

func (a *App) CreateLocalPath(root string, path string, isDir bool) error {
	return a.localFolders.Create(root, path, isDir)
}

func (a *App) RenameLocalPath(root string, from string, to string) error {
	return a.localFolders.Rename(root, from, to)
}

func (a *App) RemoveLocalPath(root string, path string) error {
	return a.localFolders.Remove(root, path)
}
