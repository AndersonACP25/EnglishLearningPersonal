import React, {useState} from 'react';
import type {Lesson} from '../Progress/model';
import {applyBackup, exportBackup, maxBytes, previewBackup, restored} from './backup';
import {labels} from './labels';
import styles from './styles.module.css';

export default function Backup({lessons}: {lessons: Lesson[]}) {
  const [review, setReview] = useState<ReturnType<typeof previewBackup> | null>(null);
  const [replace, setReplace] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const changes = review?.changes ?? [];
  const selected = changes.filter(c => replace || c.before === null);
  const conflicts = changes.filter(c => c.before !== null).length;

  function download() {
    setMessage('');
    try {
      const source = exportBackup(window.localStorage, lessons);
      if (!JSON.parse(source).records.length) { setMessage(labels.empty); return; }
      const file = new Blob([source], {type:'application/json'});
      if (file.size > maxBytes) throw new Error('size');
      const link = document.createElement('a');
      const url = URL.createObjectURL(file);
      link.href = url;
      link.download = 'ELP-' + new Date().toISOString().replace(/[:.]/g, '-') + '.json';
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 30000);
    } catch { setMessage(labels.exportError); }
  }

  async function choose(file: File) {
    setBusy(true);
    setReview(null);
    setMessage('');
    setReplace(false);
    try {
      if (file.size > maxBytes) throw new Error('size');
      setReview(previewBackup(await file.text(), window.localStorage, lessons));
    } catch { setMessage(labels.invalid); }
    finally { setBusy(false); }
  }

  function apply() {
    try {
      const result = applyBackup(window.localStorage, selected);
      setMessage(labels[result]);
      if (result === 'saved' || result === 'partial') window.dispatchEvent(new Event(restored));
    } catch { setMessage(labels.failed); }
    setReview(null);
  }

  return <details className={styles.panel} data-testid="backup">
    <summary>{labels.title}</summary>
    <p>{labels.intro}</p>
    <button type="button" className="button button--primary" onClick={download}>{labels.download}</button>
    <label>{labels.upload}
      <input type="file" accept=".json,application/json" disabled={busy} onChange={event => {
        const file = event.target.files?.[0];
        event.target.value = '';
        if (file) void choose(file);
      }}/>
    </label>
    {review && <div className={styles.review}>
      <h3>{labels.review}</h3>
      <time>{new Date(review.created).toLocaleString()}</time>
      <p>{labels.add} · {changes.length - conflicts} / {replace ? labels.replace : labels.keep} · {conflicts} / {labels.same} · {review.identical}</p>
      {conflicts > 0 && <>
        <p>{labels.help}</p>
        <label><input type="checkbox" checked={replace} onChange={e => setReplace(e.target.checked)}/> {labels.overwrite}</label>
      </>}
      <ul>{changes.map(({item, before}) => <li key={item.key}>
        <strong>{before === null ? labels.add : replace ? labels.replace : labels.keep}</strong>
        {' · '}{labels[item.kind]} {item.title}
      </li>)}</ul>
      <button type="button" className="button button--primary" disabled={!selected.length} onClick={apply}>{labels.apply}</button>
      <button type="button" className="button button--secondary" onClick={() => setReview(null)}>{labels.cancel}</button>
    </div>}
    <div role="status">{message}</div>
  </details>;
}
