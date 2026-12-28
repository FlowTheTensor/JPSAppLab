package board

import "testing"

func TestUSBNamesAreReadOnce(t *testing.T) {
	var names usbNames
	reads, answer := 0, ""
	read := func(string) string { reads++; return answer }
	names.get("1", read) // still starting up
	answer = "auq-01"
	for range 3 {
		if got := names.get("1", read); got != "auq-01" {
			t.Errorf("name = %q", got)
		}
	}
	if reads != 2 {
		t.Errorf("read %d times, want 2", reads)
	}
	names.set("1", "auq-02")
	if got := names.get("1", read); got != "auq-02" {
		t.Errorf("after renaming: %q", got)
	}
}
