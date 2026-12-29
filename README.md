# JPS App Lab

JPS App Lab ist eine Lernumgebung für den Arduino UNO Q, gemacht für den Unterricht an der
Jakob-Preh-Schule. Sie beruht auf [Arduino App Lab](https://github.com/arduino/arduino-app-lab) 0.13.0,
ist aber kein Produkt von Arduino.

<img src="docs/jps-app-lab.png" alt="Der Tab „Lokal“ mit einem geöffneten Projekt" width="700">

## Herunterladen

1. Öffne die [Releases](https://github.com/FlowTheTensor/JPSAppLab/releases). Ganz oben steht die neueste
   Version, ältere stehen darunter.
2. Lade die Datei `JPS-App-Lab-….exe` herunter und starte sie.
3. Das Programm ist nicht signiert. Zeigt Windows eine Warnung, klicke auf „Weitere Informationen“ und
   dann auf „Trotzdem ausführen“.

JPS App Lab kann neben dem originalen Arduino App Lab installiert sein. Für viele Computer gibt es die
Installation ohne Fenster: `JPS-App-Lab-….exe /S`.

## Was anders ist als im Original

- **Drei Tabs:** „Lokal“, „USB und Direktverbindung“ und „Netzwerkerkundung“ sind immer erreichbar.
- **Ohne Board arbeiten:** Ordner auf dem Computer öffnen, Apps anlegen, bearbeiten und später hochladen.
- **.ard-Dateien** lassen sich auch ohne Board öffnen.
- **Mit Namen verbinden:** zum Beispiel `auq-01.local`. Das Netzwerk wird nur auf Wunsch durchsucht.
- **Verbindung weg?** Der Code bleibt offen und lässt sich weiter ändern. Die App verbindet sich von selbst
  wieder.
- **`app.yaml` bearbeiten**, auch direkt auf dem Board. Fehler werden gemeldet, bevor sie dort landen.
- **Updates nur auf Wunsch:** Niemand muss im Unterricht auf ein Update warten. Das Hilfspaket für Sketche bringt
  der Installer mit.
- **Deutsche Oberfläche**, heller Modus für den Beamer und eine Schriftgröße, die sich im Editor ändern lässt.
- **Digitaler Zwilling des UNO Q** direkt im Programm, auch ohne Internet. Es gibt ihn auch als
  [Webseite](https://flowthetensor.github.io/ArduinoDigZwilling/#unoq).
- **Sketch simulieren:** Neben dem Editor führt ein Steckbrett mit LEDs, Widerständen und Tastern den eigenen Sketch
  aus. Python, die Bridge und die LED-Matrix brauchen weiter ein echtes Board.

Die weniger ernste Fassung dieser Liste steht in der App ganz unten in den Einstellungen, zusammen mit den
Patchnotes.

## Was noch offen ist

- Mit einem UNO Q am USB-Kabel ist das Programm ausprobiert, über WLAN und in der Klasse noch nicht.
- Die Windows-Version wird automatisch gebaut. Für macOS, Linux und den UNO Q selbst gibt es noch kein
  fertiges Programm.

## Selbst bauen und ändern

GitHub baut nach jeder Änderung an `main` eine neue Windows-Version, siehe
[windows-programm.yml](.github/workflows/windows-programm.yml). Änderungen nur an Texten wie dieser README lösen
keinen Bau aus. Die Version besteht aus dem Tag und einer Zahl, zum Beispiel `2026-12-26_v1`.

Auf dem eigenen Computer:

1. Node, Yarn, Go und Wails in den Versionen aus [mise.toml](mise.toml) installieren. Für Windows steht das
   genauer in [docs/windows-setup.md](docs/windows-setup.md) (Englisch).
2. `yarn` im Hauptordner ausführen.
3. `yarn start-app-lab-desktop` startet die App zum Entwickeln, `yarn build:arduino-app-lab-desktop` baut sie.
   Unter Windows geht das in Git Bash.

Weitere Hinweise:

- [JPS-VERSION.md](JPS-VERSION.md): Name, Logo und technische Kennungen
- [docs/original-readme.md](docs/original-readme.md): die README des Originals (Englisch)
- `app/core-ui/lang/de.json`: die deutschen Texte der Oberfläche
- `app/core-ui/src/app-lab/features/settings/jpsNotes.ts`: Features und Patchnotes

## Lizenz

JPS App Lab steht wie das Original unter der [GPL-3.0](LICENSE). Copyright © 2025 Arduino SA, geändert von der
Jakob-Preh-Schule. „Arduino“ ist eine Marke von Arduino SA.
