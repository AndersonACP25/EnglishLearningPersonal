import React, {useEffect, useRef, useState} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {usePluginData} from '@docusaurus/useGlobalData';
import {shuffle} from '../../utils/arrays';
import {categoryLabel} from '../SearchPage/labels';
import type {Lesson} from '../Progress/model';
import {blocks, score, type Task} from './bank';
import {labels} from './labels';
import styles from './styles.module.css';

import HistoryPanel from './HistoryPanel';
import {bestPrefix, historyPrefix, readAttempts, recordAttempt, reviewDate, type History} from './history';

export default function Exams() {
  const {lessons} = usePluginData('elp-local-search') as {lessons: Lesson[]};
  const {i18n: {currentLocale}} = useDocusaurusContext();
  const [key, setKey] = useState('');
  const [tasks, setTasks] = useState<Task[]>([]);
  const [answers, setAnswers] = useState<string[]>([]);
  const [finished, setFinished] = useState(false);
  const [best, setBest] = useState<Record<string,number>>({});
  const [history, setHistory] = useState<History>({});
  const [warning, setWarning] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const returnHeading = useRef<HTMLHeadingElement>(null);
  const returning = useRef(false);
  useEffect(() => {
    try {
      const records: History = {};
      const saved: Record<string,number> = {};
      for (const id of Object.keys(blocks)) {
        records[id] = readAttempts(localStorage.getItem(historyPrefix + id));
        const value = localStorage.getItem(bestPrefix + id);
        if (value !== null && /^[0-5]$/.test(value)) saved[id] = Number(value);
      }
      setHistory(records);
      setBest(saved);
    } catch { setWarning(true); }
  }, []);
  useEffect(() => {
    if(tasks.length) heading.current?.focus();
    else if(returning.current){returning.current=false;returnHeading.current?.focus();}
  }, [tasks, finished]);
  function start(id: string) {
    setKey(id);
    setTasks(shuffle(blocks[id]).map(task => ({...task, options: shuffle(task.options)})));
    setAnswers([]);
    setFinished(false);
  }
  const answered = answers.filter(Boolean).length;
  const correct = score(tasks, answers);
  function finish() {
    if (finished || answered !== tasks.length) return;
    setFinished(true);
    try {
      const {high,attempts} = recordAttempt(localStorage,key,correct,Date.now());
      setHistory({...history, [key]:attempts});
      setBest({...best, [key]:high});
    } catch { setWarning(true); }
  }
  return <Layout title={labels.title}>
    <main className={styles.page}>
      <h1 ref={returnHeading} tabIndex={-1}>{labels.title}</h1>
      {warning && <p role="alert">{labels.warning}</p>}
      {!key ? <>
        <p>{labels.help}</p>
        <HistoryPanel history={history} start={start} locale={currentLocale}/>
        <div className={styles.grid}>{Object.keys(blocks).map(id =>
          <button type="button" key={id} onClick={() => start(id)} data-block={id}>
            <strong>{categoryLabel(id,id)}</strong>
            <span>{best[id] === undefined ? labels.start : labels.best + ' · ' + best[id] + ' / ' + blocks[id].length} →</span>
            {history[id]?.length > 0 && <small>{labels.next} · {reviewDate(history[id][0]).toLocaleDateString(currentLocale)}</small>}
          </button>)}</div>
      </> : <>
        <h2 ref={heading} tabIndex={-1}>{categoryLabel(key,key)} · {finished ? labels.result : labels.exam}</h2>
        {finished && <p role="status" data-testid="exam-score" className={styles.result}>
          {correct} / {tasks.length} · {Math.round(correct * 100 / tasks.length)}%
        </p>}
        {finished && !warning && history[key]?.length > 0 && <p data-testid="next-review">
          {labels.next} · {reviewDate(history[key][0]).toLocaleDateString(currentLocale)}
        </p>}
        <form onSubmit={event => {event.preventDefault(); finish();}}>
          {tasks.map((task, index) => {
            const lesson = lessons.find(row => row.number === task.lesson);
            const ok = answers[index] === task.answer;
            return <fieldset key={task.prompt}>
              <legend lang="en">{index + 1}. {task.prompt}</legend>
              {!finished ? task.options.map(option =>
                <label key={option} lang="en">
                  <input type="radio" required name={'exam-' + index} checked={answers[index] === option}
                    onChange={() => {
                      const next = answers.slice();
                      next[index] = option;
                      setAnswers(next);
                    }}/> {option}
                </label>) : <>
                <strong className={ok ? styles.right : styles.wrong}>{ok ? labels.right : labels.wrong}</strong>
                <p>{labels.yours} · <span lang="en">{answers[index]}</span></p>
                {!ok && <p>{labels.answer} · <span lang="en">{task.answer}</span></p>}
                <p>{task.reason[currentLocale === 'en' ? 'en' : 'es']}</p>
                {lesson && <Link to={lesson.route}>{labels.review} · {lesson.title}</Link>}
              </>}
            </fieldset>;
          })}
          <div className={styles.controls}>
            {finished ? <button type="button" className="button button--primary" onClick={() => start(key)}>{labels.retry}</button>
              : <button type="submit" className="button button--primary" disabled={answered !== tasks.length}>
                {labels.finish} · {answered} / {tasks.length}
              </button>}
            <button type="button" className="button button--secondary" onClick={() => {
              if (!finished && answered && !window.confirm(labels.leave)) return;
              returning.current=true;setKey(''); setTasks([]);
            }}>{labels.back}</button>
          </div>
        </form>
      </>}
    </main>
  </Layout>;
}
