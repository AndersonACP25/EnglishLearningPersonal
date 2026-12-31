import {categoryLabel} from '../SearchPage/labels';
import {Comparison} from './Comparison';
import {sync} from './syncLabels';
import React, {useEffect, useState} from 'react';
import type {Lesson} from '../Progress/model';
import {applyBackup, exportBackup, maxBytes, previewBackup, restored, selectedChanges} from './backup';
import {labels} from './labels';
import styles from './styles.module.css';

export default function Backup({lessons}: {lessons: Lesson[]}) {
  const [review, setReview] = useState<ReturnType<typeof previewBackup> | null>(null);
  const [replacements, setReplacements] = useState(new Set<string>());
  const [canShare, setCanShare] = useState(false);
  useEffect(() => {
    try {
      const probe = new File(['{}'], 'ELP.json', {type: 'application/json'});
      setCanShare(typeof navigator.share === 'function' && !!navigator.canShare?.({files: [probe]}));
    } catch { setCanShare(false); }
  }, []);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const changes = review?.changes ?? [];
  const selected = selectedChanges(changes, replacements);
  const conflicts = changes.filter(c => c.before !== null);

  async function transfer(share: boolean) {
    setMessage('');
    try {
      const source = exportBackup(window.localStorage, lessons);
      if (!JSON.parse(source).records.length) { setMessage(labels.empty); return; }
      const name = 'ELP-' + new Date().toISOString().replace(/[:.]/g, '-') + '.json';
      const file = new File([source], name, {type:'application/json'});
      if (file.size > maxBytes) throw new Error('size');
      if (share) {
        try { await navigator.share({files: [file]}); }
        catch (error) {
          if (!(error instanceof DOMException && error.name === 'AbortError')) setMessage(sync.unavailable);
        }
        return;
      }
      const link = document.createElement('a');
      const url = URL.createObjectURL(file);
      link.href = url;
      link.download = name;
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
    setReplacements(new Set<string>());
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
    <summary>{sync.title}</summary>
    <p>{sync.steps}</p>
    <p>{labels.intro}</p>
    <button type="button" className="button button--primary" onClick={() => transfer(false)}>{labels.download}</button>
    {canShare && <button type="button" className="button button--secondary" onClick={() => transfer(true)}>{sync.share}</button>}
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
      <p>{labels.add} · {changes.length - conflicts.length} / {labels.replace} · {replacements.size} /
        {' '}{labels.keep} · {conflicts.length - replacements.size} / {labels.same} · {review.identical}</p>
      {conflicts.length > 0 && <>
        <p>{labels.help}</p>
        <label><input type="checkbox" checked={replacements.size === conflicts.length}
          onChange={e => setReplacements(new Set(e.target.checked ? conflicts.map(c => c.item.key) : []))}/> {labels.overwrite}</label>
      </>}
      <ul>{changes.map(change => {
        const {item, before} = change;
        const replace = replacements.has(item.key);
        return <li key={item.key}>
          <strong>{before === null ? labels.add : replace ? labels.replace : labels.keep}</strong>
          {' · '}{labels[item.kind]} {item.kind === 'exam' ? categoryLabel(item.title,item.title) : item.title}
          {before !== null && <Comparison change={change} replace={replace} onChange={useFile => {
            const next = new Set(replacements);
            if (useFile) next.add(item.key);
            else next.delete(item.key);
            setReplacements(next);
          }}/>}
        </li>;
      })}</ul>
      <button type="button" className="button button--primary" disabled={!selected.length} onClick={apply}>{labels.apply}</button>
      <button type="button" className="button button--secondary" onClick={() => setReview(null)}>{labels.cancel}</button>
    </div>}
    <div role="status">{message}</div>
  </details>;
}
