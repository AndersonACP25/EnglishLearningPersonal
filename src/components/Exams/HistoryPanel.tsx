import React from 'react';
import {categoryLabel} from '../SearchPage/labels';
import {type History, reviewDate} from './history';
import {labels} from './labels';
import styles from './styles.module.css';

export default function HistoryPanel({history, locale, start}: {
  history: History; locale: string; start: (id: string) => void;
}) {
  const keys = Object.keys(history).filter(id => history[id].length);
  if (!keys.length) return null;
  const due = keys.filter(id => reviewDate(history[id][0]).getTime() <= Date.now());
  const rows = keys.flatMap(id => history[id].map(row => ({...row,id}))).sort((a,b) => b.at - a.at);
  return <section className={styles.history}>
    {due.length > 0 && <div data-testid="exam-due">
      <h2>{labels.due}</h2>
      {due.map(id => <button key={id} type="button" className="button button--outline button--primary"
        onClick={() => start(id)}>{categoryLabel(id,id)} →</button>)}
    </div>}
    <details data-testid="exam-history">
      <summary>{labels.history} · {rows.length}</summary>
      <ol>{rows.map(({at,points,id},index) =>
        <li key={id + '-' + index}>
          <span>{categoryLabel(id,id)}</span>
          <time dateTime={new Date(at).toISOString()}>{new Date(at).toLocaleString(locale)}</time>
          <strong>{points} / 5</strong>
        </li>)}</ol>
    </details>
  </section>;
}
