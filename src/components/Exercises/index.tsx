import React, {useEffect, useRef, useState} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import {questions, type Question} from './questions';
import {isCorrect, summarize, type Attempt} from './evaluate';
import {shuffle} from '../Flashcards/session';
import {useSpeech} from '../Pronunciation/useSpeech';
import styles from './styles.module.css';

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
  const categories = [...new Set(questions.map(q => q.category))];
  const byCategory = questions.filter(q => !category || q.category.normalize('NFC') === category.normalize('NFC'));
  const types = new Set(byCategory.map(q => q.type));
  const pool = byCategory.filter(q => !kind || q.type === kind);
  const current = session[index];
  const finished = session.length > 0 && index >= session.length;
  const stats = summarize(attempts);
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
    <Layout title="Ejercicios interactivos" description="Practica inglés y comprueba tus respuestas.">
      <main className={styles.page}>
        <header className={styles.hero}>
          <p className="learning-kicker">Práctica ELP</p>
          <h1>Ejercicios interactivos</h1>
          <p>Practica gramática, vocabulario y traducción. Aprende de cada respuesta.</p>
          <strong>{questions.length} ejercicios disponibles</strong>
        </header>
        {session.length === 0 ? (
          <section className={styles.panel}>
            <h2>Configura la práctica</h2>
            <div className={styles.settings}>
              <label>Tema<select disabled={!ready} value={category} onChange={e => {setCategory(e.currentTarget.value); setKind('');}}><option value="">Todos</option>{categories.map(c => <option key={c} value={c}>{c}</option>)}</select></label>
              <label>Tipo<select data-testid="exercise-type" disabled={!ready} value={kind} onChange={e => setKind(e.target.value)}><option value="">Todos</option><option value="choice" disabled={!types.has("choice")}>Selección múltiple</option><option value="fill" disabled={!types.has("fill")}>Completar</option><option value="translation" disabled={!types.has("translation")}>Traducción</option></select></label>
              <label>Preguntas<select disabled={!ready} value={size} onChange={e => setSize(Number(e.target.value))}><option value={5}>5</option><option value={10}>10</option><option value={20}>20</option><option value={1000}>Todas</option></select></label>
            </div>
            <p>{pool.length} preguntas disponibles · {Math.min(size, pool.length)} en esta sesión</p>
            <button type="button" className="button button--primary" disabled={!ready || !pool.length} onClick={() => start(pool)}>Comenzar práctica</button>
          </section>
        ) : finished ? (
          <section className={styles.panel}>
            <h2 ref={resultRef} tabIndex={-1}>¡Práctica completada!</h2>
            <p className={styles.score}>{stats.percentage}%</p>
            <p>{stats.correct} de {stats.total} respuestas coinciden con las soluciones.</p>
            {attempts.some(a => !a.correct) && <div><h3>Revisa tus respuestas</h3>{attempts.filter(a => !a.correct).map(a => <article key={a.question.id} className={styles.review}><strong>{a.question.prompt}</strong><p>Tu respuesta: {a.answer}</p><p>Respuesta modelo: {a.question.answers[0]}</p><p>{a.question.explanation}</p><Link to={a.question.lesson}>Repasar lección →</Link></article>)}</div>}
            <div className={styles.actions}>
              <button type="button" className="button button--primary" onClick={() => start(session)}>Repetir práctica</button>
              {attempts.some(a => !a.correct) && <button type="button" className="button button--secondary" onClick={() => start(attempts.filter(a => !a.correct).map(a => a.question))}>Repasar errores</button>}
              <button type="button" className="button button--outline button--secondary" onClick={reset}>Nueva práctica</button>
            </div>
          </section>
        ) : current && (
          <section className={styles.panel}>
            <div className={styles.meta}><span>{current.category}</span><span>{index + 1} / {session.length}</span></div>
            <progress max={session.length} value={index + (submitted ? 1 : 0)} aria-label="Progreso de práctica" />
            <form onSubmit={submit}>
              <fieldset disabled={submitted}>
                <legend><h2 ref={promptRef} tabIndex={-1}>{current.prompt}</h2></legend>
                {current.type === 'choice' ? <div className={styles.options}>{current.options?.map(option => <label className={styles.option} key={option}><input type="radio" name="exercise-answer" value={option} checked={answer === option} onChange={() => setAnswer(option)} />{option}</label>)}</div> : <label>Tu respuesta<input data-testid="exercise-answer" className={styles.answer} value={answer} onChange={e => setAnswer(e.target.value)} autoComplete="off" maxLength={500} placeholder="Escribe tu respuesta…" /></label>}
              </fieldset>
              {!submitted && <button type="submit" className="button button--primary" disabled={!answer.trim()}>Comprobar respuesta</button>}
            </form>
            {last && <div className={styles.feedback} role="status">
              <h3 ref={feedbackRef} tabIndex={-1}>{last.correct ? '¡Correcto!' : 'Revisa tu respuesta'}</h3>
              <p><strong>Respuesta modelo:</strong> {current.answers[0]}</p>
              <p>{current.explanation}</p>
              {current.type === 'translation' && <small>Se comparan respuestas predefinidas; otras traducciones correctas pueden no coincidir.</small>}
              <div className={styles.actions}>
                {current.type === 'translation' && <button type="button" className="button button--outline button--primary" disabled={!speech.supported} onClick={() => speech.speak(current.answers[0], 'en-US', .8, '')}>Escuchar respuesta</button>}
                <Link to={current.lesson} className="button button--outline button--secondary">Repasar lección</Link>
                <button type="button" className="button button--primary" onClick={next}>{index + 1 === session.length ? 'Ver resultado' : 'Siguiente pregunta'}</button>
              </div>
              {speech.error && <p>{speech.error}</p>}
            </div>}
            <button type="button" className="button button--outline button--secondary" onClick={reset}>Terminar práctica</button>
          </section>
        )}
        <p className={styles.note}>Los resultados corresponden a esta sesión. Las traducciones se comparan con respuestas modelo, no con una IA.</p>
      </main>
    </Layout>
  );
}
