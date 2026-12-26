package board

import (
	"context"
	"errors"
	"fmt"
	"io"
	"net"
	"regexp"
	"slices"
	"strings"
	"time"

	"github.com/arduino/arduino-app-cli/pkg/board"
	"github.com/arduino/arduino-app-cli/pkg/board/remote"
	"github.com/arduino/arduino-app-cli/pkg/board/remote/ssh"
)

const (
	sshPort            = "22"
	hostReachTimeout   = 6 * time.Second
	hostConnectTimeout = 20 * time.Second
	socSerialPath      = "/sys/devices/soc0/serial_number"
	deviceTreePath     = "/sys/firmware/devicetree/base/compatible"
)

// Codes of a HostError; the frontend words them.
const (
	ErrCodeHostInvalid       = "ERR_HOST_INVALID"
	ErrCodeHostNotFound      = "ERR_HOST_NOT_FOUND"
	ErrCodeHostUnreachable   = "ERR_HOST_UNREACHABLE"
	ErrCodeHostAuth          = "ERR_HOST_AUTH"
	ErrCodeHostTimeout       = "ERR_HOST_TIMEOUT"
	ErrCodeHostNotABoard     = "ERR_HOST_NOT_A_BOARD"
	ErrCodeHostConnectFailed = "ERR_HOST_CONNECT_FAILED"
)

// HostError says why connecting to a board by name failed.
type HostError struct {
	Code    string `json:"code"`
	Message string `json:"message"`
}

func (e *HostError) Error() string     { return e.Message }
func (e *HostError) ErrorCode() string { return e.Code }

func hostError(code string, format string, args ...any) *HostError {
	return &HostError{Code: code, Message: fmt.Sprintf(format, args...)}
}

var hostNameRegex = regexp.MustCompile(`^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)*$`)

// NormalizeHost turns what the user typed into a host to connect to. A bare name such as "auq-01" becomes
// "auq-01.local", the name under which the board answers on the local network. "arduino@auq-01.local" works too.
func NormalizeHost(input string) (string, error) {
	host := strings.ToLower(strings.TrimSpace(input))
	host = strings.TrimPrefix(host, "arduino@")
	host = strings.TrimSuffix(host, ".")
	if net.ParseIP(host) != nil {
		return host, nil
	}
	if len(host) > 253 || !hostNameRegex.MatchString(host) {
		return "", hostError(ErrCodeHostInvalid, "%q is not a valid board name", input)
	}
	if !strings.Contains(host, ".") {
		host += ".local"
	}
	return host, nil
}

// reachableAddress resolves host and returns the first address that accepts a connection on port. IPv4 comes first:
// the terminal and the app links take no IPv6 zone.
func reachableAddress(ctx context.Context, host, port string) (string, error) {
	ctx, cancel := context.WithTimeout(ctx, hostReachTimeout)
	defer cancel()

	addrs, err := net.DefaultResolver.LookupIPAddr(ctx, host)
	if err != nil || len(addrs) == 0 {
		return "", hostError(ErrCodeHostNotFound, "no device named %s found: %v", host, err)
	}
	slices.SortStableFunc(addrs, func(a, b net.IPAddr) int {
		return boolToInt(a.IP.To4() == nil) - boolToInt(b.IP.To4() == nil)
	})

	var lastErr error
	for _, addr := range addrs {
		conn, err := (&net.Dialer{}).DialContext(ctx, "tcp", net.JoinHostPort(addr.String(), port))
		if err != nil {
			lastErr = err
			continue
		}
		_ = conn.Close()
		return addr.String(), nil
	}
	return "", hostError(ErrCodeHostUnreachable, "%s does not answer: %v", host, lastErr)
}

func boolToInt(b bool) int {
	if b {
		return 1
	}
	return 0
}

// ConnectToHost connects to the board with this name or address, without a search on the network, and reads from the
// board what a search would have told: model, name and serial number.
func ConnectToHost(ctx context.Context, input, password string) (*Board, error) {
	host, err := NormalizeHost(input)
	if err != nil {
		return nil, err
	}
	if password == "" {
		return nil, hostError(ErrCodeHostAuth, "the password is missing")
	}
	address, err := reachableAddress(ctx, host, sshPort)
	if err != nil {
		return nil, err
	}

	// The SSH handshake takes no context. If it ends after the timeout, its connection is closed again.
	type result struct {
		board *Board
		err   error
	}
	done := make(chan result, 1)
	go func() {
		b, err := connectToAddress(ctx, address, password)
		done <- result{b, err}
	}()
	select {
	case r := <-done:
		if r.err == nil {
			knownNetworkBoards.add(*r.board.Info.ToApiBoard())
		}
		return r.board, r.err
	case <-time.After(hostConnectTimeout):
		go func() {
			if r := <-done; r.err == nil {
				r.board.CloseTunnels(ctx)
				r.board.Close(ctx)
			}
		}()
		return nil, hostError(ErrCodeHostTimeout, "%s did not answer in time", host)
	}
}

func connectToAddress(ctx context.Context, address, password string) (*Board, error) {
	b, err := New(&board.Board{Protocol: board.NetworkProtocol, Address: address})
	if err != nil {
		return nil, err
	}
	if err := b.EstablishConnection(ctx, password); err != nil {
		if errors.Is(err, ssh.ErrAuthFailed) {
			return nil, hostError(ErrCodeHostAuth, "the password is not correct")
		}
		return nil, hostError(ErrCodeHostConnectFailed, "%v", err)
	}
	info, err := describeBoard(b.Conn, address)
	if err == nil {
		b.Info = BoardInfo(info)
		b.Id, err = hashStruct(&info)
	}
	if err != nil {
		b.CloseTunnels(ctx)
		b.Close(ctx)
		return nil, err
	}
	return b, nil
}

// describeBoard reads model, name and serial number from a connected board.
func describeBoard(conn remote.FS, address string) (board.Board, error) {
	compatible, err := readRemote(conn, deviceTreePath)
	if err != nil {
		return board.Board{}, hostError(ErrCodeHostNotABoard, "failed to read the board model: %v", err)
	}
	for _, m := range boardModels {
		if !slices.ContainsFunc(strings.Split(compatible, "\x00"), func(c string) bool {
			return strings.HasPrefix(c, m.Compatible)
		}) {
			continue
		}
		// Without a name or a serial number the board still works: the address identifies it.
		name, _ := readRemote(conn, "/etc/hostname")
		serial, _ := readRemote(conn, socSerialPath)
		return board.Board{
			FQBN:       m.FQBN,
			BoardName:  m.Name,
			Protocol:   board.NetworkProtocol,
			Serial:     strings.TrimSpace(serial),
			Address:    address,
			CustomName: strings.TrimSpace(name),
		}, nil
	}
	return board.Board{}, hostError(ErrCodeHostNotABoard, "the device at %s is not a supported board", address)
}

func readRemote(conn remote.FS, path string) (string, error) {
	r, err := conn.ReadFile(path)
	if err != nil {
		return "", err
	}
	defer r.Close()
	data, err := io.ReadAll(r)
	return string(data), err
}
