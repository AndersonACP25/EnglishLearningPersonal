import useBaseUrl from '@docusaurus/useBaseUrl';
import {collectLessons} from './collection';
import React, {useEffect, useRef, useState} from 'react';
import {translate} from '@docusaurus/Translate';
import type {Lesson} from '../Progress/model';
import {labels} from './exportLabels';
import {downloadText} from './download';
import {lessonCopy, lessonText} from './lesson';
import styles from './lesson.module.css';

type Props = {
  selected: Lesson[];
  source?: React.RefObject<HTMLDivElement | null>;
  name: string;
  children?: React.ReactNode;
};

export function ExportActions({selected, source, name, children}: Props) {
  const [answers, setAnswers] = useState(false);
  const [error, setError] = useState(false);
  const base = useBaseUrl('/');
  const [done, setDone] = useState<number | null>(null);
  const active = useRef<AbortController | null>(null);
  useEffect(() => () => active.current?.abort(), []);
  const busy = done !== null;

  async function run(format: 'txt' | 'md' | 'pdf') {
    if (active.current || (source ? !source.current : !selected.length)) return;
    const controller = new AbortController();
    active.current = controller;
    setError(false);
    try {
      if (!source) setDone(0);
      const copy = source?.current ? lessonCopy(source.current, answers)
        : await collectLessons({lessons: selected, base, format, answers, signal: controller.signal, progress: setDone});
      if (controller.signal.aborted) return;
      if (format !== 'pdf') {
        downloadText(typeof copy === 'string' ? copy : lessonText(copy, format), format, 'ELP-' + name);
        return;
      }
      if (typeof copy === 'string') throw new Error('Missing print content');
      copy.className = styles.print;
      copy.dataset.lessonPrint = '';
      document.body.appendChild(copy);
      document.body.classList.add(styles.printing);
      try { window.print(); }
      finally {
        document.body.classList.remove(styles.printing);
        copy.remove();
      }
    } catch {
      if (!controller.signal.aborted) setError(true);
    } finally {
      active.current = null;
      setDone(null);
    }
  }

  return <>
    <fieldset disabled={busy} className={styles.actions}>
        <p>{translate({id: 'lessonExport.help', message: 'Tus notas quedan fuera. Para PDF, elige «Guardar como PDF» al imprimir.'})}</p>
        {children}
        <label><input disabled={busy} type="checkbox" checked={answers} onChange={event => setAnswers(event.target.checked)}/> {translate({id: 'lessonExport.answers', message: 'Incluir respuestas'})}</label>
        <div className={styles.buttons}>
          <button disabled={busy || !selected.length} type="button" className="button button--primary" onClick={() => run('txt')}>{labels.txt}</button>
          <button disabled={busy || !selected.length} type="button" className="button button--outline button--primary" onClick={() => run('md')}>{labels.md}</button>
          <button disabled={busy || !selected.length} type="button" className="button button--secondary" onClick={() => run('pdf')}>{labels.pdf}</button>
        </div>
    </fieldset>
        {done !== null && <div className={styles.buttons}>
          <label role="status">{done} / {selected.length} <progress value={done} max={selected.length}/></label>
          <button type="button" className="button button--secondary" onClick={() => active.current?.abort()}>
            {translate({id: 'collection.cancel', message: 'Cancelar'})}
          </button>
        </div>}
        {error && <p role="alert">{labels.error}</p>}
  </>;
}
