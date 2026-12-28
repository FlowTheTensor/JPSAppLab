package fs

import "testing"

func TestCheckAppYaml(t *testing.T) {
	const head = "name: Spiel\ndescription: \"\"\n"
	for _, c := range []struct {
		name, text string
		want       *AppYamlProblem
	}{
		{"ports and bricks", head + "ports: [8080, 7000] # Webseite\nbricks:\n  - arduino:web_ui\n  - arduino:llm:\n      model: x\n      variables:\n        A: b\nicon: 🎮\n", nil},
		{"ports as a list, Windows line ends", "name: Spiel\r\nports:\r\n  - 8080\r\n", nil},
		{"an open bracket", head + "ports: [8080\n", &AppYamlProblem{"syntax", 3}},
		{"a port that is a word", head + "ports:\n  - acht\n", &AppYamlProblem{"syntax", 4}},
		{"a port that cannot be", head + "ports: [80800]\n", &AppYamlProblem{"port", 0}},
		{"no name", "ports: [8080]\n", &AppYamlProblem{"name", 0}},
		{"nothing", "", &AppYamlProblem{"name", 0}},
	} {
		got := CheckAppYaml(c.text)
		if (got == nil) != (c.want == nil) || (got != nil && *got != *c.want) {
			t.Errorf("%s: got %+v, want %+v", c.name, got, c.want)
		}
	}
}
