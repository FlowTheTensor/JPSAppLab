package app

import (
	"testing"

	"app-lab-desktop/internal/board"
)

func TestFindDetectedBoardPrefersTheAddress(t *testing.T) {
	network := func(serial, address string) *board.Board {
		return &board.Board{Info: board.BoardInfo{Protocol: "network", Serial: serial, Address: address}}
	}
	// Boards set up from one image can report the same serial.
	first, second, usb := network("same", "10.0.0.1"), network("same", "10.0.0.2"),
		&board.Board{Info: board.BoardInfo{Protocol: "serial", Serial: "usb-1"}}
	boards := []*board.Board{usb, first, second}

	for id, want := range map[string]*board.Board{"10.0.0.2": second, "10.0.0.1": first, "usb-1": usb, "other": nil} {
		if got := findDetectedBoard(boards, id); got != want {
			t.Errorf("findDetectedBoard(%q) = %v, want %v", id, got, want)
		}
	}
}
