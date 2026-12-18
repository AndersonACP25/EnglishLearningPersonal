const fs = require('node:fs/promises');
const path = require('node:path');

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
  const defaultRoute = '/' + (basename === 'index' ? (dirname === '.' ? '' : dirname) : id);
  const route = slug ? (slug.startsWith('/') ? slug : '/' + [path.posix.dirname(id) === '.' ? '' : path.posix.dirname(id), slug].filter(Boolean).join('/')) : defaultRoute;
  const text = body.replace(/<[^>]+>/g, ' ').replace(/!?(\[([^\]]+)\])\([^)]+\)/g, '$2').replace(/^\s*:::\w*\s*/gm, '').replace(/\|/g, ' · ').replace(/^[\s#*-]+$/gm, '').replace(/\s+/g, ' ').trim();
  return {id, title, route, text};
}

module.exports = function localSearchPlugin(context) {
  return {
    name: 'elp-local-search',
    async loadContent() {
      const root = path.join(context.siteDir, 'docs');
      const files = await walk(root);
      return Promise.all(files.map(async file => parseDocument(await fs.readFile(file, 'utf8'), path.relative(root, file).split(path.sep).join('/'))));
    },
    async postBuild({outDir, content}) {
      await fs.writeFile(path.join(outDir, 'elp-search-index.json'), JSON.stringify(content));
    },
    async contentLoaded({content, actions}) {
      const index = await actions.createData('search-index.json', JSON.stringify({documents: content}));
      actions.addRoute({path: '/buscar', component: '@site/src/components/SearchPage/index.tsx', modules: {indexData: index}, exact: true});
    }
  };
};
