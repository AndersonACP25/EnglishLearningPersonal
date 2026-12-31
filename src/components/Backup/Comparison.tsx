import React from 'react';
import {duration} from '../Progress/activity';
import type {Change} from './backup';
import {labels} from './labels';
import {sync} from './syncLabels';
import styles from './styles.module.css';

function describe(kind: Change['item']['kind'], raw: string | null) {
  try {
    const value = JSON.parse(raw ?? 'null');
    if (kind === 'exam' && Number.isInteger(value)) return value + ' / 5';
    if (kind === 'goal' && typeof value === 'number') return value + ' min';
    if (kind === 'activity' && Number.isFinite(value.total)) {
      return duration(value.total) + ' · ' + new Date(value.last).toLocaleString();
    }
    const date = new Date(value.updated).toLocaleString();
    if (kind === 'notes' && typeof value.text === 'string') return date + '\n' + value.text;
    if (kind === 'progress' && (value.status === 'done' || value.status === 'active')) {
      return date + ' · ' + (value.status === 'done' ? sync.done : sync.active);
    }
  } catch { return sync.unreadable; }
  return sync.unreadable;
}

type Props = {change: Change; replace: boolean; onChange: (useFile: boolean) => void};

export function Comparison({change, replace, onChange}: Props) {
  const {item, before, after} = change;
  return <div className={styles.compare}>
    {[false, true].map(file => <label key={String(file)}>
      <input type="radio" name={item.key} checked={file === replace}
        aria-label={[labels[item.kind], item.title, file ? sync.file : sync.local].join(' ')}
        onChange={() => onChange(file)}/>
      {' '}{file ? sync.file : sync.local}
      <span>{describe(item.kind, file ? after : before)}</span>
    </label>)}
  </div>;
}
