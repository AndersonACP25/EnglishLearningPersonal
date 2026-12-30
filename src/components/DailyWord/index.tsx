import React, {useEffect, useState} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {usePluginData} from '@docusaurus/useGlobalData';
import FavoriteButton from '../Favorites/FavoriteButton';
import {useSpeech} from '../Pronunciation/useSpeech';
import {choices, localDateKey, wordForDay, type Word} from './daily';
import {examples} from './examples';
import {labels} from './labels';
import styles from './styles.module.css';

export default function DailyWord() {
  const {words} = usePluginData('elp-flashcards') as {words: Word[]};
  const {i18n: {currentLocale}} = useDocusaurusContext();
  const [today, setToday] = useState<number | null>(null);
  const [offset, setOffset] = useState(0);
  useEffect(() => {
    const refresh = () => setToday(localDateKey(new Date()));
    refresh();
    const timer = window.setInterval(refresh, 30000);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);
  if (today === null || !words.length) return null;
  const format = new Intl.DateTimeFormat(currentLocale, {month:'short', day:'numeric', timeZone:'UTC'});
  return <section className={styles.panel} data-testid="daily-word">
    <div className={styles.bar}>
      <h2>{labels.title}</h2>
      <select aria-label={labels.history} value={offset} onChange={e => setOffset(Number(e.target.value))}>
        {Array.from({length:8}, (_, i) =>
          <option key={i} value={i}>{i ? wordForDay(words,today-i).english : labels.today} · {format.format((today-i)*86400000)}</option>)}
      </select>
    </div>
    <Card key={today-offset} words={words} day={today-offset}/>
  </section>;
}

function Card({words, day}: {words: Word[]; day: number}) {
  const word = wordForDay(words, day);
  const speech = useSpeech();
  const [practice, setPractice] = useState(false);
  const [answer, setAnswer] = useState('');
  return <>
    {practice ? <>
      <h3>{labels.prompt}</h3>
      <p lang="en">{word.example.replace(new RegExp('\\b' + word.english + '\\b', 'i'), '_____')}</p>
      <div className={styles.actions}>
        {choices(words, day).map(option =>
          <button type="button" key={option.id} lang="en" className="button button--outline button--primary"
            aria-pressed={option.id === answer} onClick={() => setAnswer(option.id)}>{option.english}</button>)}
      </div>
      <p role="status">{answer && (answer === word.id ? labels.good : labels.again)}</p>
    </> : <>
      <div className={styles.word}><strong lang="en">{word.english}</strong> <span>{word.pronunciation}</span> · <span lang="es">{word.spanish}</span></div>
      <div className={styles.example}><div lang="en">{word.example}</div><div lang="es">{examples[word.id]}</div></div>
    </>}
    <div className={styles.actions}>
      <button type="button" className="button button--primary" onClick={() => {
        speech.stop();
        setPractice(!practice);
        setAnswer('');
      }}>{practice ? labels.back : labels.practice}</button>
      {!practice && <>
        {speech.supported ? <button type="button" className="button button--outline button--primary"
          onClick={() => speech.speak(word.english + '. ' + word.example, 'en-US', .8, '')}>{labels.listen}</button>
          : <small>{labels.unavailable}</small>}
        <FavoriteButton item={{id:'card:' + word.id, kind:'word', title:word.english, detail:word.spanish, route:'/vocabulary/46-100-palabras'}}/>
      </>}
    </div>
    {speech.error && <p role="status">{speech.error}</p>}
  </>;
}
