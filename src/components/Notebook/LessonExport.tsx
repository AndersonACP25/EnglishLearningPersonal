import React, {useState} from 'react';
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
  if (!ready || !lessons.some(lesson => lesson.route === route)) return null;

  function run(format: 'txt' | 'md' | 'pdf') {
    if (!source.current) return;
    setError(false);
    try {
      const copy = lessonCopy(source.current, answers);
      if (format !== 'pdf') {
        downloadText(lessonText(copy, format), format, 'ELP-' + route.split('/').filter(Boolean).pop());
        return;
      }
      copy.className = styles.print;
      copy.dataset.lessonPrint = '';
      document.body.appendChild(copy);
      document.body.classList.add(styles.printing);
      try { window.print(); }
      finally {
        document.body.classList.remove(styles.printing);
        copy.remove();
      }
    } catch { setError(true); }
  }

  return <details className={styles.panel} data-testid="lesson-export">
    <summary>{translate({id: 'lessonExport.title', message: 'Exportar lección'})}</summary>
    {settings.enabled
      ? <p>{translate({id: 'lessonExport.study', message: 'Desactiva el modo estudio para exportar la lección completa.'})}</p>
      : <>
        <p>{translate({id: 'lessonExport.help', message: 'Tus notas quedan fuera. Para PDF, elige «Guardar como PDF» al imprimir.'})}</p>
        <label><input type="checkbox" checked={answers} onChange={event => setAnswers(event.target.checked)}/> {translate({id: 'lessonExport.answers', message: 'Incluir respuestas'})}</label>
        <div>
          <button type="button" className="button button--primary" onClick={() => run('txt')}>{labels.txt}</button>
          <button type="button" className="button button--outline button--primary" onClick={() => run('md')}>{labels.md}</button>
          <button type="button" className="button button--secondary" onClick={() => run('pdf')}>{labels.pdf}</button>
        </div>
        {error && <p role="alert">{labels.error}</p>}
      </>}
  </details>;
}
