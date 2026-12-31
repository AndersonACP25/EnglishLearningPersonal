export function downloadText(content: string, format: 'txt' | 'md', name: string) {
  const type = format === 'txt' ? 'text/plain' : 'text/markdown';
  const url = URL.createObjectURL(new Blob([content], {type: type + ';charset=utf-8'}));
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = name + '.' + format;
  document.body.appendChild(anchor);
  try { anchor.click(); }
  finally {
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 30000);
  }
}
