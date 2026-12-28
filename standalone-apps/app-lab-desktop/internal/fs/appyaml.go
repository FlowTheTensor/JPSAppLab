package fs

import (
	"errors"
	"io"
	"strings"

	"github.com/goccy/go-yaml"
)

// AppYamlProblem tells why the board would not accept an app.yaml. The board drops an app with a broken one from its
// list, so such a text must not get there.
type AppYamlProblem struct {
	Kind string `json:"kind"` // "syntax", "name" or "port"
	Line int    `json:"line"` // 0 if unknown
}

// CheckAppYaml returns nil for a text that the board accepts. It reads the fields like arduino-app-cli does.
func CheckAppYaml(text string) *AppYamlProblem {
	var app struct {
		Name            string   `yaml:"name"`
		Description     string   `yaml:"description"`
		Ports           []int    `yaml:"ports"`
		Bricks          []any    `yaml:"bricks"`
		Icon            string   `yaml:"icon"`
		RequiredDevices []string `yaml:"required_devices"`
	}
	if err := yaml.NewDecoder(strings.NewReader(text)).Decode(&app); err != nil && !errors.Is(err, io.EOF) {
		problem := &AppYamlProblem{Kind: "syntax"}
		var located yaml.Error
		if errors.As(err, &located) {
			if token := located.GetToken(); token != nil && token.Position != nil {
				problem.Line = token.Position.Line
			}
		}
		return problem
	}
	if strings.TrimSpace(app.Name) == "" {
		return &AppYamlProblem{Kind: "name"}
	}
	for _, port := range app.Ports {
		if port < 1 || port > 65535 {
			return &AppYamlProblem{Kind: "port"}
		}
	}
	for _, brick := range app.Bricks {
		switch entry := brick.(type) {
		case string:
			continue
		case map[string]any:
			if len(entry) == 1 {
				continue
			}
		}
		return &AppYamlProblem{Kind: "syntax"}
	}
	return nil
}
