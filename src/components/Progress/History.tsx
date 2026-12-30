import {restored} from '../Backup/backup';
import WeeklyGoal from './WeeklyGoal';
import React, {useEffect, useState} from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {activityPrefix, duration, studyStats, readActivity, type Activity} from './activity';
import type {Lesson} from './model';
import {labels} from './labels';
import styles from './styles.module.css';

export default function History({lessons}: {lessons: Lesson[]}) {
  const {i18n: {currentLocale}} = useDocusaurusContext();
  const [history, setHistory] = useState<(Lesson & Activity)[]>([]);
  const [warning, setWarning] = useState(false);
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    function refresh() {
      const rows: (Lesson & Activity)[] = [];
      let failed = false;
      for (const lesson of lessons) {
        try {
          const data = readActivity(window.localStorage, lesson.id);
          if (data) rows.push({...lesson, ...data});
        } catch { failed = true; }
      }
      setHistory(rows.sort((a, b) => b.last - a.last));
      setWarning(failed);
      setNow(Date.now());
    }
    function sync(event: StorageEvent) {
      if (!event.key || event.key.startsWith(activityPrefix)) refresh();
    }
    refresh();
    const timer = window.setInterval(() => setNow(Date.now()), 30000);
    window.addEventListener('storage', sync);
    window.addEventListener('pageshow', refresh);
    window.addEventListener(restored, refresh);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('storage', sync);
      window.removeEventListener('pageshow', refresh);
      window.removeEventListener(restored, refresh);
    };
  }, [lessons]);

  const total = history.reduce((sum, row) => sum + row.total, 0);
  const stats = studyStats(history, now);
  const date = new Intl.DateTimeFormat(currentLocale, {dateStyle: 'medium', timeStyle: 'short'});
  return <section className={styles.group} data-testid="study-history">
    <div className={styles.times}>
      <div>{labels.today}<strong>{duration(stats.today)}</strong></div>
      <div>{labels.totalTime}<strong>{duration(total)}</strong></div>
    </div>
    <p className={styles.note}>{labels.timing}</p>
    <WeeklyGoal stats={stats} locale={currentLocale}/>
    <h2>{labels.recent}</h2>
    {warning && <p role="alert">{labels.warning}</p>}
    {!history.length && !warning && <p>{labels.none}</p>}
    <ul>{history.slice(0, 5).map(row =>
      <li key={row.id}><Link className={styles.row} to={row.route}>
        <span>{row.title}<time className={styles.visit} dateTime={new Date(row.last).toISOString()}>
          {labels.lastVisit} · {date.format(row.last)}
        </time></span>
        <small>{labels.totalTime} · {duration(row.total)}</small>
      </Link></li>
    )}</ul>
  </section>;
}
