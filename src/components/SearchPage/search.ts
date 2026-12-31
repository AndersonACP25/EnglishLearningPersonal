export interface SearchDocument {
  id: string;
  title: string;
  route: string;
  text: string;
  searchTitle?: string;
  searchText?: string;
  category?: string;
  categoryLabel?: string;
  tags?: {key: string; label: string}[];
}

export function normalize(value: string): string {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
}

export function searchDocuments(documents: SearchDocument[], query: string) {
  const phrase = normalize(query);
  if (!phrase) return [];
  const terms = phrase.split(' ').filter(Boolean);
  const results: {doc: SearchDocument; score: number; excerpt: string}[] = [];
  for (const doc of documents) {
    const title = typeof doc.searchTitle === 'string' ? doc.searchTitle : normalize(doc.title);
    const body = typeof doc.searchText === 'string' ? doc.searchText : normalize(doc.text);
    let score = 0;
    if (title.indexOf(phrase) !== -1) score += 30;
    if (body.indexOf(phrase) !== -1) score += 10;
    let position = body.indexOf(phrase);
    for (const term of terms) {
      if (title.indexOf(term) !== -1) score += 8;
      const found = body.indexOf(term);
      if (found !== -1) {
        score += 2;
        if (position === -1) position = found;
      }
    }
    if (score === 0) continue;
    const start = Math.max(0, position - 55);
    const end = Math.min(doc.text.length, start + 200);
    results.push({doc, score, excerpt: (start ? '…' : '') + doc.text.slice(start, end) + (end < doc.text.length ? '…' : '')});
  }
  return results.sort((a, b) => b.score - a.score || a.doc.title.localeCompare(b.doc.title, 'es'));
}

/** Accept JSON, default exports, arrays and nested module wrappers. */
export function readSearchIndex(value: unknown): SearchDocument[] {
  for (let depth = 0; depth < 5; depth++) {
    if (typeof value === 'string') {
      try {value = JSON.parse(value);} catch {return [];}
      continue;
    }
    if (Array.isArray(value)) return value.filter((item): item is SearchDocument =>
      Boolean(item && typeof item.id === 'string' && typeof item.title === 'string' &&
        typeof item.route === 'string' && typeof item.text === 'string'));
    if (!value || typeof value !== 'object') return [];
    const object = value as Record<string, unknown>;
    value = object.documents ?? object.default;
  }
  return [];
}

/** Prepare normalized search fields once per loaded corpus, not per keystroke.
 * Keep display text and accept older indexes with precomputed fields.
 */
export function prepareDocuments(documents: SearchDocument[]): SearchDocument[] {
  return documents.map(doc => ({
    ...doc,
    searchTitle: typeof doc.searchTitle === 'string' ? doc.searchTitle : normalize(doc.title),
    searchText: typeof doc.searchText === 'string' ? doc.searchText : normalize(doc.text),
  }));
}

/** Match generated docs metadata by ID (Docusaurus removes number prefixes). */
export function resolveDocuments(documents: SearchDocument[], data: unknown): SearchDocument[] {
  const routes = new Map<string, string>();
  const visit = (value: unknown) => {
    if (!value || typeof value !== 'object') return;
    const record = value as Record<string, unknown>;
    if (typeof record.id === 'string' && typeof record.path === 'string') routes.set(record.id, record.path);
    for (const child of Object.values(record)) visit(child);
  };
  visit(data);
  const canonical = (id: string) => id.split('/').map(segment => segment.replace(/^\d+[-_]/, '')).join('/');
  return documents.map(doc => ({...doc, route: routes.get(doc.id) ?? routes.get(canonical(doc.id)) ?? doc.route}));
}

export function filterDocuments(documents: SearchDocument[], category: string, tag: string): SearchDocument[] {
  return documents.filter(doc => (!category || doc.category === category) &&
    (!tag || doc.tags?.some(item => item.key === tag)));
}
