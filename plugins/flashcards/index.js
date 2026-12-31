const fs = require('node:fs/promises');
const path = require('node:path');

function readCards(source, type) {
  let category = '';
  const cards = [];
  for (const line of source.split(/\r?\n/)) {
    if (line.startsWith('## ')) category = line.slice(3).trim();
    if (!/^\|\s*\d+\s*\|/.test(line)) continue;
    const cells = line.split('|').slice(1, -1).map(cell => cell.trim());
    if (cells.length !== 5) continue;
    const [number, first, second, third, fourth] = cells;
    const base = first.replace(/\s*\[[^\]]*\]/g, '').trim();
    cards.push(type === 'words'
      ? {id: 'word-' + number, category, english: first, spanish: second, pronunciation: third, example: fourth}
      : {id: 'verb-' + number, category: 'Verbos irregulares', english: base, spanish: fourth, forms: [first, second, third]});
  }
  return cards;
}

module.exports = function flashcardsPlugin(context) {
  return {
    name: 'elp-flashcards',
    async loadContent() {
      const docs = path.join(context.siteDir, 'docs');
      const [words, verbs] = await Promise.all([
        fs.readFile(path.join(docs, 'vocabulary/46-100-palabras.md'), 'utf8'),
        fs.readFile(path.join(docs, 'verb-tenses/31-pasado.md'), 'utf8')
      ]);
      return {words: readCards(words, 'words'), verbs: readCards(verbs, 'verbs')};
    },
    async contentLoaded({content, actions}) {
      const data = await actions.createData('decks.json', JSON.stringify(content));
      actions.setGlobalData({verbs: content.verbs, words: content.words});
      const base = context.baseUrl || '/';
      actions.addRoute({path: base + 'flashcards', component: '@site/src/components/Flashcards/index.tsx', modules: {decks: data}, exact: true});
    }
  };
};
