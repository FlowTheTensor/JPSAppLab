package board

import (
	"context"
	"errors"
	"io"
	"net"
	"strings"
	"testing"

	"github.com/arduino/arduino-app-cli/pkg/board"
	"github.com/arduino/arduino-app-cli/pkg/board/remote"
	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"
)

func TestNormalizeHost(t *testing.T) {
	for input, want := range map[string]string{
		"auq-01":                "auq-01.local",
		" AUQ-01.local ":        "auq-01.local",
		"auq-01.local.":         "auq-01.local",
		"arduino@auq-01.local":  "auq-01.local",
		"auq-01.schule.example": "auq-01.schule.example",
		"192.168.1.20":          "192.168.1.20",
		"fd00::1":               "fd00::1",
	} {
		got, err := NormalizeHost(input)
		require.NoError(t, err, input)
		assert.Equal(t, want, got, input)
	}
	for _, input := range []string{"", "auq 01", "-auq", "auq_01", "http://auq-01.local", "auq-01.local:22", "a;b"} {
		_, err := NormalizeHost(input)
		assertHostError(t, err, ErrCodeHostInvalid)
	}
}

func assertHostError(t *testing.T, err error, code string) {
	t.Helper()
	var hostErr *HostError
	require.True(t, errors.As(err, &hostErr), "got %v", err)
	assert.Equal(t, code, hostErr.Code)
}

func TestReachableAddress(t *testing.T) {
	listener, err := net.Listen("tcp", "127.0.0.1:0")
	require.NoError(t, err)
	_, port, _ := net.SplitHostPort(listener.Addr().String())

	got, err := reachableAddress(context.Background(), "127.0.0.1", port)
	require.NoError(t, err)
	assert.Equal(t, "127.0.0.1", got)

	require.NoError(t, listener.Close())
	_, err = reachableAddress(context.Background(), "127.0.0.1", port)
	assertHostError(t, err, ErrCodeHostUnreachable)

	_, err = reachableAddress(context.Background(), "no-such-board.invalid", port)
	assertHostError(t, err, ErrCodeHostNotFound)
}

func TestConnectToHostNeedsAPassword(t *testing.T) {
	_, err := ConnectToHost(context.Background(), "auq-01", "")
	assertHostError(t, err, ErrCodeHostAuth)
}

type filesConn struct {
	remote.RemoteConn
	files map[string]string
}

func (c filesConn) ReadFile(path string) (io.ReadCloser, error) {
	if data, ok := c.files[path]; ok {
		return io.NopCloser(strings.NewReader(data)), nil
	}
	return nil, errors.New("no such file")
}

func TestDescribeBoard(t *testing.T) {
	got, err := describeBoard(filesConn{files: map[string]string{
		deviceTreePath:  "arduino,imola\x00qcom,qcm2290\x00",
		"/etc/hostname": "auq-01\n",
		socSerialPath:   "123456\n",
	}}, "10.0.0.1")
	require.NoError(t, err)
	assert.Equal(t, board.Board{
		FQBN: FQBNUnoQ, BoardName: "Arduino UNO Q", Protocol: "network",
		Address: "10.0.0.1", Serial: "123456", CustomName: "auq-01",
	}, got)

	// The address still identifies a board that does not tell its serial number.
	got, err = describeBoard(filesConn{files: map[string]string{deviceTreePath: "arduino,monza\x00"}}, "10.0.0.2")
	require.NoError(t, err)
	assert.Equal(t, FQBNVentunoQ, got.FQBN)

	for _, files := range []map[string]string{{}, {deviceTreePath: "raspberrypi,4-model-b\x00"}} {
		_, err = describeBoard(filesConn{files: files}, "10.0.0.3")
		assertHostError(t, err, ErrCodeHostNotABoard)
	}
}

func TestSameBoard(t *testing.T) {
	known := BoardInfo{Serial: "s1", CustomName: "auq-01"}
	for _, tc := range []struct {
		name  string
		found BoardInfo
		want  bool
	}{
		{"same", BoardInfo{Serial: "s1", CustomName: "AUQ-01"}, true},
		{"nothing known", BoardInfo{}, true},
		{"other serial", BoardInfo{Serial: "s2", CustomName: "auq-01"}, false},
		{"same image, other name", BoardInfo{Serial: "s1", CustomName: "auq-02"}, false},
	} {
		if got := sameBoard(known, tc.found); got != tc.want {
			t.Errorf("%s: sameBoard = %v, want %v", tc.name, got, tc.want)
		}
	}
}

func TestConnectInTimePassesTheResultOn(t *testing.T) {
	want := &Board{Id: "b"}
	got, err := connectInTime(context.Background(), "auq-01", func() (*Board, error) { return want, nil })
	if err != nil || got != want {
		t.Fatalf("connectInTime = %v, %v", got, err)
	}
}
