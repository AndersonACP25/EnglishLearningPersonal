import {translate} from '@docusaurus/Translate';
import React, {useEffect, useMemo, useRef, useState} from 'react';
import Layout from '@theme/Layout';
import {questions, type Question} from './questions';
import {isCorrect, summarize, type Attempt} from './evaluate';
import {shuffle} from '../../utils/arrays';
import {useSpeech} from '../Pronunciation/useSpeech';
import styles from './styles.module.css';

import PracticeSetup from './PracticeSetup';
import PracticeResult from './PracticeResult';
import ActivePractice from './ActivePractice';

const categories = Array.from(new Set(questions.map(q => q.category)));

export default function Exercises() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const [category, setCategory] = useState('');
  const [kind, setKind] = useState('');
  const [size, setSize] = useState(10);
  const [session, setSession] = useState<Question[]>([]);
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const speech = useSpeech();
  const promptRef = useRef<HTMLHeadingElement>(null);
  const feedbackRef = useRef<HTMLHeadingElement>(null);
  const resultRef = useRef<HTMLHeadingElement>(null);
  const byCategory = useMemo(() => {
    const normalized = category.normalize('NFC');
    return questions.filter(q => !normalized || q.category.normalize('NFC') === normalized);
  }, [category]);
  const types = useMemo(() => new Set(byCategory.map(q => q.type)), [byCategory]);
  const pool = useMemo(() => byCategory.filter(q => !kind || q.type === kind), [byCategory, kind]);
  const current = session[index];
  const finished = session.length > 0 && index >= session.length;
  const stats = useMemo(() => summarize(attempts), [attempts]);
  const last = submitted ? attempts[attempts.length - 1] : undefined;
  useEffect(() => {
    if (finished) resultRef.current?.focus();
    else if (current && submitted) feedbackRef.current?.focus();
    else if (current) promptRef.current?.focus();
  }, [current, submitted, finished]);
  function start(items: Question[]) {
    speech.stop();
    setSession(shuffle(items).slice(0, size));
    setAttempts([]); setIndex(0); setAnswer(''); setSubmitted(false);
  }
  function reset() {
    speech.stop(); setSession([]); setAttempts([]); setIndex(0); setAnswer(''); setSubmitted(false);
  }
  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!current || submitted || !answer.trim()) return;
    setAttempts(previous => [...previous, {question: current, answer, correct: isCorrect(current, answer)}]);
    setSubmitted(true);
  }
  function next() {
    speech.stop(); setIndex(value => value + 1); setAnswer(''); setSubmitted(false);
  }
  return (
    <Layout title={translate({id:"exercises.title",message:"Ejercicios interactivos"})} description={translate({id:"exercises.description",message:"Practica inglés y comprueba tus respuestas."})}>
      <main className={styles.page}>
        <header className={styles.hero}>
          <p className="learning-kicker">{translate({id:"exercises.kicker",message:"Práctica ELP"})}</p>
          <h1>{translate({id:"exercises.title",message:"Ejercicios interactivos"})}</h1>
          <p>{translate({id:"exercises.intro",message:"Practica gramática, vocabulario y traducción. Aprende de cada respuesta."})}</p>
          <strong>{questions.length === 1 ? translate({id:"exercises.count.one",message:"{count} ejercicio disponible"}, {count:questions.length}) : translate({id:"exercises.count.other",message:"{count} ejercicios disponibles"}, {count:questions.length})}</strong>
        </header>
        {session.length === 0 ? (
          <PracticeSetup ready={ready} category={category} setCategory={setCategory} categories={categories} kind={kind} setKind={setKind} types={types} size={size} setSize={setSize} available={pool.length} onStart={() => start(pool)} />
        ) : finished ? (
          <PracticeResult resultRef={resultRef} stats={stats} attempts={attempts} session={session} start={start} reset={reset} />
        ) : current && (
          <ActivePractice current={current} index={index} total={session.length} submitted={submitted} answer={answer} setAnswer={setAnswer} submit={submit} promptRef={promptRef} feedbackRef={feedbackRef} last={last} speechSupported={speech.supported} speechError={speech.error} onListen={() => speech.speak(current.answers[0], 'en-US', .8, '')} next={next} reset={reset} />
        )}
        <p className={styles.note}>{translate({id:"exercises.note",message:"Los resultados corresponden a esta sesión. Las traducciones se comparan con respuestas modelo, no con una IA."})}</p>
      </main>
    </Layout>
  );
}
