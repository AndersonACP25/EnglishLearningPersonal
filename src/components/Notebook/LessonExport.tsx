import useBaseUrl from '@docusaurus/useBaseUrl';
import {collectLessons} from './collection';
import React, {useEffect, useRef, useState} from 'react';
import {translate} from '@docusaurus/Translate';
import {usePluginData} from '@docusaurus/useGlobalData';
import type {Lesson} from '../Progress/model';
import {useStudy} from '../StudyMode/context';
import {labels} from './exportLabels';
import {downloadText} from './download';
import {lessonCopy, lessonText} from './lesson';
import styles from './lesson.module.css';

type Props = {route: string; source: React.RefObject<HTMLDivElement | null>};

export default function LessonExport({route, source}: Props) {
  const {lessons} = usePluginData('elp-local-search') as {lessons: Lesson[]};
  const {settings, ready} = useStudy();
  const [answers, setAnswers] = useState(false);
  const [error, setError] = useState(false);
  const base = useBaseUrl('/');
  const [scope, setScope] = useState('single');
  const [done, setDone] = useState<number | null>(null);
  const active = useRef<AbortController | null>(null);
  useEffect(() => () => active.current?.abort(), []);
  const current = lessons.find(lesson => lesson.route === route);
  if (!ready || !current) return null;
  const category = lessons.filter(lesson => lesson.category === current.category);
  const selected = scope === 'category' ? category : lessons;
  const name = scope === 'single' ? route.split('/').filter(Boolean).pop()
    : scope === 'category' ? current.category : 'manual';
  const busy = done !== null;

  async function run(format: 'txt' | 'md' | 'pdf') {
    if (!source.current || active.current) return;
    const controller = new AbortController();
    active.current = controller;
    setError(false);
    try {
      if (scope !== 'single') setDone(0);
      const copy = scope === 'single' ? lessonCopy(source.current, answers)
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

  return <details className={styles.panel} data-testid="lesson-export">
    <summary>{translate({id: 'lessonExport.title', message: 'Exportar lección'})}</summary>
    {settings.enabled
      ? <p>{translate({id: 'lessonExport.study', message: 'Desactiva el modo estudio para exportar la lección completa.'})}</p>
      : <>
        <p>{translate({id: 'lessonExport.help', message: 'Tus notas quedan fuera. Para PDF, elige «Guardar como PDF» al imprimir.'})}</p>
        <label>{translate({id: 'collection.scope', message: 'Contenido'})}
          <select disabled={busy} value={scope} onChange={event => {setScope(event.target.value); setError(false);}}>
            <option value="single">{translate({id: 'collection.single', message: 'Esta lección'})}</option>
            <option value="category">{translate({id: 'collection.category', message: 'Categoría actual'})} ({category.length})</option>
            <option value="manual">{translate({id: 'collection.manual', message: 'Manual completo'})} ({lessons.length})</option>
          </select>
        </label>
        <label><input disabled={busy} type="checkbox" checked={answers} onChange={event => setAnswers(event.target.checked)}/> {translate({id: 'lessonExport.answers', message: 'Incluir respuestas'})}</label>
        <div>
          <button disabled={busy} type="button" className="button button--primary" onClick={() => run('txt')}>{labels.txt}</button>
          <button disabled={busy} type="button" className="button button--outline button--primary" onClick={() => run('md')}>{labels.md}</button>
          <button disabled={busy} type="button" className="button button--secondary" onClick={() => run('pdf')}>{labels.pdf}</button>
        </div>
        {done !== null && <div>
          <label role="status">{done} / {selected.length} <progress value={done} max={selected.length}/></label>
          <button type="button" className="button button--secondary" onClick={() => active.current?.abort()}>
            {translate({id: 'collection.cancel', message: 'Cancelar'})}
          </button>
        </div>}
        {error && <p role="alert">{labels.error}</p>}
      </>}
  </details>;
}
