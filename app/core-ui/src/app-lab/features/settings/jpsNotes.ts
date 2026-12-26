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
  'Verbindung weg? Der Code bleibt sogar da. Die Ausrede leider nicht.',
  'Verbindet sich danach sogar von selbst wieder. Das Kabel einstecken muss man allerdings noch selbst.',
  'Zwingt niemandem ein Update auf. 60 Minuten Ladebalken gelten jetzt nicht mehr als Unterrichtsinhalt.',
  'Hat sogar einen digitalen Zwilling. Der liegt nie zu Hause auf dem Schreibtisch.',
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
