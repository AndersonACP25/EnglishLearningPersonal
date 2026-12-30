const fs = require('node:fs/promises');
const path = require('node:path');
const {categories, tags: tagLabels} = require('./taxonomy');

async function walk(directory) {
  const entries = await fs.readdir(directory, {withFileTypes: true});
  const files = await Promise.all(entries.map(entry => {
    const file = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(file) : [file];
  }));
  return files.flat().filter(file => /\.mdx?$/.test(file)).sort();
}

function parseDocument(source, relativePath) {
  const front = source.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  const metadata = front?.[1] || '';
  const read = key => metadata.match(new RegExp('^' + key + ':\\s*(.+)$', 'm'))?.[1].trim().replace(/^["']|["']$/g, '');
  const body = front ? source.slice(front[0].length) : source;
  const id = relativePath.replace(/\.mdx?$/, '');
  const title = read('title') || body.match(/^# (.+)$/m)?.[1] || id;
  const slug = read('slug');
  const basename = path.posix.basename(id);
  const dirname = path.posix.dirname(id);
  const routeName = basename.replace(/^\d+[-_]/, '');
  const defaultRoute = '/' + [dirname === '.' ? '' : dirname, basename === 'index' ? '' : routeName].filter(Boolean).join('/');
  const route = slug ? (slug.startsWith('/') ? slug : '/' + [path.posix.dirname(id) === '.' ? '' : path.posix.dirname(id), slug].filter(Boolean).join('/')) : defaultRoute;
  const text = body.replace(/<[^>]+>/g, ' ').replace(/!?(\[([^\]]+)\])\([^)]+\)/g, '$2').replace(/^\s*:::\w*\s*/gm, '').replace(/\|/g, ' · ').replace(/^[\s#*-]+$/gm, '').replace(/\s+/g, ' ').trim();
  // Prepare the search corpus at build time. Keep the display text unchanged.
  const fold = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
  const section = id.split('/')[0];
  const category = Object.hasOwn(categories, section) ? section : 'general';
  // Native front matter tags use a controlled inline array of taxonomy keys.
  const tagLine = metadata.match(/^tags:\s*\[([^\]\r\n]*)\]\s*$/m);
  const tags = tagLine ? [...new Set(tagLine[1].split(',').map(key => key.trim().replace(/^['"]|['"]$/g, '')).filter(key => Object.hasOwn(tagLabels, key)))] : [];
  return {id, title, route, text, searchTitle: fold(title), searchText: fold(text), category, categoryLabel: categories[category], tags: tags.map(key => ({key, label: tagLabels[key]}))};
}

module.exports = function localSearchPlugin(context) {
  return {
    name: 'elp-local-search',
    getPathsToWatch() { return [path.join(context.siteDir, 'docs', '**', '*.{md,mdx}'), path.join(context.siteDir, 'i18n', 'en', 'docusaurus-plugin-content-docs', 'current', '**', '*.{md,mdx}')]; },
    async loadContent() {
      const root = path.join(context.siteDir, 'docs');
      const files = await walk(root);
      return Promise.all(files.map(async file => {
        const relative = path.relative(root, file);
        let source = await fs.readFile(file, 'utf8');
        if (context.i18n?.currentLocale === 'en') {
          try {source = await fs.readFile(path.join(context.siteDir, 'i18n', 'en', 'docusaurus-plugin-content-docs', 'current', relative), 'utf8');}
          catch (error) {if (error.code !== 'ENOENT') throw error;}
        }
        return parseDocument(source, relative.split(path.sep).join('/'));
      }));
    },
    async contentLoaded({content, actions}) {
      const index = await actions.createData('search-index.json', JSON.stringify({version: 3, documents: content}));
      const base = context.baseUrl || '/';
      // Use the source filename even for localized titles and custom slugs.
      const lessonNumbers = {};
      for (const {id, route} of content) {
        const number = path.posix.basename(id).match(/^(\d+)-/)?.[1];
        if (number) lessonNumbers[base + route.slice(1)] = number;
      }
      // Keep the reading dashboard independent of the full-text search payload.
      const lessons = content.filter(doc => lessonNumbers[base + doc.route.slice(1)])
        .map(({id, route, title, category}) => ({id, route, title, category, number: Number(lessonNumbers[base + route.slice(1)])}))
        .sort((a, b) => a.number - b.number);
      actions.setGlobalData({lessonNumbers, lessons});
      actions.addRoute({path: base + 'buscar', component: '@site/src/components/SearchPage/index.tsx', modules: {indexData: index}, exact: true});
    }
  };
};
