export interface SearchDocument {
  id: string;
  title: string;
  route: string;
  text: string;
}

export function normalize(value: string): string {
  return value.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase().trim();
}

export function searchDocuments(documents: SearchDocument[], query: string) {
  const phrase = normalize(query);
  if (phrase.length < 2) return [];
  const tokens = [...new Set(phrase.split(/\s+/))];
  return documents.flatMap(doc => {
    const title = normalize(doc.title);
    const body = normalize(doc.text);
    if (!tokens.every(token => title.includes(token) || body.includes(token))) return [];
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
