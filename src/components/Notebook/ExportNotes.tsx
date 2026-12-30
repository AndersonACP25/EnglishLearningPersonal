import React, {useState} from 'react';
import {formatNotes, type ExportNote} from './format';
import {labels} from './exportLabels';
import styles from './export.module.css';

export default function ExportNotes({notes, title}: {notes: ExportNote[]; title: string}) {
  const [error, setError] = useState(false);
  function download(format: 'txt' | 'md') {
    setError(false);
    try {
      const content = formatNotes(notes, title, format);
      const type = format === 'txt' ? 'text/plain' : 'text/markdown';
      const url = URL.createObjectURL(new Blob([content], {type: type + ';charset=utf-8'}));
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = 'ELP-' + new Date().toISOString().slice(0, 10) + '.' + format;
      document.body.appendChild(anchor);
      try { anchor.click(); }
      finally {
        anchor.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 30000);
      }
    } catch { setError(true); }
  }
  return <section className={styles.exporter} data-testid="note-export">
    <h2>{labels.title} · {notes.length}</h2>
    <p>{labels.help}</p>
    <div>
      <button type="button" className="button button--primary" onClick={() => download('txt')}>{labels.txt}</button>
      <button type="button" className="button button--outline button--primary" onClick={() => download('md')}>{labels.md}</button>
      <button type="button" className="button button--secondary" onClick={() => window.print()}>{labels.pdf}</button>
    </div>
    {error && <p role="alert">{labels.error}</p>}
  </section>;
}
