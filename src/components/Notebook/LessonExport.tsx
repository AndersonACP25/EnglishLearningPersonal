import React, {useState} from 'react';
import {translate} from '@docusaurus/Translate';
import {usePluginData} from '@docusaurus/useGlobalData';
import Link from '@docusaurus/Link';
import type {Lesson} from '../Progress/model';
import {useStudy} from '../StudyMode/context';
import {ExportActions} from './ExportActions';
import styles from './lesson.module.css';

type Props = {route: string; source: React.RefObject<HTMLDivElement | null>};

export default function LessonExport({route, source}: Props) {
  const {lessons} = usePluginData('elp-local-search') as {lessons: Lesson[]};
  const {settings, ready} = useStudy();
  const [scope, setScope] = useState('single');
  const current = lessons.find(lesson => lesson.route === route);
  if (!ready || !current) return null;
  const category = lessons.filter(lesson => lesson.category === current.category);
  const selected = scope === 'single' ? [current] : scope === 'category' ? category : lessons;
  const name = scope === 'single' ? (route.split('/').filter(Boolean).pop() || 'lesson')
    : scope === 'category' ? current.category : 'manual';
  return <details className={styles.panel} data-testid="lesson-export">
    <summary>{translate({id: 'lessonExport.title', message: 'Exportar lección'})}</summary>
    <Link to="/exportar">{translate({id:'reader.custom',message:'Elegir varias lecciones o categorías'})}</Link>
    {settings.enabled
      ? <p>{translate({id: 'lessonExport.study', message: 'Desactiva el modo estudio para exportar la lección completa.'})}</p>
      : <ExportActions key={scope} selected={selected} source={scope === 'single' ? source : undefined} name={name}>
        <label>{translate({id: 'collection.scope', message: 'Contenido'})}
          <select value={scope} onChange={event => {setScope(event.target.value); }}>
            <option value="single">{translate({id: 'collection.single', message: 'Esta lección'})}</option>
            <option value="category">{translate({id: 'collection.category', message: 'Categoría actual'})} ({category.length})</option>
            <option value="manual">{translate({id: 'collection.manual', message: 'Manual completo'})} ({lessons.length})</option>
          </select>
        </label>
        </ExportActions>}
  </details>;
}
