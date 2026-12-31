export type ExportNote = {title: string; text: string; updated: number};

export function formatNotes(rows: ExportNote[], heading: string, format: 'txt' | 'md') {
  const markdown = format === 'md';
  const sections = rows.map(row => {
    const date = new Date(row.updated).toISOString();
    if (!markdown) return [row.title, date, '', row.text].join('\n');
    // Keep personal text literal, even if it contains HTML or Markdown fences.
    const runs: string[] = row.text.match(/`+/g) ?? [];
    const length = runs.reduce<number>((max, run) => Math.max(max, run.length + 1), 3);
    const fence = '`'.repeat(length);
    const title = row.title.replace(/[\r\n]+/g, ' ').replace(/([\\`*_{}[\]()<>#!|])/g, '\\$1');
    return ['## ' + title, '', date, '', fence, row.text, fence].join('\n');
  });
  return [(markdown ? '# ' : '') + heading, ...sections].join('\n\n') + '\n';
}
