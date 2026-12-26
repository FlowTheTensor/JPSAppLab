package app

import (
	"context"
	_ "embed"
	"errors"
	"fmt"
	"os"
	"os/exec"
	"path/filepath"
	stdruntime "runtime"
	"strings"

	"app-lab-desktop/internal/agent"
	"app-lab-desktop/internal/airuntime"
	"app-lab-desktop/internal/auth"
	"app-lab-desktop/internal/board"
	"app-lab-desktop/internal/flasher"
	"app-lab-desktop/internal/fs/watcher"
	"app-lab-desktop/internal/notices"
	"app-lab-desktop/internal/update"

	"github.com/arduino/arduino-app-cli/pkg/board/remote"
	"github.com/wailsapp/wails/v2/pkg/runtime"
)

// HostFileDropEvent carries the paths of a native file drop to the frontend,
// already recorded as readable for this session. The frontend listens here
// instead of on `wails:file-drop` - see the OnFileDrop registration below.
const HostFileDropEvent = "host-file-drop"

func (a *App) Startup(ctx context.Context) {
	// `wails dev` always passes -loglevel, which overrides options.App.LogLevel.
	if runtime.Environment(ctx).BuildType == "dev" {
		runtime.LogSetLogLevel(ctx, a.wailsLogLevel)
	}

	if err := a.registerOSFileHandler(); err != nil {
		runtime.LogErrorf(ctx, "failed to register protocol: %v", err)
	}

	a.ctxHolder.Set(ctx)

	// Dragging a file onto the window is the user handing it to us, so record it
	// as readable. The event is emitted in Go, so the paths arrive as real
	// strings.
	//
	// Go is the only subscriber to `wails:file-drop`, and hands the paths on
	// under its own name. That is not cosmetic: `EventsOff` in the webview
	// reaches the shared Go event bus, which drops *every* listener registered
	// for that name - including this one, which Startup installs once and would
	// never reinstate. Re-emitting also fixes the order, since the allow-set is
	// written before the webview is told anything.
	runtime.OnFileDrop(ctx, func(x int, y int, paths []string) {
		a.hostReads.Allow(paths...)
		runtime.EventsEmit(ctx, HostFileDropEvent, x, y, paths)
	})

	a.watcher = watcher.NewWatchManager(ctx)

	// Windows-only delivery of the Go/npm attribution, a no-op elsewhere — the
	// split is explained in internal/notices. Non-fatal: a full disk should not
	// stop the app starting.
	if dataDir, err := airuntime.AppDataDir(); err != nil {
		runtime.LogErrorf(ctx, "failed to resolve the app data dir for notices: %v", err)
	} else if err := notices.WriteDependencyNotices(filepath.Join(dataDir, "licenses")); err != nil {
		runtime.LogErrorf(ctx, "failed to write dependency notices: %v", err)
	}

	if err := board.InstallToolingIfMissing(ctx); err != nil {
		runtime.LogErrorf(ctx, "failed to initialize board: %v", err)
		// TODO: Display error to user?
	}

	// TODO: this should be either a build or runtime flag
	var userAgent string = fmt.Sprintf("App Lab %s; Desktop", a.version)
	if board.IsSBC() {
		b, err := board.GetSbcBoard(ctx)
		if err != nil {
			runtime.LogErrorf(ctx, "failed to get SBC board: %v", err)
			return
		}
		a.selectedBoard = b
		userAgent = fmt.Sprintf("App Lab %s; %s; %s", a.version, b.Info.BoardName, b.GetOSImageVersion())
	}

	u, err := update.NewUpdater(a.version, userAgent, os.Getenv("ARDUINO_APP_LAB_UPDATE_URL"))
	if err != nil {
		runtime.LogErrorf(ctx, "failed to initialize updater: %v", err)
	}
	a.updater = u

	// checking for updates is best-effort in SBC mode, we just log errors
	// in Desktop mode, `NewVersion` is driven by the UI (see api.go) so we don't call it here
	if board.IsSBC() {
		_, versionErr := u.NewVersion(ctx)
		if versionErr == nil {
			runtime.LogInfof(ctx, "Successfully checked for updates (SBC)")
		} else {
			runtime.LogInfof(ctx, "Failed to check for updates (SBC), skipping...")
		}
	}

	a.AuthFlow = auth.NewFlow()

	a.lspHandler.Initialize()

}

func (a *App) Shutdown(ctx context.Context) {
	if a.watcher != nil {
		a.watcher.Close()
	}
	_ = a.AgentStop()
	// Wails never cancels the app context, so a sign-in awaiting its code would outlive the window.
	a.agentMu.Lock()
	login := a.pendingLogin
	a.agentMu.Unlock()
	if login != nil {
		login.cancel()
	}
	// Same reason: an install runs under the app context too, so quitting mid-`npm ci` would orphan npm and its
	// download with nothing left to report to. Cancel returns immediately and is safe when idle.
	a.runtimeMu.Lock()
	running := make([]*airuntime.Manager, 0, len(a.runtimeMgrs))
	for _, rt := range a.runtimeMgrs {
		running = append(running, rt)
	}
	a.runtimeMu.Unlock()
	for _, rt := range running {
		rt.Cancel()
	}
	flasher.ShutdownDaemon()
	a.boardMu.Lock()
	sb := a.selectedBoard.Detach()
	a.boardMu.Unlock()
	sb.CloseTunnels(ctx)
	sb.Close(ctx)
	board.CloseDiscovery()
	a.lspHandler.StopAll()
}

func (a *App) ctx() context.Context {
	return a.ctxHolder.Get()
}

func (a *App) detectBoards() ([]*board.Board, error) {
	boards, err := board.GetBoards(a.ctx())
	if err != nil {
		return nil, fmt.Errorf("failed to detect boards: %w", err)
	}
	// Discovery (e.g. mDNS) can return a stale custom name until the board
	// re-announces itself: for the selected board, prefer the name we know
	// (kept up to date on rename).
	for i, b := range boards {
		// Match by serial (USB) or address (network)
		isSelected := (b.Info.Serial != "" && b.Info.Serial == a.selectedBoard.Info.Serial)
		if isSelected {
			boards[i].Info.CustomName = a.selectedBoard.Info.CustomName
		}
	}
	a.detectedBoards = boards
	return boards, nil
}

func (a *App) selectBoard(serial string, password string) error {
	b := findDetectedBoard(a.detectedBoards, serial)
	if b == nil {
		return fmt.Errorf("failed to select board: board with serial %s not found", serial)
	}
	if err := b.EstablishConnection(a.ctx(), password); err != nil {
		return fmt.Errorf("failed to select board: %w", err)
	}
	board.StopNetworkScan() // the board is found
	a.useConnectedBoard(b)
	return nil
}

// findDetectedBoard finds a board by address or serial. The frontend passes the address as the serial of a network
// board without a serial of its own: boards set up from one image can all report the same one.
func findDetectedBoard(boards []*board.Board, id string) *board.Board {
	for _, b := range boards {
		if b.IsNetwork() && b.Info.Address == id {
			return b
		}
	}
	for _, b := range boards {
		if b.Info.Serial == id {
			return b
		}
	}
	return nil
}

// connectToHost connects to a board by name or address, without a search on the network, and selects it.
func (a *App) connectToHost(host string, password string) (*board.Board, error) {
	b, err := board.ConnectToHost(a.ctx(), host, password)
	if err != nil {
		return nil, err
	}
	// useConnectedBoard hands b to the app, which may detach it at any time; the caller gets a copy.
	info := &board.Board{Id: b.Id, Info: b.Info}
	board.StopNetworkScan() // the board is found
	a.useConnectedBoard(b)
	return info, nil
}

// reconnectBoard connects to the selected board again after its connection was lost.
func (a *App) reconnectBoard() (*board.Board, error) {
	lost := a.boardSnapshot()
	b, err := lost.Reconnect(a.ctx())
	if err != nil {
		return nil, err
	}
	// The user may have connected to a board while this was on its way. That connection stays.
	if current := a.boardSnapshot(); current.Conn != lost.Conn || current.Id != lost.Id {
		b.Close(a.ctx())
		return nil, errors.New("another board was selected in the meantime")
	}
	info := &board.Board{Id: b.Id, Info: b.Info}
	a.useConnectedBoard(b)
	return info, nil
}

// scanNetworkBoards searches the network until the search is stopped.
func (a *App) scanNetworkBoards() error {
	connected := ""
	if sb := a.boardSnapshot(); sb.IsNetwork() && sb.HasConn() {
		connected = sb.Info.Address
	}
	if err := board.ScanNetwork(a.ctx(), connected); err != nil {
		return fmt.Errorf("failed to search the network: %w", err)
	}
	return nil
}

// useConnectedBoard makes b, which is connected, the selected board.
func (a *App) useConnectedBoard(b *board.Board) {
	// The agent is bound to one board — its prompt describes it and its mirrors hold that board's files — so
	// hand the board over before swapping it (flush, stop, drop checkouts). See detachAgentForBoardChange.
	// Re-selecting the current board (a reconnect, or a redundant frontend call) keeps the agent: nothing it knows changes.
	detached := false
	sameBoard := a.isSelectedBoard(b)
	if !sameBoard {
		detached = a.detachAgentForBoardChange()
		// The board is changing; drop any watches pointing at the old one.
		if a.watcher != nil {
			a.watcher.UnwatchAll()
		}
	}
	// The old "changed once" premise is gone (the board is swapped repeatedly now); still open: this
	// assignment stays unsynchronised for the non-agent readers (W1).
	// The agent does survive a same-board re-select now, so it reads the board through boardSnapshot, which
	// takes boardMu: a board MCP tool mid-turn must not see half of each board's Conn or tunnels.
	prev := a.setSelectedBoard(b)
	// A re-select keeps the watches: the page that asked for them re-watches only when the board changes.
	if sameBoard && a.watcher != nil {
		a.watcher.Retarget(a.watchTarget())
	}
	prev.Close(a.ctx())
	go a.watchBoardLost(b.Conn)

	a.lspHandler.OnBoardSelected()

	// Only now: the frontend relaunches the agent on this event, and a relaunch that arrived earlier would
	// describe the board we just left. Same event a crash-out uses; the reason distinguishes them.
	if detached {
		a.emit("acp:restart", agent.RestartInfo{GaveUp: true, Reason: boardChangedReason})
	}
}

// watchBoardLost waits until conn reports the board lost. If conn is still selected, it drops it and emits board:lost.
func (a *App) watchBoardLost(conn remote.RemoteConn) {
	done := conn.Done()
	if done == nil {
		return
	}
	<-done
	a.boardMu.Lock()
	if a.selectedBoard.Conn != conn {
		a.boardMu.Unlock()
		return
	}
	lost := a.selectedBoard.Detach()
	a.boardMu.Unlock()
	lost.Close(a.ctx())
	if lost.IsNetwork() {
		board.ForgetNetworkBoard(lost.Info.Address)
	}
	a.emit("board:lost")
}

// isSelectedBoard reports whether b is the board already selected, by identity (serial, or address for network boards).
func (a *App) isSelectedBoard(b *board.Board) bool {
	id := boardIdentity(b.Info.Serial, b.Info.Address)
	return id != "" && id == a.selectedBoardID()
}

//go:embed ArduinoAppLab.desktop
var appLabDesktopFile string

//go:embed arduino-app-lab.png
var appLabDesktopIcon []byte

func (a *App) registerOSFileHandler() error {
	// Only linux supported for now, as this relies on xdg-mime and .desktop files
	if stdruntime.GOOS != "linux" {
		return nil
	}

	// Check if the package has been installed via a .deb or .rpm, in that case we
	// assume the installer has taken care of registering the protocol handler.
	if _, err := os.Stat("/usr/share/applications/ArduinoAppLab.desktop"); err == nil {
		return nil
	}

	mimeType := "x-scheme-handler/arduino-app-lab"

	// Drop a .desktop file in the user's home directory to register the protocol handler.
	home, err := os.UserHomeDir()
	if err != nil {
		return err
	}
	execPath, err := os.Executable()
	if err != nil {
		return err
	}
	execFileName := filepath.Base(execPath)
	desktopFileName := execFileName + ".desktop"
	desktopDir := filepath.Join(home, ".local", "share", "applications")
	desktopPath := filepath.Join(desktopDir, desktopFileName)
	iconDir := filepath.Join(home, ".local", "share", "icons")
	iconPath := filepath.Join(iconDir, "arduino-app-lab.png")
	desktopFileContent := strings.ReplaceAll(appLabDesktopFile, "$BINARY_PATH", execPath)
	desktopFileContent = strings.ReplaceAll(desktopFileContent, "$WM_CLASS", execFileName)
	desktopFileContent = strings.ReplaceAll(desktopFileContent, "$ICON", iconPath)
	desktopFileContent = strings.ReplaceAll(desktopFileContent, "$VERSION", a.version)

	// Check if the .desktop file already exists and has the correct content, if not create/update it.
	fileNeedsUpdate := true
	if _, err := os.Stat(desktopPath); err == nil {
		existingContent, err := os.ReadFile(desktopPath)
		if err == nil && string(existingContent) == desktopFileContent {
			fileNeedsUpdate = false
		}
	}

	if fileNeedsUpdate {
		// Write/update the .desktop file
		if err := os.MkdirAll(desktopDir, 0755); err != nil {
			return err
		}
		if err := os.WriteFile(desktopPath, []byte(desktopFileContent), 0644); err != nil {
			return err
		}
		// Write the icon file
		if err := os.MkdirAll(iconDir, 0755); err != nil {
			return err
		}
		if err := os.WriteFile(iconPath, appLabDesktopIcon, 0644); err != nil {
			return err
		}

		// Update the desktop database to register the new .desktop file, if the tool is available.
		if cmdPath, err := exec.LookPath("update-desktop-database"); err == nil {
			_ = exec.Command(cmdPath, desktopDir).Run()
		} else {
			fmt.Println("Warning: update-desktop-database not found, skipping cache refresh.")
		}
	}

	// Register the protocol handler for the current user using xdg-mime.
	return exec.Command("xdg-mime", "default", desktopFileName, mimeType).Run()
}
