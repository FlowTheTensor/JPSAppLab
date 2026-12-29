# JPS App Lab

JPS App Lab ist die geänderte Version von [Arduino App Lab](https://github.com/arduino/arduino-app-lab)
für den Unterricht an der Jakob-Preh-Schule. Sie steht wie das Original unter der [GPL-3.0](LICENSE)
und ist kein Produkt von Arduino. Grundlage ist die Original-Version 0.13.0.

## Änderungen gegenüber dem Original

- 2026-12-26: deutsche Übersetzung
- 2026-12-26: eigener Name, eigenes Logo, kein Update auf das Original
- 2026-12-26: drei Tabs, Ordner und .ard-Dateien ohne Board, Verbinden mit Namen, Netzwerksuche nur auf Wunsch
- 2026-12-26: Weiterarbeiten bei Verbindungsabbruch, Updates für das Board nur auf Wunsch
- 2026-12-26: heller Modus, Schriftgröße im Editor, Link zum digitalen Zwilling
- 2026-12-28: schnelleres Hochladen und Verbinden, Hilfspaket für Sketche nur auf Wunsch neu
- 2026-12-28: app.yaml auch direkt auf dem Board bearbeiten, Apps vom Board auf einmal laden
- 2026-12-28: Hilfspaket für Sketche im Installer
- 2026-12-29: digitaler Zwilling und Simulation im Programm, Schullogo in jeder Ansicht

Die Änderungen je Version stehen in `app/core-ui/src/app-lab/features/settings/jpsNotes.ts`.

## Nach einem Update vom Original

Die Original-Version steht in `originalVersion` in `standalone-apps/app-lab-desktop/internal/app/app.go`, oben in
dieser Datei und in der [README](README.md). Die README des Originals liegt in `docs/original-readme.md`.

## Hilfspaket für Sketche

Der Installer bringt das Paket `arduino:zephyr` mit, das die Schreibhilfe in Sketchen braucht. Die Dateien kommen
unverändert von Arduino und werden beim ersten Verbinden ohne Internet eingerichtet
(`standalone-apps/app-lab-desktop/internal/sketchsupport`). Die Lizenzen liegen in den Archiven. Die Version steht als
`HILFSPAKET` in `.github/workflows/windows-programm.yml`.

## Namen ändern

Der Anzeigename steht überall als "JPS App Lab". In Git Bash:

    git grep -lF "JPS App Lab" | xargs sed -i "s/JPS App Lab/Neuer Name/g"
    node app/core-ui/lang/check-de.cjs --update

Nach einem Update vom Original zeigt `git grep -n "Arduino App Lab"`, ob neue Stellen dazugekommen sind.

## Digitaler Zwilling

Der Zwilling kommt aus dem Repo [ArduinoDigZwilling](https://github.com/FlowTheTensor/ArduinoDigZwilling). Eine neue
Fassung kommt so ins Programm (den Ordner `ui-packages/images/public/zwilling` nicht von Hand ändern):

    git clone https://github.com/FlowTheTensor/ArduinoDigZwilling ../zwilling
    node dev-utils/zwilling/holen.mjs ../zwilling

Das Skript bricht ab, wenn sich eine Stelle geändert hat, die es anpassen muss.

## Logo

- `ui-packages/images/assets/images/jps-school-logo.png`: Schullogo auf den Startseiten, im Tab "Lokal" und oben rechts in der Leiste
- `ui-packages/images/assets/jps-mark.svg`: graues Zeichen im leeren Editor
- `standalone-apps/app-lab-desktop/build/appicon.svg`: Vorlage für das App-Symbol. Als PNG (1024 x 1024)
  liegt es dreimal vor: `build/appicon.png`, `internal/app/arduino-app-lab.png` und
  `build/debian/arduino-app-lab/usr/share/pixmaps/arduino-app-lab.png`

## Technische Kennungen

- Das Paket für den UNO Q heißt `jps-app-lab`. Es ersetzt beim Installieren das Paket `arduino-app-lab`.
  Zurück zum Original: `sudo apt install arduino-app-lab`.
- Auf dem PC hat die App eigene Ordner für Programm und Daten und kann neben dem Original installiert sein.
- Updates: Ohne `ARDUINO_APP_LAB_UPDATE_URL` sucht die App keine neue Version von sich selbst. Eine neue
  Version wird von Hand installiert. Updates für das Board laufen weiter wie im Original.
- Das Protokoll `arduino-app-lab://` bleibt, weil die Anmeldung mit dem Arduino-Konto darüber zurückkommt.
  Sind beide Apps installiert, öffnet die Anmeldung die zuletzt installierte.
- Die Dateien `gon-*.json` (Signieren für macOS) gehören zum Original und sind nicht angepasst.
