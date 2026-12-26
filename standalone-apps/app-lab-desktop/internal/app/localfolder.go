package app

import (
	"errors"
	"path/filepath"

	"github.com/arduino/arduino-app-cli/pkg/board/remote"
	"github.com/wailsapp/wails/v2/pkg/runtime"

	"app-lab-desktop/internal/airuntime"
	"app-lab-desktop/internal/board"
	"app-lab-desktop/internal/boardcopy"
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
	root, err := a.pickDirectory(title)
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

func (a *App) pickDirectory(title string) (string, error) {
	return runtime.OpenDirectoryDialog(a.ctx(), runtime.OpenDialogOptions{Title: title, CanCreateDirectories: true})
}

// CreateLocalApp asks the user where to put a new app, and returns its folder. An empty result means the user cancelled.
func (a *App) CreateLocalApp(title string, name string) (string, error) {
	if err := localfolder.CheckAppName(name); err != nil {
		return "", err
	}
	parent, err := a.pickDirectory(title)
	if err != nil || parent == "" {
		return "", err
	}
	return a.localFolders.CreateApp(parent, name)
}

// PickAppArchive asks the user for an App release (.ard) or an exported app (.zip). An empty result means the user
// cancelled.
func (a *App) PickAppArchive(title string) (string, error) {
	archive, err := runtime.OpenFileDialog(a.ctx(), runtime.OpenDialogOptions{
		Title:   title,
		Filters: []runtime.FileFilter{{DisplayName: "App (*.ard, *.zip)", Pattern: "*.ard;*.zip"}},
	})
	if err != nil || archive == "" {
		return "", err
	}
	if err := localfolder.CheckArchive(archive); err != nil {
		return "", err
	}
	a.hostReads.Allow(archive)
	return archive, nil
}

// UnpackLocalApp asks the user where to put the app of a picked archive, and unpacks it into a new folder there. An
// empty folder in the result means the user cancelled.
func (a *App) UnpackLocalApp(title string, archive string) (localfolder.Unpacked, error) {
	if !a.hostReads.Allows(archive) {
		return localfolder.Unpacked{}, errors.New("access denied: the file was not selected in this session")
	}
	parent, err := a.pickDirectory(title)
	if err != nil || parent == "" {
		return localfolder.Unpacked{}, err
	}
	return a.localFolders.UnpackApp(archive, parent)
}

// boardApps returns the connected board and the folder of its apps.
func (a *App) boardApps() (remote.RemoteConn, string, error) {
	conn := a.boardConn()
	if conn == nil {
		return nil, "", errors.New("no board is connected")
	}
	origin, err := a.InferOrchestratorURL()
	if err != nil {
		return nil, "", err
	}
	appsDir, err := board.UserAppsDir(a.ctx(), origin)
	return conn, appsDir, err
}

// UploadLocalFolder copies the app in the folder root to the connected board. Without force it changes nothing when the
// result has conflicts.
func (a *App) UploadLocalFolder(root string, force bool) (boardcopy.Result, error) {
	if err := a.localFolders.Check(root); err != nil {
		return boardcopy.Result{}, err
	}
	conn, appsDir, err := a.boardApps()
	if err != nil {
		return boardcopy.Result{}, err
	}
	return boardcopy.Upload(a.ctx(), conn, appsDir, root, force)
}

// ListBoardAppFolders returns the folder names of the apps on the connected board.
func (a *App) ListBoardAppFolders() ([]string, error) {
	conn, appsDir, err := a.boardApps()
	if err != nil {
		return nil, err
	}
	return boardcopy.List(a.ctx(), conn, appsDir)
}

// DownloadBoardApp asks the user where to put a copy of an app of the connected board, and returns its folder. An empty
// result means the user cancelled.
func (a *App) DownloadBoardApp(title string, folder string) (string, error) {
	conn, appsDir, err := a.boardApps()
	if err != nil {
		return "", err
	}
	parent, err := a.pickDirectory(title)
	if err != nil || parent == "" {
		return "", err
	}
	root, err := boardcopy.Download(a.ctx(), conn, appsDir, folder, parent)
	if err != nil {
		return "", err
	}
	return root, a.localFolders.Add(root)
}
