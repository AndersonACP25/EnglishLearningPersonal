import ExportNotes from './ExportNotes';
import Backup from '../Backup';
import {restored} from '../Backup/backup';
import React, {useEffect, useState} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {usePluginData} from '@docusaurus/useGlobalData';
import type {Lesson} from '../Progress/model';
import {normalize} from '../SearchPage/search';
import {prefix, readNote, type Note} from './store';
import {labels} from './labels';
import styles from './styles.module.css';

export default function Notebook() {
  const {lessons} = usePluginData('elp-local-search') as {lessons: Lesson[]};
  const {i18n: {currentLocale}} = useDocusaurusContext();
  const [notes, setNotes] = useState<(Lesson & Note)[] | null>(null);
  const [warning, setWarning] = useState(false);
  const [query, setQuery] = useState('');
  useEffect(() => {
    function refresh() {
      const rows: (Lesson & Note)[] = [];
      let failed = false;
      for (const lesson of lessons) {
        try {
          const note = readNote(window.localStorage, lesson.id);
          if (note) rows.push({...lesson, text: note.text, updated: note.updated});
        } catch { failed = true; }
      }
      setNotes(rows.sort((a, b) => b.updated - a.updated));
      setWarning(failed);
    }
    function sync(e: StorageEvent) {
      if (!e.key || e.key.startsWith(prefix)) refresh();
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
  }, [lessons]);
  const term = normalize(query);
  const matches = notes?.filter(note => normalize(note.title + ' ' + note.text).includes(term));
  const date = new Intl.DateTimeFormat(currentLocale, {dateStyle: 'medium', timeStyle: 'short'});
  return <Layout title={labels.title}>
    <main className={styles.page}>
      <h1>{labels.title}</h1>
      <p>{labels.local}</p>
      <Backup lessons={lessons}/>
      <label>{labels.search}
        <input type="search" value={query} onChange={e => setQuery(e.target.value)}/>
      </label>
      {warning && <p role="alert">{labels.readError}</p>}
      {!notes && <p>{labels.loading}</p>}
      {notes?.length === 0 && !warning && <p>{labels.empty}</p>}
      {notes && notes.length > 0 && !matches?.length && <p role="status">{labels.nothing}</p>}
      {!warning && matches && matches.length > 0 && <ExportNotes notes={matches} title={labels.title}/>}
      {matches?.map(note => <article key={note.id} className={styles.card}>
        <h2>{note.title}</h2>
        <time dateTime={new Date(note.updated).toISOString()}>{labels.updated} · {date.format(note.updated)}</time>
        <p>{note.text}</p>
        <Link to={note.route + '#mis-notas'}>{labels.edit} →</Link>
      </article>)}
      <Link to="/progreso">{labels.explore} →</Link>
    </main>
  </Layout>;
}
