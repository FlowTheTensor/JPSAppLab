package localfolder

import (
	"errors"
	"io/fs"
	"os"
	"path/filepath"
	"strconv"
	"strings"
)

// The files of a new app, the same as the board makes for "Create new app".
var newAppFiles = map[string]string{
	"app.yaml": "name: %NAME%\nicon: 😀\nports: []\nbricks: []\n",
	"python/main.py": `import time

from arduino.app_utils import App

print("Hello world!")


def loop():
    """This function is called repeatedly by the App framework."""
    # You can replace this with any code you want your App to run repeatedly.
    time.sleep(10)


# See: https://docs.arduino.cc/software/app-lab/tutorials/getting-started/#app-run
App.run(user_loop=loop)
`,
	"sketch/sketch.ino": `void setup() {
  // put your setup code here, to run once:

}

void loop() {
  // put your main code here, to run repeatedly:

}
`,
	"sketch/sketch.yaml": `profiles:
  default:
    platforms:
      - platform: arduino:zephyr
    libraries:
default_profile: default
`,
}

// CheckAppName reports whether an app and its folder can have the name.
func CheckAppName(name string) error {
	if name == "" || strings.HasPrefix(name, ".") || strings.HasSuffix(name, ".") || strings.TrimSpace(name) != name ||
		strings.ContainsAny(name, `<>:"/|?*\`) || !filepath.IsLocal(name) {
		return &Error{CodeName, strconv.Quote(name) + " cannot be the name of an app"}
	}
	return nil
}

// CreateApp makes a new app in a new folder in parent, opens the folder and returns it.
func (f *Folders) CreateApp(parent, name string) (string, error) {
	if err := CheckAppName(name); err != nil {
		return "", err
	}
	root := filepath.Join(parent, name)
	if err := os.Mkdir(root, 0o755); err != nil {
		if errors.Is(err, fs.ErrExist) {
			err = &Error{CodeExists, root + " already exists"}
		}
		return "", err
	}
	for rel, content := range newAppFiles {
		path := filepath.Join(root, filepath.FromSlash(rel))
		content = strings.ReplaceAll(content, "%NAME%", strconv.Quote(name))
		if err := errors.Join(os.MkdirAll(filepath.Dir(path), 0o755), os.WriteFile(path, []byte(content), 0o644)); err != nil {
			_ = os.RemoveAll(root)
			return "", err
		}
	}
	return root, f.Add(root)
}
