// Work on a detached copy so opening answers never changes the reader's view.
export function lessonCopy(source: HTMLElement, answers: boolean) {
  const copy = source.cloneNode(true) as HTMLElement;
  const tabs = Array.from(copy.querySelectorAll('[role="tab"]'));
  copy.querySelectorAll('[role="tabpanel"]').forEach((panel, i) => {
    const heading = document.createElement('h3');
    heading.textContent = tabs[i]?.textContent || '';
    panel.prepend(heading);
    panel.removeAttribute('hidden');
  });
  copy.querySelectorAll('button, .hash-link, .elp-lesson-tags, script, style, svg, nav, form, input, textarea, select, [role="tablist"]').forEach(node => node.remove());
  copy.querySelectorAll('details').forEach(section => {
    if (!answers) return section.remove();
    const block = document.createElement('div');
    const title = document.createElement('h3');
    title.textContent = section.querySelector('summary')?.textContent || '';
    section.querySelector('summary')?.replaceWith(title);
    section.querySelectorAll('[style], [hidden]').forEach(el => {
      el.removeAttribute('style');
      el.removeAttribute('hidden');
    });
    block.append(...Array.from(section.childNodes));
    section.replaceWith(block);
  });
  copy.querySelectorAll('pre').forEach(pre => {
    const lines = Array.from(pre.querySelectorAll('.token-line'));
    if (lines.length) pre.textContent = lines.map(line => line.textContent).join('\n');
  });
  copy.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
  return copy;
}

export function formatTable(rows: string[][], markdown: boolean) {
  if (!markdown) return rows.map(row => row.join('\t')).join('\n');
  const lines = rows.map(row => '| ' + row.map(cell => cell.replace(/\|/g, '\\|')).join(' | ') + ' |');
  if (rows.length) lines.splice(1, 0, '| ' + rows[0].map(() => '---').join(' | ') + ' |');
  return lines.join('\n');
}

export function lessonText(root: HTMLElement, format: 'md' | 'txt') {
  const md = format === 'md';
  function render(node: Node): string {
    if (node.nodeType === 3) return (node.textContent || '').replace(/\s+/g, ' ');
    if (node.nodeType !== 1) return '';
    const el = node as HTMLElement;
    const tag = el.tagName;
    if (tag === 'BR') return md ? '  \n' : '\n';
    if (tag === 'PRE') return '\n\n' + (md ? '~~~\n' + el.textContent + '\n~~~' : el.textContent) + '\n\n';
    if (tag === 'TABLE') {
      const rows = Array.from((el as HTMLTableElement).rows, row =>
        Array.from(row.cells, cell => render(cell).trim().replace(/\n+/g, md ? '<br>' : ' / ')));
      return '\n\n' + formatTable(rows, md) + '\n\n';
    }
    if (tag === 'OL' || tag === 'UL') {
      const start = Number(el.getAttribute('start') || 1);
      return '\n\n' + Array.from(el.children, (li, i) =>
        (tag === 'OL' ? (start + i) + '. ' : '- ') + render(li).trim().replace(/\n/g, '\n    ')).join('\n') + '\n\n';
    }
    const body = Array.from(el.childNodes, render).join('');
    const value = body.trim();
    if (!value) return '';
    if (/^H[1-6]$/.test(tag)) return '\n\n' + (md ? '#'.repeat(Number(tag[1])) + ' ' : '') + value + '\n\n';
    if (/^(P|DIV|BLOCKQUOTE|SECTION|HEADER)$/.test(tag)) return '\n\n' + value + '\n\n';
    if (tag === 'A' && el.hasAttribute('href')) {
      const url = (el as HTMLAnchorElement).href;
      return md ? '[' + value + '](<' + url + '>)' : value + ' (' + url + ')';
    }
    if (md && tag === 'STRONG') return '**' + value + '**';
    if (md && tag === 'EM') return '*' + value + '*';
    if (md && tag === 'CODE') return '\x60' + value + '\x60';
    return body;
  }
  return render(root).trim().replace(/\n(?:[ \t]*\n)+/g, '\n\n') + '\n';
}
