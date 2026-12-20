const fs = require('node:fs');
const path = require('node:path');
const posix = path.posix;
const EN = 'i18n/en/docusaurus-plugin-content-docs/current';

function walk(root, dir = '') {
  const full = path.join(root, dir);
  if (!fs.existsSync(full)) return [];
  return fs.readdirSync(full, {withFileTypes: true}).sort((a,b)=>a.name.localeCompare(b.name)).flatMap(entry => {
    const relative = posix.join(dir, entry.name);
    return entry.isDirectory() ? walk(root, relative) : entry.isFile() && /\.mdx?$/.test(entry.name) ? [relative] : [];
  });
}

// This is a targeted check for inline document links across the translated/fallback boundary.
// Docusaurus still checks the complete rendered route graph and anchors during build.
function inspect(root, planned = []) {
  const originals = new Set(walk(path.join(root, 'docs')));
  const translations = new Set(walk(path.join(root, EN)));
  const issues = [];
  for (const relative of planned) {
    if (!originals.has(relative)) throw new Error('Unknown canonical document: ' + relative);
  }
  const effectiveTranslations = new Set([...translations, ...planned]);
  for (const relative of translations) {
    if (!originals.has(relative)) issues.push({file: EN + '/' + relative, line: 1, reason: 'Translation has no canonical source'});
  }
  for (const relative of originals) {
    const localized = effectiveTranslations.has(relative);
    // Before a translation exists, inspect its canonical source as the prospective translation.
    const file = (translations.has(relative) ? EN : 'docs') + '/' + relative;
    const lines = fs.readFileSync(path.join(root, file), 'utf8').split(/\r?\n/);
    let fence = null;
    for (const [index, line] of lines.entries()) {
      const delimiter = line.match(/^\s*([~]{3,}|\x60{3,})/);
      if (delimiter) {
        if (!fence) fence = delimiter[1];
        else if (fence[0] === delimiter[1][0] && delimiter[1].length >= fence.length) fence = null;
        continue;
      }
      if (fence) continue;
      const prose = line.replace(/\x60+[^\x60]*\x60+/g, '');
      for (const match of prose.matchAll(/(?<!!)\[[^\]\n]+\]\(\s*(\.{1,2}\/[^)\s#]+\.mdx?)(?:#[^)\s]*)?\s*\)/g)) {
        const target = posix.normalize(posix.join(posix.dirname(relative), match[1]));
        if (!originals.has(target)) continue;
        if (effectiveTranslations.has(target) !== localized) {
          issues.push({file, line: index+1, target, reason: 'Relative link crosses translated/fallback trees; use Docusaurus Link with the verified public route'});
        }
      }
    }
  }
  return issues;
}

if (require.main === module) {
  const args = process.argv.slice(2);
  if (args.length && (args[0] !== '--plan' || args.length < 2)) {
    console.error('Usage: node scripts/check-i18n-links.cjs [--plan relative/doc.md ...]');
    process.exit(2);
  }
  const planned = args.length ? args.slice(1) : [];
  let issues;
  try {
    issues = inspect(path.resolve(__dirname, '..'), planned);
  } catch (error) {
    console.error('i18n: ' + error.message);
    process.exit(2);
  }
  if (planned.length) console.log('i18n: projected translation set: ' + planned.join(', '));
  for (const issue of issues) console.error(issue.file + ':' + issue.line + ' — ' + issue.reason + (issue.target ? ' (' + issue.target + ')' : ''));
  if (issues.length) {
    console.error('i18n: ' + issues.length + ' issue(s). Fix links before building.');
    process.exitCode = 1;
  } else console.log('i18n: no relative links across translated/fallback trees.');
}

module.exports = {inspect};
