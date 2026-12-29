// Was JPS App Lab kann und was sich je Version geändert hat, für die Bereiche unten in den Einstellungen.
// Nur auf Deutsch, damit sich die Texte ohne Übersetzung ändern lassen. Der Ton darf sarkastisch sein,
// der Inhalt muss stimmen.

export const FEATURES = [
  'Schreit nicht mehr im Netzwerk herum. Man kann den Arduino jetzt sogar einfach beim Namen nennen und ist verbunden. Spart so viel Unterrichtszeit, dass man fast Unterricht machen könnte.',
  'Die Netzwerksuche hat sogar einen Stopp-Knopf. Revolutionär.',
  'Merkt sich sogar die letzten fünf Boards beim Namen. Mehr schafft montags um acht auch sonst niemand.',
  'Zeigt Quellcode sogar, wenn kein Board angeschlossen ist. Text auf einem Bildschirm, ganz ohne Zusatzhardware.',
  'Der Quellcode lässt sich sogar zoomen. „Ich kann das von hinten nicht lesen“ hat damit ausgedient.',
  'Öffnet .ard-Dateien sogar ohne Board. Es sind ja auch nur Dateien.',
  'Fragt beim Hochladen sogar nach, bevor Änderungen auf dem Board überschrieben werden. Manieren kann man also programmieren.',
  'Lässt einen sogar die app.yaml bearbeiten. Ports eintragen ohne SSH, ein lang gehegter Menschheitstraum.',
  'Verbindung weg? Der Code bleibt sogar da. Die Ausrede leider nicht.',
  'Verbindet sich danach sogar von selbst wieder. Das Kabel einstecken muss man allerdings noch selbst.',
  'Zwingt niemandem ein Update auf. 60 Minuten Ladebalken gelten jetzt nicht mehr als Unterrichtsinhalt.',
  'Hat sogar einen digitalen Zwilling. Der liegt nie zu Hause auf dem Schreibtisch.',
  'Simuliert den eigenen Sketch sogar mit Steckbrett, LEDs und Tastern. Was dabei durchbrennt, muss niemand nachbestellen.',
  'Hat sogar einen hellen Modus. Gut für den Beamer, pädagogisch wertvoll, und die letzte Reihe ist auch wieder wach.',
  'Spricht sogar Deutsch. Im Deutschunterricht wäre das Mindestanforderung.',
  'Die Einstellungen gibt es sogar ohne Board. Die Sprache umzustellen ist überraschenderweise kein Hardwareproblem.',
  'Schließt man die Einstellungen, landet man sogar wieder da, wo man vorher war.',
];

interface PatchNotes {
  /** Fehlt nur beim neuesten Eintrag: Die Nummer entsteht erst beim Bauen. Vor dem nächsten Eintrag nachtragen. */
  version?: string;
  notes: string[];
}

// Die neueste Version zuerst.
export const PATCH_NOTES: PatchNotes[] = [
  {
    notes: [
      'Der digitale Zwilling wird jetzt sogar angezeigt. Bisher hat ihn das Programm unter Windows selbst blockiert. Sicherheit geht vor, auch vor Funktion.',
      'Beim Knopf „Simulieren“ steht jetzt, dass Python dort nicht läuft. Vorher durfte man das selbst herausfinden.',
    ],
  },
  {
    version: '2026-12-29_v2',
    notes: [
      'Die eingebaute LED leuchtet jetzt auch auf dem simulierten UNO Q. Sichtbar. Bei einer LED ist das von Vorteil.',
      'Sie leuchtet sogar bei LOW, genau wie beim echten Board. Das ist kein Fehler, das hat sich jemand so ausgedacht.',
    ],
  },
  {
    version: '2026-12-29_v1',
    notes: [
      'Der digitale Zwilling wohnt jetzt im Programm statt im Browser. Er braucht sogar kein Internet mehr. Damit ist er vielen Menschen voraus.',
      'Neuer Knopf „Simulieren“ im Tab „Lokal“: Neben dem Editor erscheint ein UNO Q mit Steckbrett und führt den eigenen Sketch aus. „Ich hatte kein Board“ ist damit auch erledigt.',
      'Die Schaltung liegt als schaltung.json im Ordner der App. Man kann sie sogar abgeben. Pünktlich, theoretisch.',
      'LEDs ohne Vorwiderstand brennen in der Simulation durch. Das kostet sogar nichts, außer Würde.',
      'Python, Bridge und LED-Matrix kann die Simulation nicht. Sie sagt es wenigstens, statt so zu tun.',
      'Das Schullogo hängt jetzt immer oben rechts, sogar im Tab „Lokal“. Falls jemand vergisst, wo er gerade sitzt.',
    ],
  },
  {
    version: '2026-12-28_v1',
    notes: [
      'Die app.yaml lässt sich jetzt auch direkt auf dem Board bearbeiten. Eine Textdatei in einem Texteditor ändern, ganz ohne SSH und nano. Das Original hielt das für zu gewagt.',
      'Steht in der app.yaml Unsinn, nennt das Programm sogar die Zeile und behält die Datei bei sich, bis sie stimmt. Das Board wirft die App sonst beleidigt aus der Liste.',
      'Holt eine App vom Board jetzt auf einmal. Danach gehen Ordner und Dateien sofort auf, statt jeden Klick erst mit dem Board auszudiskutieren.',
      'Hochladen braucht statt acht Befehlen nur noch zwei. Hat sich nichts geändert, wird sogar nichts übertragen. Dass das je anders war, wundert uns auch.',
      'Beim Hochladen und Starten steht jetzt sogar, wie viele Sekunden es gedauert hat. Endlich lässt sich Ungeduld messen.',
      'Das Hilfspaket für Sketche steckt jetzt im Installer. Der Ladebalken unten braucht damit nicht einmal mehr Internet, um fertig zu werden. Neue Ausreden bitte selbst mitbringen.',
      'Neue Hilfspakete lädt das Programm nur noch, wenn es jemand will. Der Installer ist dafür dicker geworden. Wir reden nicht darüber.',
      'Fragt das Board nur noch alle 30 Sekunden statt alle 3, ob es noch Internet hat. Vertrauen ist eben auch wichtig.',
      'Erkennt eingesteckte Boards schneller, zeigt Bilder schneller und merkt sogar schneller, dass eine App schon läuft.',
    ],
  },
  {
    version: '2026-12-26_v3',
    notes: [
      'Der Installer trägt seine Versionsnummer jetzt sogar im Dateinamen, und ältere Versionen bleiben auf GitHub. Früher war eben nicht alles schlechter.',
    ],
  },
  {
    version: '2026-12-26_v2',
    notes: [
      'Neu: Features und Patchnotes in den Einstellungen. Du liest sie gerade. Damit gehörst du zu einer sehr kleinen Gruppe.',
    ],
  },
  {
    version: '2026-12-26_v1',
    notes: [
      'Erste Version mit Versionsnummer. Vorher hieß jede einfach „die neue“.',
      'Nach Updates wird nur noch gesucht, wenn es jemand will. Vor dem Installieren kommt sogar eine Rückfrage, und „Abbrechen“ ist schon ausgewählt.',
      'Strg und Plus, Minus oder Mausrad ändern die Schriftgröße im Editor. Strg und 0 macht alles wieder rückgängig, falls jemand 40 Punkt für eine gute Idee hielt.',
      '.ard-Dateien lassen sich im Tab „Lokal“ öffnen. Vorhandene Ordner bleiben dabei sogar heil.',
      'Oben rechts gibt es einen Knopf für hell und dunkel und ein Zahnrad für die Einstellungen. Man muss sie also nicht mehr suchen.',
      'In den Einstellungen steht jetzt, auf welcher Original-Version das alles beruht. Ehre, wem Ehre gebührt.',
    ],
  },
];
