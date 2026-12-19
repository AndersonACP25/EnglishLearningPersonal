export interface SearchDocument {
  id: string;
  title: string;
  route: string;
  text: string;
}

export function normalize(value: string): string {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

export function searchDocuments(documents: SearchDocument[], query: string) {
  const phrase = normalize(query);
  if (phrase.length < 1) return [];
  const tokens = [...new Set(phrase.split(/\s+/))];
  return documents.flatMap(doc => {
    const title = normalize(doc.title);
    const body = normalize(doc.text);
    if (!tokens.some(token => title.includes(token) || body.includes(token))) return [];
    let score = title.includes(phrase) ? 30 : 0;
    if (body.includes(phrase)) score += 10;
    for (const token of tokens) {
      if (title.includes(token)) score += 8;
      if (body.includes(token)) score += 2;
    }
    const position = body.indexOf(phrase) >= 0 ? body.indexOf(phrase) : Math.max(0, body.indexOf(tokens[0]));
    const start = Math.max(0, position - 55);
    const end = Math.min(doc.text.length, position + 145);
    const excerpt = (start ? '…' : '') + doc.text.slice(start, end) + (end < doc.text.length ? '…' : '');
    return [{doc, score, excerpt}];
  }).sort((a, b) => b.score - a.score || a.doc.title.localeCompare(b.doc.title, 'es'));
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
