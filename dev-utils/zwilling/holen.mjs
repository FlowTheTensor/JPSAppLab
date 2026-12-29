// Holt den digitalen Zwilling (https://github.com/FlowTheTensor/ArduinoDigZwilling) in das Programm.
// Aufruf: node dev-utils/zwilling/holen.mjs <Ordner mit dem geklonten Zwilling>
// Das Ergebnis in ui-packages/images/public/zwilling nicht von Hand ändern, der nächste Aufruf ersetzt es.
import { execFileSync } from 'node:child_process';
import {
  cpSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { build } from 'esbuild';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(HERE, '../../ui-packages/images/public/zwilling');
const BOARD = 'unoq';

if (!process.argv[2]) {
  throw new Error('Bitte den Ordner mit dem geklonten Zwilling angeben.');
}
const from = path.resolve(process.argv[2]);
const read = (name) =>
  readFileSync(path.join(from, name), 'utf8').replaceAll('\r\n', '\n');

// Bricht ab, wenn sich eine Stelle im Original geändert hat. Dann muss hier jemand nachsehen.
const change = (name, text, changes) => {
  for (const [old, next] of changes) {
    const count = text.split(old).length - 1;
    if (count !== 1) {
      throw new Error(`${name}: ${count} statt 1 Treffer für: ${old}`);
    }
    text = text.replace(old, () => next);
  }
  return text;
};

const page = (name, script, changes = []) =>
  change(name, read(name), [
    ...changes,
    // Ohne Internet: keine Schriften von Google, es greifen die Ersatzschriften.
    ['<link rel="preconnect" href="https://fonts.googleapis.com">\n', ''],
    [
      '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n',
      '',
    ],
    [/<link href="https:\/\/fonts\.googleapis[^>]*>\n/.exec(read(name))[0], ''],
    [
      '<script src="lib/farbschema.js"></script>',
      '<script src="einbau.js"></script>\n<script src="lib/farbschema.js"></script>',
    ],
    ['</head>', '<link rel="stylesheet" href="einbau.css">\n</head>'],
    [/<script type="importmap">[\s\S]*?<\/script>\n/.exec(read(name))[0], ''],
    // Ein Modul dürfte der abgeschottete Rahmen nicht laden, ein einfaches Skript schon.
    [
      `<script type="module" src="${script}"></script>`,
      `<script src="${path.basename(script)}"></script>`,
    ],
  ]);

// index.html heißt hier pinout.html, weil Wails index.html als seine eigene Startseite behandelt.
const pages = {
  'pinout.html': page('index.html', 'app.js', [
    ['<a href="index.html" class="an">', '<a href="pinout.html" class="an">'],
  ]),
  'labor.html': page('labor.html', 'labor/labor.js', [
    ['<a href="index.html" data', '<a href="pinout.html" data'],
  ]),
};

const { BOARDS } = await import(pathToFileURL(path.join(from, 'boards.js')));
const board = BOARDS.find(({ id }) => id === BOARD);

// Die eingebaute LED des UNO Q leuchtet bei LOW, siehe das Beispiel „Blink“ von Arduino:
// https://github.com/arduino/app-bricks-examples
const sources = {
  'boards.js': () => `export const BOARDS = ${JSON.stringify([board])};\n`,
  'labor/labor.js': (text) =>
    change('labor.js', text, [
      [
        'lies(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }',
        'lies(k) { return window.einbau.lies(k); }',
      ],
      [
        'schreib(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ohne Speicher */ } }',
        'schreib(k, v) { window.einbau.schreib(k, v); }',
      ],
      ['gespeichert.code || bsp[0].code', 'gespeichert.code ?? bsp[0].code'],
      ['"index.html#" + L.B.id', '"pinout.html#" + L.B.id'],
      [
        'lz.starte(codeLesen())',
        'lz.starte(window.einbau.vorbereiten(codeLesen()))',
      ],
      [
        'else fehlerZeigen(e.message);',
        'else fehlerZeigen(e.message, e.zeile);',
      ],
      ['\nstart();\n', '\nwindow.einbau.start(start);\n'],
      ['window.__labor = { L,', 'window.__labor = { codeLesen, codeSetzen, L,'],
      [
        'L.ledIntern = z.modus === "OUTPUT" && z.wert;',
        'L.ledIntern = z.modus === "OUTPUT" && !z.wert;',
      ],
      ['return L.ledIntern ? 1 : 0;', 'return L.ledIntern ? 0 : 1;'],
      [
        '${L.ledIntern ? \'<span class="h">HIGH',
        '${L.pinZustand.LED_INTERN.wert ? \'<span class="h">HIGH',
      ],
    ]),
  'labor/beispiele.js': (text) =>
    change('beispiele.js', text, [
      [
        'digitalWrite(LED_BUILTIN, HIGH);   // LED an',
        'digitalWrite(LED_BUILTIN, LOW);    // LED an (beim UNO Q leuchtet sie bei LOW)',
      ],
      [
        'digitalWrite(LED_BUILTIN, LOW);    // LED aus',
        'digitalWrite(LED_BUILTIN, HIGH);   // LED aus',
      ],
      [
        'digitalWrite(LED_BUILTIN, zustand);',
        'digitalWrite(LED_BUILTIN, !zustand);   // die LED leuchtet bei LOW',
      ],
      [
        '    digitalWrite(LED_BUILTIN, HIGH);\n',
        '    digitalWrite(LED_BUILTIN, LOW);    // LED an\n',
      ],
      [
        '    digitalWrite(LED_BUILTIN, LOW);\n',
        '    digitalWrite(LED_BUILTIN, HIGH);   // LED aus\n',
      ],
    ]),
};

const bundle = async (entry) => {
  const { outputFiles } = await build({
    entryPoints: [path.join(from, entry)],
    bundle: true,
    write: false,
    format: 'iife',
    charset: 'utf8',
    legalComments: 'inline',
    logLevel: 'error',
    plugins: [
      {
        name: 'zwilling',
        setup({ onResolve, onLoad }) {
          onResolve({ filter: /^three$/ }, () => ({
            path: path.join(from, 'lib/three.module.min.js'),
          }));
          onResolve({ filter: /^three\/addons\// }, (args) => ({
            path: path.join(from, 'lib/addons', args.path.slice(13)),
          }));
          onLoad({ filter: /\.js$/ }, (args) => {
            const name = path.relative(from, args.path).replaceAll('\\', '/');
            return sources[name] && { contents: sources[name](read(name)) };
          });
        },
      },
    ],
  });
  return outputFiles[0].text;
};

const [app, labor] = await Promise.all([
  bundle('app.js'),
  bundle('labor/labor.js'),
]);

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
for (const [name, text] of Object.entries({
  ...pages,
  'app.js': app,
  'labor.js': labor,
})) {
  writeFileSync(path.join(OUT, name), text);
}
for (const name of [
  'LICENSE',
  'img/favicon.svg',
  'img/logoschulecyber-klein.png',
  'lib/acorn.js',
  'lib/acorn-LICENSE',
  'lib/codemirror',
  'lib/farbschema.js',
]) {
  cpSync(path.join(from, name), path.join(OUT, name), { recursive: true });
}
for (const name of ['einbau.js', 'einbau.css']) {
  cpSync(path.join(HERE, name), path.join(OUT, name));
}

const commit = execFileSync('git', ['-C', from, 'rev-parse', 'HEAD'], {
  encoding: 'utf8',
}).trim();
writeFileSync(
  path.join(OUT, 'HERKUNFT.txt'),
  `Digitaler Zwilling und Labor aus https://github.com/FlowTheTensor/ArduinoDigZwilling
Stand: ${commit}
Lizenzen: LICENSE, lib/acorn-LICENSE, lib/codemirror/LICENSE

Für JPS App Lab geändert von dev-utils/zwilling/holen.mjs: nur der UNO Q, keine Schriften aus dem Internet,
die eingebaute LED leuchtet bei LOW wie auf dem Board, Speichern über das Programm.
`,
);
