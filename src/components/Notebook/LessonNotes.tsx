import React, {useEffect, useRef, useState} from 'react';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import {usePluginData} from '@docusaurus/useGlobalData';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import type {Lesson} from '../Progress/model';
import {readNote, writeNote, type Note} from './store';
import {labels} from './labels';
import styles from './styles.module.css';

export default function LessonNotes({route}: {route: string}) {
  const {lessons} = usePluginData('elp-local-search') as {lessons: Lesson[]};
  const lesson = lessons.find(item => item.route === route);
  return lesson ? <Editor id={lesson.id}/> : null;
}

function Editor({id}: {id: string}) {
  const {hash} = useLocation();
  const {i18n: {currentLocale}} = useDocusaurusContext();
  const panel = useRef<HTMLDetailsElement>(null);
  const [saved, setSaved] = useState<Note | null>(null);
  const [text, setText] = useState('');
  const [ready, setReady] = useState(false);
  const [message, setMessage] = useState('');
  useEffect(() => {
    try {
      const note = readNote(window.localStorage, id);
      setSaved(note);
      setText(note?.text ?? '');
      setReady(true);
    } catch { setMessage(labels.error); }
  }, [id]);
  useEffect(() => {
    if (hash === '#mis-notas' && panel.current) {
      panel.current.open = true;
      panel.current.scrollIntoView({block: 'start'});
    }
  }, [hash]);

  function update(value: string | null) {
    if (value !== null) setText(value);
    if (value !== null && !value.trim()) {
      setMessage(saved ? labels.draft : '');
      return;
    }
    try {
      const result = writeNote(window.localStorage, id, saved, value);
      if (result === 'conflict') {
        setMessage(labels.conflict);
        return;
      }
      setSaved(result);
      if (!result) setText('');
      setMessage(result ? labels.saved : labels.deleted);
    } catch { setMessage(labels.error); }
  }

  return <details id="mis-notas" className={styles.panel} ref={panel}>
    <summary>{labels.notes}{saved && <span> · {labels.updated} {new Date(saved.updated).toLocaleDateString(currentLocale)}</span>}</summary>
    <textarea aria-label={labels.notes} disabled={!ready} rows={6} value={text}
      placeholder={labels.prompt} onChange={e => update(e.target.value)}/>
    <div role="status">{message}</div>
    <p>{labels.local}</p>
    <div className={styles.actions}>
      <Link to="/cuaderno">{labels.title} →</Link>
      {saved && <button type="button" onClick={() => {
        if (window.confirm(labels.confirm)) update(null);
      }}>{labels.remove}</button>}
    </div>
  </details>;
}
