import {restored} from '../Backup/backup';
import React, {useEffect, useState} from 'react';
import {translate} from '@docusaurus/Translate';
import {duration, goalKey, goals, weeklyGoal, type studyStats} from './activity';
import {labels} from './labels';
import styles from './styles.module.css';

function days(count: number) {
  return count === 1
    ? translate({id: 'progress.days.one', message: '1 día'})
    : translate({id: 'progress.days.other', message: '{count} días'}, {count});
}

export default function WeeklyGoal({stats, locale}: {stats: ReturnType<typeof studyStats>; locale: string}) {
  const [goal, setGoal] = useState(60);
  const [warning, setWarning] = useState(false);
  useEffect(() => {
    function refresh() {
      try {
        setGoal(weeklyGoal(window.localStorage.getItem(goalKey)));
        setWarning(false);
      } catch { setWarning(true); }
    }
    function sync(event: StorageEvent) {
      if (!event.key || event.key === goalKey) refresh();
    }
    refresh();
    window.addEventListener('storage', sync);
    window.addEventListener('pageshow', refresh);
    window.addEventListener(restored, refresh);
    return () => {
      window.removeEventListener('storage', sync);
      window.removeEventListener('pageshow', refresh);
      window.removeEventListener(restored, refresh);
    };
  }, []);
  function change(minutes: number) {
    try {
      window.localStorage.setItem(goalKey, String(minutes));
      setGoal(minutes);
      setWarning(false);
    } catch { setWarning(true); }
  }

  const weekday = new Intl.DateTimeFormat(locale, {weekday: 'short'});
  const target = goal * 60000;
  return <section className={styles.weekly} data-testid="weekly-goal">
    <div className={styles.row}>
      <h2>{labels.weekly}</h2>
      <select aria-label={labels.weekly} value={goal} onChange={e => change(Number(e.target.value))}>
        {goals.map(value => <option key={value} value={value}>{value} min</option>)}
      </select>
    </div>
    {warning && <p role="alert">{labels.warning}</p>}
    <div className={styles.row} role="status">
      <strong>{Math.floor(stats.elapsed / 60000)} / {goal} min</strong>
      {stats.elapsed >= target && <b>{labels.reached}</b>}
    </div>
    <progress aria-label={labels.weekly} value={Math.min(stats.elapsed, target)} max={target}/>
    <ol className={styles.week}>
      {stats.week.map((ms, i) => {
        const name = weekday.format(new Date(2024, 0, 1 + i));
        const detail = name + ' · ' + duration(ms);
        return <li key={i} title={detail} aria-label={detail} data-studied={ms >= 60000}>
          {name}<span aria-hidden="true">{ms >= 60000 ? '✓' : '–'}</span>
        </li>;
      })}
    </ol>
    <div className={styles.times}>
      <div>{labels.streak}<strong data-testid="current-streak">{days(stats.streak)}</strong></div>
      <div>{labels.best}<strong>{days(stats.best)}</strong></div>
    </div>
    <p className={styles.note}>{labels.weekHelp}</p>
  </section>;
}
