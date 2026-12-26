package board

import (
	"bufio"
	"context"
	"fmt"
	"os"
	"path/filepath"
	"runtime"
	"strings"
	"testing"
	"time"

	"github.com/arduino/arduino-app-cli/pkg/board"
	"github.com/arduino/go-paths-helper"
	"github.com/arduino/go-properties-orderedmap"
	discovery "github.com/arduino/pluggable-discovery-protocol-handler/v2"
	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"
)

func port(protocol, address, hardwareID string, props map[string]string) *discovery.Port {
	return &discovery.Port{
		Protocol: protocol, Address: address, HardwareID: hardwareID,
		Properties: properties.NewFromHashmap(props),
	}
}

func TestUSBBoards(t *testing.T) {
	ports := []*discovery.Port{
		port("serial", "COM3", "ABC1", map[string]string{"vid": "0x2341", "pid": "0x0078", "product": "UNO Q - auq-01"}),
		port("serial", "COM4", "ABC2", map[string]string{"vid": "0x2341", "pid": "0x007a"}),
		port("serial", "COM5", "ABC3", map[string]string{"vid": "0x2341", "pid": "0x0043"}),
		{Protocol: "serial", Address: "COM1"},
	}

	got := usbBoards(ports, func(serial string) string { return "name-of-" + serial })

	assert.Equal(t, []board.Board{
		{FQBN: FQBNUnoQ, BoardName: "Arduino UNO Q", Protocol: "serial", Serial: "abc1", CustomName: "auq-01"},
		{FQBN: FQBNVentunoQ, BoardName: "Arduino VENTUNO Q", Protocol: "serial", Serial: "abc2", CustomName: "name-of-abc2"},
	}, got)
}

func TestNetworkBoardCache(t *testing.T) {
	var c networkBoardCache
	c.add(board.Board{Address: "10.0.0.1", CustomName: "auq-01"})
	c.add(board.Board{Address: "10.0.0.1", CustomName: "auq-01b"})
	assert.Len(t, c.list(), 1)

	c.add(board.Board{Address: "10.0.0.2", CustomName: "auq-02"})
	c.rename("10.0.0.2", "neu")
	c.keepOnly("10.0.0.2")
	assert.Equal(t, []board.Board{{Address: "10.0.0.2", CustomName: "neu"}}, c.list())

	c.remove("10.0.0.2")
	assert.Empty(t, c.list())

	c.add(board.Board{Address: "10.0.0.1"})
	c.keepOnly("")
	assert.Empty(t, c.list())
}

func TestLatestTool(t *testing.T) {
	dir := t.TempDir()
	exe := "serial-discovery"
	if runtime.GOOS == "windows" {
		exe += ".exe"
	}
	for _, version := range []string{"1.4.9", "1.4.10"} {
		require.NoError(t, os.MkdirAll(filepath.Join(dir, "serial-discovery", version), 0o755))
		require.NoError(t, os.WriteFile(filepath.Join(dir, "serial-discovery", version, exe), nil, 0o755))
	}
	// A version whose installation was interrupted.
	require.NoError(t, os.MkdirAll(filepath.Join(dir, "serial-discovery", "2.0.0"), 0o755))

	assert.Equal(t, filepath.Join(dir, "serial-discovery", "1.4.10", exe), latestTool(paths.New(dir), "serial-discovery"))
	assert.Empty(t, latestTool(paths.New(dir), "mdns-discovery"))
}

const fakeDiscoveryLog = "FAKE_DISCOVERY_LOG"

// TestFakeDiscovery is no test: scanNetwork starts it as a discovery process.
func TestFakeDiscovery(t *testing.T) {
	log := os.Getenv(fakeDiscoveryLog)
	if log == "" {
		t.Skip("only runs as a child process")
	}
	in := bufio.NewScanner(os.Stdin)
	for in.Scan() {
		cmd, _, _ := strings.Cut(in.Text(), " ")
		switch cmd {
		case "HELLO":
			fmt.Println(`{"eventType":"hello","message":"OK","protocolVersion":1}`)
		case "START_SYNC":
			fmt.Println(`{"eventType":"start_sync","message":"OK"}`)
			for i, name := range []string{"auq-01", "auq-02", "auq-03"} {
				fmt.Printf(`{"eventType":"add","port":{"address":"10.0.0.%d","protocol":"network","properties":{"board":"unoq","hostname":"%s.local.","serial_number":"s%d"}}}`+"\n", i+1, name, i+1)
			}
			fmt.Println(`{"eventType":"add","port":{"address":"10.0.0.9","protocol":"network","properties":{"board":"uno_r4","hostname":"r4.local."}}}`)
			fmt.Println(`{"eventType":"remove","port":{"address":"10.0.0.2","protocol":"network","properties":{"board":"unoq","hostname":"auq-02.local."}}}`)
		case "QUIT":
			_ = os.WriteFile(log, []byte("quit"), 0o600)
			fmt.Println(`{"eventType":"quit","message":"OK"}`)
			os.Exit(0)
		}
	}
}

func TestScanNetworkListsBoardsAndEndsTheProcess(t *testing.T) {
	log := filepath.Join(t.TempDir(), "log")
	t.Setenv(fakeDiscoveryLog, log)
	client := discovery.NewClient("fake", os.Args[0], "-test.run=^TestFakeDiscovery$")

	ctx, cancel := context.WithTimeout(context.Background(), 20*time.Second)
	defer cancel()
	names := []string{}
	err := scanNetwork(ctx, client, func(b board.Board) {
		names = append(names, b.CustomName+" "+b.Address+" "+b.Serial)
		if len(names) == 3 {
			cancel() // the user stops the search
		}
	})

	require.NoError(t, err)
	assert.Equal(t, []string{"auq-01 10.0.0.1 s1", "auq-02 10.0.0.2 s2", "auq-03 10.0.0.3 s3"}, names)
	assert.False(t, client.Alive(), "the search process must not go on after the search")
	assert.FileExists(t, log)
}

func TestOnlyOneNetworkScanAtATime(t *testing.T) {
	var s networkScan
	ctx, done, err := s.start(context.Background())
	require.NoError(t, err)
	_, _, err = s.start(context.Background())
	require.Error(t, err)

	s.stop()
	require.Error(t, ctx.Err())
	done()

	_, done, err = s.start(context.Background())
	require.NoError(t, err)
	done()
}
