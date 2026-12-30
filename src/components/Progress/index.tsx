import Backup from '../Backup';
import History from './History';
import React, {useState} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import {categoryLabel} from '../SearchPage/labels';
import {useProgress} from './useProgress';
import {summarize, type Status} from './model';
import {labels} from './labels';
import styles from './styles.module.css';

export default function ProgressPage() {
  const {lessons, entries, warning, ready} = useProgress();
  const [filter, setFilter] = useState<Status | 'all'>('all');
  const summary = summarize(lessons, entries);
  const next = summary.resume ?? lessons.find(item => !entries[item.id]);
  const categories = Array.from(new Set(lessons.map(item => item.category)));
  const counts = {...summary, all: summary.total};
  const visible = lessons.filter(item => filter === 'all' || (entries[item.id]?.status ?? 'pending') === filter);
  return <Layout title={labels.title}>
    <main className={styles.page}>
      <h1>{labels.title}</h1>
      <p>{labels.help}</p>
      {warning && <p role="alert">{labels.warning}</p>}
      {!ready ? <p role="status">{labels.loading}</p> : <>
        <section className={styles.summary} aria-label={labels.overview}>
          <div className={styles.row}>
            <strong data-testid="progress-count">{summary.done} / {summary.total}</strong>
            <b>{summary.percent}%</b>
          </div>
          <progress aria-label={labels.overview} value={summary.done} max={summary.total || 1}/>
          {next ? <Link className={styles.resume} to={next.route}>
            {summary.resume ? labels.resume : summary.done ? labels.next : labels.start} · {next.title} →
          </Link> : <strong>{labels.complete}</strong>}
        </section>
        <p className={styles.note}>{labels.info}</p>
        <Backup lessons={lessons}/>
        <History lessons={lessons}/>
        <div role="group" aria-label={labels.filter} className={styles.filters}>
          {(['all','pending','active','done'] as const).map(key =>
            <button key={key} type="button" aria-pressed={filter === key}
              onClick={() => setFilter(key)}>{labels[key]} · {counts[key]}</button>)}
        </div>
        {!visible.length && <p role="status">{labels.empty}</p>}
        {categories.map(key => {
          const subset = visible.filter(item => item.category === key);
          if (!subset.length) return null;
          const group = summarize(lessons.filter(item => item.category === key), entries);
          const title = categoryLabel(key, key);
          return <section key={key} className={styles.group}>
            <div className={styles.row}><h2>{title}</h2><strong>{group.done} / {group.total}</strong></div>
            <progress aria-label={title} value={group.done} max={group.total}/>
            <ul>{subset.map(item => {
              const state = entries[item.id]?.status ?? 'pending';
              return <li key={item.id}><Link className={styles.row} to={item.route}>
                <span>{item.title}</span><small data-state={state}>{labels[state]}</small>
              </Link></li>;
            })}</ul>
          </section>;
        })}
      </>}
    </main>
  </Layout>;
}
