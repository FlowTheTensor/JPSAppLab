package board

import (
	"context"
	"errors"
	"fmt"
	"log/slog"
	"os"
	"runtime"
	"slices"
	"strings"
	"sync"
	"time"

	"github.com/arduino/arduino-app-cli/pkg/board"
	"github.com/arduino/arduino-app-cli/pkg/board/remote/adb"
	"github.com/arduino/arduino-cli/commands"
	rpc "github.com/arduino/arduino-cli/rpc/cc/arduino/cli/commands/v1"
	"github.com/arduino/go-paths-helper"
	discovery "github.com/arduino/pluggable-discovery-protocol-handler/v2"
	semver "go.bug.st/relaxed-semver"
)

// Upstream asks arduino-cli for the boards, and arduino-cli keeps serial-discovery and mdns-discovery running for as
// long as the app is open. In a classroom that is one mDNS query per laptop every few seconds, all the time.
// Here serial-discovery, which only looks at the local USB ports, runs all the time, and mdns-discovery runs only
// while the user has asked for a search.

const (
	serialDiscoveryTool  = "serial-discovery"
	networkDiscoveryTool = "mdns-discovery"

	// A search the user forgets to stop ends by itself.
	networkScanDuration  = time.Minute
	toolInstallRetryWait = time.Minute
)

// boardModel holds what identifies a board: on USB (VID, PID), over mDNS (MdnsID) and by its device tree (Compatible).
type boardModel struct {
	FQBN       string
	Name       string
	VID        string
	PID        string
	MdnsID     string
	Compatible string
}

var boardModels = []boardModel{
	{FQBN: FQBNUnoQ, Name: "Arduino UNO Q", VID: "0x2341", PID: "0x0078", MdnsID: "unoq", Compatible: "arduino,imola"},
	{FQBN: FQBNVentunoQ, Name: "Arduino VENTUNO Q", VID: "0x2341", PID: "0x007A", MdnsID: "ventunoq", Compatible: "arduino,monza"},
}

func modelOfPort(p *discovery.Port) (boardModel, bool) {
	if p == nil || p.Properties == nil {
		return boardModel{}, false
	}
	for _, m := range boardModels {
		if p.Properties.Get("board") == m.MdnsID ||
			(strings.EqualFold(p.Properties.Get("vid"), m.VID) && strings.EqualFold(p.Properties.Get("pid"), m.PID)) {
			return m, true
		}
	}
	return boardModel{}, false
}

// usbBoards picks the supported boards out of the serial ports. nameOf gives the name of a board whose USB product
// string does not carry it.
func usbBoards(ports []*discovery.Port, nameOf func(serial string) string) []board.Board {
	boards := []board.Board{}
	for _, p := range ports {
		m, ok := modelOfPort(p)
		if !ok || p.Protocol != board.SerialProtocol {
			continue
		}
		serial := strings.ToLower(p.HardwareID) // Windows reports it in uppercase.
		name := ""
		if product, ok := p.Properties.GetOk("product"); ok {
			if _, last, found := strings.Cut(product, "-"); found {
				name = strings.TrimSpace(last)
			}
		} else {
			name = nameOf(serial)
		}
		boards = append(boards, board.Board{
			Protocol:   board.SerialProtocol,
			Serial:     serial,
			BoardName:  m.Name,
			CustomName: name,
			FQBN:       m.FQBN,
		})
	}
	return boards
}

func networkBoard(p *discovery.Port) (board.Board, bool) {
	m, ok := modelOfPort(p)
	if !ok || p.Protocol != board.NetworkProtocol {
		return board.Board{}, false
	}
	name, _, _ := strings.Cut(p.Properties.Get("hostname"), ".")
	return board.Board{
		Protocol:   board.NetworkProtocol,
		Address:    p.Address,
		Serial:     p.Properties.Get("serial_number"),
		BoardName:  m.Name,
		CustomName: name,
		FQBN:       m.FQBN,
	}, true
}

// usbNames keeps the names that were read over adb, so that the regular listing does not start adb each time.
type usbNames struct {
	mu    sync.Mutex
	names map[string]string
}

var knownUSBNames usbNames

// get reads the name of a board once. A board that did not answer yet is asked again.
func (n *usbNames) get(serial string, read func(serial string) string) string {
	n.mu.Lock()
	name := n.names[serial]
	n.mu.Unlock()
	if name == "" {
		name = read(serial)
		n.set(serial, name)
	}
	return name
}

func (n *usbNames) set(serial, name string) {
	n.mu.Lock()
	defer n.mu.Unlock()
	if n.names == nil {
		n.names = map[string]string{}
	}
	n.names[serial] = name
}

func nameOverADB(serial string) string {
	conn, err := adb.FromSerial(serial, "")
	if err != nil {
		slog.Warn("failed to get the board name", "serial", serial, "error", err)
		return ""
	}
	defer conn.Close()
	name, err := board.GetCustomName(conn)
	if err != nil {
		return ""
	}
	return name
}

// networkBoardCache holds the network boards the app knows: those found by a search and those connected by name.
type networkBoardCache struct {
	mu     sync.Mutex
	boards []board.Board
}

var knownNetworkBoards networkBoardCache

func (c *networkBoardCache) list() []board.Board {
	c.mu.Lock()
	defer c.mu.Unlock()
	return slices.Clone(c.boards)
}

func (c *networkBoardCache) add(b board.Board) {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.boards = append(withoutAddress(c.boards, b.Address), b)
}

func (c *networkBoardCache) remove(address string) {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.boards = withoutAddress(c.boards, address)
}

func (c *networkBoardCache) rename(address, name string) {
	c.mu.Lock()
	defer c.mu.Unlock()
	for i := range c.boards {
		if c.boards[i].Address == address {
			c.boards[i].CustomName = name
		}
	}
}

// keepOnly drops every board except the one at address: it is the connected one.
func (c *networkBoardCache) keepOnly(address string) {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.boards = slices.DeleteFunc(slices.Clone(c.boards), func(b board.Board) bool {
		return address == "" || b.Address != address
	})
}

func withoutAddress(boards []board.Board, address string) []board.Board {
	return slices.DeleteFunc(slices.Clone(boards), func(b board.Board) bool { return b.Address == address })
}

// ForgetNetworkBoard drops a network board that no longer answers from the known boards.
func ForgetNetworkBoard(address string) {
	knownNetworkBoards.remove(address)
}

// networkScan is the running search. Only one runs at a time.
type networkScan struct {
	mu     sync.Mutex
	cancel context.CancelFunc
}

var currentScan networkScan

func (s *networkScan) start(ctx context.Context) (context.Context, func(), error) {
	s.mu.Lock()
	defer s.mu.Unlock()
	if s.cancel != nil {
		return nil, nil, errors.New("a network search is already running")
	}
	ctx, cancel := context.WithTimeout(ctx, networkScanDuration)
	s.cancel = cancel
	return ctx, func() {
		s.mu.Lock()
		defer s.mu.Unlock()
		cancel()
		s.cancel = nil
	}, nil
}

func (s *networkScan) stop() {
	s.mu.Lock()
	defer s.mu.Unlock()
	if s.cancel != nil {
		s.cancel()
	}
}

// StopNetworkScan ends a running search. The boards found so far stay listed.
func StopNetworkScan() {
	currentScan.stop()
}

// ScanNetwork looks for boards on the network until StopNetworkScan, or for a minute, and ends the search process
// again. GetBoards lists each board as soon as it is found. The board at connectedAddress stays listed.
func ScanNetwork(ctx context.Context, connectedAddress string) error {
	if IsSBC() {
		return nil
	}
	ctx, done, err := currentScan.start(ctx)
	if err != nil {
		return err
	}
	defer done()
	tool, err := discoveryTool(ctx, networkDiscoveryTool)
	if err != nil {
		return err
	}
	knownNetworkBoards.keepOnly(connectedAddress)
	return scanNetwork(ctx, discovery.NewClient(networkDiscoveryTool, tool), func(b board.Board) {
		// The connected board has its name and serial number from the board itself.
		if b.Address != connectedAddress {
			knownNetworkBoards.add(b)
		}
	})
}

// scanNetwork reports the boards that client finds until ctx ends, then ends the process. A "remove" event only says
// that a board has not repeated its announcement, so the board stays listed.
func scanNetwork(ctx context.Context, client *discovery.Client, found func(board.Board)) error {
	if err := client.Run(); err != nil {
		return fmt.Errorf("failed to start the network search: %w", err)
	}
	events, err := client.StartSync(100)
	if err != nil {
		client.Quit()
		return fmt.Errorf("failed to start the network search: %w", err)
	}
	// Quit writes a last event, so something has to read the channel until it closes.
	defer func() {
		go func() {
			for range events {
			}
		}()
		client.Quit()
	}()

	for {
		select {
		case <-ctx.Done():
			return nil
		case ev, ok := <-events:
			if !ok || ev.Type == "stop" {
				return errors.New("the network search ended early")
			}
			if b, supported := networkBoard(ev.Port); supported && ev.Type == "add" {
				found(b)
			}
		}
	}
}

// usbDiscovery is the running serial-discovery.
type usbDiscovery struct {
	mu     sync.Mutex
	client *discovery.Client
}

var usb usbDiscovery

func (u *usbDiscovery) list(ctx context.Context) ([]*discovery.Port, error) {
	u.mu.Lock()
	defer u.mu.Unlock()
	if u.client != nil && !u.client.Alive() {
		u.client = nil
	}
	if u.client == nil {
		tool, err := discoveryTool(ctx, serialDiscoveryTool)
		if err != nil {
			return nil, err
		}
		client := discovery.NewClient(serialDiscoveryTool, tool)
		if err := client.Run(); err != nil {
			return nil, fmt.Errorf("failed to start %s: %w", serialDiscoveryTool, err)
		}
		if err := client.Start(); err != nil {
			client.Quit()
			return nil, fmt.Errorf("failed to start %s: %w", serialDiscoveryTool, err)
		}
		u.client = client
	}
	ports, err := u.client.List()
	if err != nil {
		// The protocol may be out of step now, so the next call starts over.
		u.client.Quit()
		u.client = nil
		return nil, fmt.Errorf("failed to list the USB boards: %w", err)
	}
	return ports, nil
}

func (u *usbDiscovery) close() {
	u.mu.Lock()
	defer u.mu.Unlock()
	if u.client != nil {
		u.client.Quit()
		u.client = nil
	}
}

// CloseDiscovery ends the search and the USB detection process.
func CloseDiscovery() {
	currentScan.stop()
	usb.close()
}

// findBoards lists the USB boards and the known network boards. It sends nothing on the network.
func findBoards(ctx context.Context) ([]board.Board, error) {
	if IsSBC() {
		return board.FromFQBN(ctx, supportedBoards)
	}
	network := knownNetworkBoards.list()
	ports, err := usb.list(ctx)
	if err != nil {
		if len(network) > 0 {
			slog.Warn("USB detection failed", "error", err)
			return network, nil
		}
		return nil, err
	}
	return append(usbBoards(ports, func(serial string) string {
		return knownUSBNames.get(serial, nameOverADB)
	}), network...), nil
}

var (
	toolInstallMu      sync.Mutex
	toolInstallRetryAt time.Time
)

// discoveryTool returns the path of a discovery tool in the arduino-cli data directory. arduino-cli installs a missing
// one when an instance is initialised, so that runs once here, and again after a wait if it did not help.
func discoveryTool(ctx context.Context, name string) (string, error) {
	toolInstallMu.Lock()
	defer toolInstallMu.Unlock()

	srv := commands.NewArduinoCoreServer()
	cfg, err := srv.ConfigurationGet(ctx, &rpc.ConfigurationGetRequest{})
	if err != nil {
		return "", err
	}
	toolsDir := paths.New(cfg.GetConfiguration().GetDirectories().GetData()).Join("packages", "builtin", "tools")

	if tool := latestTool(toolsDir, name); tool != "" {
		return tool, nil
	}
	if time.Now().Before(toolInstallRetryAt) {
		return "", fmt.Errorf("%s is not installed", name)
	}
	toolInstallRetryAt = time.Now().Add(toolInstallRetryWait)

	resp, err := srv.Create(ctx, &rpc.CreateRequest{})
	if err != nil {
		return "", err
	}
	inst := resp.GetInstance()
	defer func() { _, _ = srv.Destroy(ctx, &rpc.DestroyRequest{Instance: inst}) }()
	if err := srv.Init(
		&rpc.InitRequest{Instance: inst},
		commands.InitStreamResponseToCallbackFunction(ctx, func(*rpc.InitResponse) error { return nil }),
	); err != nil {
		return "", fmt.Errorf("failed to install %s: %w", name, err)
	}
	if tool := latestTool(toolsDir, name); tool != "" {
		return tool, nil
	}
	return "", fmt.Errorf("%s is not installed", name)
}

// latestTool returns the executable of the newest installed version of a tool, or "" when there is none.
func latestTool(toolsDir *paths.Path, name string) string {
	exe := name
	if runtime.GOOS == "windows" {
		exe += ".exe"
	}
	versions, err := toolsDir.Join(name).ReadDir()
	if err != nil {
		return ""
	}
	best := ""
	var bestVersion *semver.RelaxedVersion
	for _, dir := range versions {
		file := dir.Join(exe)
		if info, err := os.Stat(file.String()); err != nil || info.IsDir() {
			continue
		}
		v := semver.ParseRelaxed(dir.Base())
		if bestVersion == nil || v.GreaterThan(bestVersion) {
			best, bestVersion = file.String(), v
		}
	}
	return best
}
