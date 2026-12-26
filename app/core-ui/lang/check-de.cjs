// Checks de.json against the English texts in the code. Run it after every upstream update:
//   node app/core-ui/lang/check-de.cjs            list new, changed and removed texts
//   node app/core-ui/lang/check-de.cjs --update   accept the current English texts as translated
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const ts = require('typescript');
const { parse } = require('@formatjs/icu-messageformat-parser');

const root = path.resolve(__dirname, '../../..');
const germanPath = path.join(__dirname, 'de.json');
const snapshotPath = path.join(__dirname, 'en.snapshot.json');
const readJson = (file) =>
  fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};

const textOf = (node) => {
  if (ts.isStringLiteralLike(node)) return node.text;
  if (ts.isBinaryExpression(node)) return textOf(node.left) + textOf(node.right);
  if (ts.isParenthesizedExpression(node)) return textOf(node.expression);
  return undefined;
};

const collectEnglish = () => {
  const english = {};
  const files = execFileSync('git', ['ls-files', 'app', 'ui-packages'], {
    cwd: root,
    encoding: 'utf8',
    maxBuffer: 1 << 28,
  })
    .split('\n')
    .filter((f) => /\.tsx?$/.test(f) && !/\.(test|stories|d)\.tsx?$|stories\//.test(f))
    .filter((f) => fs.existsSync(path.join(root, f)));
  for (const file of files) {
    const code = fs.readFileSync(path.join(root, file), 'utf8');
    if (!code.includes('defaultMessage')) continue;
    const visit = (node) => {
      if (ts.isObjectLiteralExpression(node)) {
        const get = (key) => {
          const prop = node.properties.find((p) => p.name?.text === key);
          return prop?.initializer && textOf(prop.initializer);
        };
        const id = get('id');
        const text = get('defaultMessage');
        if (id !== undefined && text !== undefined) {
          if (id in english && english[id] !== text) {
            console.log(`Same id, different texts: ${id}`);
          }
          english[id] ??= text;
        }
      }
      ts.forEachChild(node, visit);
    };
    visit(ts.createSourceFile(file, code, ts.ScriptTarget.Latest, true));
  }
  return Object.fromEntries(Object.entries(english).sort(([a], [b]) => (a < b ? -1 : 1)));
};

// Names of the placeholders and tags in a text, so that a translation cannot lose one.
const placeholders = (text) => {
  const names = new Set();
  const walk = (parts) => {
    for (const part of parts) {
      if (part.type >= 1 && part.type <= 6) names.add(part.value);
      if (part.type === 8) {
        names.add(`<${part.value}>`);
        walk(part.children);
      }
      for (const option of Object.values(part.options ?? {})) walk(option.value);
    }
  };
  walk(parse(text));
  return [...names].sort().join(', ');
};

const english = collectEnglish();
const german = readJson(germanPath);
const snapshot = readJson(snapshotPath);

const added = Object.keys(english).filter((id) => !(id in snapshot) && !(id in german));
const changed = Object.keys(english).filter(
  (id) => id in german && id in snapshot && snapshot[id] !== english[id],
);
const removed = Object.keys(german).filter((id) => !(id in english));
const broken = Object.keys(german).filter((id) => {
  if (!(id in english)) return false;
  try {
    return placeholders(english[id]) !== placeholders(german[id]);
  } catch {
    return true;
  }
});

const print = (title, ids, line) => {
  console.log(`${title}: ${ids.length}`);
  for (const id of ids) console.log(`  ${line(id)}`);
};
print('New, not translated', added, (id) => `${id} = ${english[id]}`);
print('English text changed', changed, (id) => `${id} = ${snapshot[id]} -> ${english[id]}`);
print('No longer in the code', removed, (id) => id);
print('Placeholders differ', broken, (id) => id);

if (process.argv.includes('--update')) {
  fs.writeFileSync(snapshotPath, `${JSON.stringify(english, null, 2)}\n`);
  console.log('en.snapshot.json updated.');
} else if (added.length + changed.length + removed.length + broken.length > 0) {
  process.exitCode = 1;
}
