import {useStudyTime} from './useStudyTime';
import React from 'react';
import Link from '@docusaurus/Link';
import {lessonFavorite} from '../Favorites/store';
import {useProgress} from './useProgress';
import {labels} from './labels';
import type {Status} from './model';
import styles from './styles.module.css';

export default function LessonProgress({permalink}: {permalink: string}) {
  const {lessons, entries, ready, warning, change} = useProgress();
  const route = lessonFavorite('', permalink).route;
  const lesson = lessons.find(item => item.route === route);
  const activityWarning = useStudyTime(lesson?.id);
  if (!lesson) return null;
  const status = entries[lesson.id]?.status ?? 'pending';
  return <div className={styles.control}>
    <Link to="/progreso">{labels.title}</Link>
    <select aria-label={labels.status} data-testid="lesson-status" disabled={!ready}
      value={status} onChange={event => change(lesson.id, event.target.value as Status)}>
      {(['pending', 'active', 'done'] as const).map(key =>
        <option key={key} value={key}>{labels[key]}</option>)}
    </select>
    {(warning || activityWarning) && <small role="alert">{labels.warning}</small>}
  </div>;
}
