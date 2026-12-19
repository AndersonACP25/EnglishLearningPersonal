import {translate} from '@docusaurus/Translate';
import React, {useEffect, useRef, useState} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import {questions, type Question} from './questions';
import {isCorrect, summarize, type Attempt} from './evaluate';
import {shuffle} from '../Flashcards/session';
import {useSpeech} from '../Pronunciation/useSpeech';
import styles from './styles.module.css';

function categoryLabel(value: string): string {
  switch(value) {
    case "Gramática": return translate({id:"exercises.category.grammar",message:"Gramática"});
    case "Vocabulario": return translate({id:"exercises.category.vocabulary",message:"Vocabulario"});
    case "Traducción": return translate({id:"exercises.category.translation",message:"Traducción"});
    default: return value;
  }
}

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
    <Layout title={translate({id:"exercises.title",message:"Ejercicios interactivos"})} description={translate({id:"exercises.description",message:"Practica inglés y comprueba tus respuestas."})}>
      <main className={styles.page}>
        <header className={styles.hero}>
          <p className="learning-kicker">{translate({id:"exercises.kicker",message:"Práctica ELP"})}</p>
          <h1>{translate({id:"exercises.title",message:"Ejercicios interactivos"})}</h1>
          <p>{translate({id:"exercises.intro",message:"Practica gramática, vocabulario y traducción. Aprende de cada respuesta."})}</p>
          <strong>{questions.length === 1 ? translate({id:"exercises.count.one",message:"{count} ejercicio disponible"}, {count:questions.length}) : translate({id:"exercises.count.other",message:"{count} ejercicios disponibles"}, {count:questions.length})}</strong>
        </header>
        {session.length === 0 ? (
          <section className={styles.panel}>
            <h2>{translate({id:"exercises.setup",message:"Configura la práctica"})}</h2>
            <div className={styles.settings}>
              <label>{translate({id:"exercises.topic",message:"Tema"})}<select disabled={!ready} value={category} onChange={e => {setCategory(e.currentTarget.value); setKind('');}}><option value="">{translate({id:"exercises.all",message:"Todos"})}</option>{categories.map(c => <option key={c} value={c}>{categoryLabel(c)}</option>)}</select></label>
              <label>{translate({id:"exercises.type",message:"Tipo"})}<select data-testid="exercise-type" disabled={!ready} value={kind} onChange={e => setKind(e.target.value)}><option value="">{translate({id:"exercises.all",message:"Todos"})}</option><option value="choice" disabled={!types.has("choice")}>{translate({id:"exercises.choice",message:"Selección múltiple"})}</option><option value="fill" disabled={!types.has("fill")}>{translate({id:"exercises.fill",message:"Completar"})}</option><option value="translation" disabled={!types.has("translation")}>{translate({id:"exercises.translation",message:"Traducción"})}</option></select></label>
              <label>{translate({id:"exercises.questions",message:"Preguntas"})}<select disabled={!ready} value={size} onChange={e => setSize(Number(e.target.value))}><option value={5}>5</option><option value={10}>10</option><option value={20}>20</option><option value={1000}>{translate({id:"exercises.allQuestions",message:"Todas"})}</option></select></label>
            </div>
            <p>{pool.length === 1 ? translate({id:"exercises.available.one",message:"{count} pregunta disponible · {size} en esta sesión"}, {count:pool.length,size:Math.min(size,pool.length)}) : translate({id:"exercises.available.other",message:"{count} preguntas disponibles · {size} en esta sesión"}, {count:pool.length,size:Math.min(size,pool.length)})}</p>
            <button type="button" className="button button--primary" disabled={!ready || !pool.length} onClick={() => start(pool)}>{translate({id:"exercises.start",message:"Comenzar práctica"})}</button>
          </section>
        ) : finished ? (
          <section className={styles.panel}>
            <h2 ref={resultRef} tabIndex={-1}>{translate({id:"exercises.finished",message:"¡Práctica completada!"})}</h2>
            <p className={styles.score}>{stats.percentage}%</p>
            <p>{stats.total===1 ? translate({id:"exercises.score.one",message:"{correct} de {total} respuesta coincide con la solución."}, {correct:stats.correct,total:stats.total}) : translate({id:"exercises.score.other",message:"{correct} de {total} respuestas coinciden con las soluciones."}, {correct:stats.correct,total:stats.total})}</p>
            {attempts.some(a => !a.correct) && <div><h3>{translate({id:"exercises.review",message:"Revisa tus respuestas"})}</h3>{attempts.filter(a => !a.correct).map(a => <article key={a.question.id} className={styles.review}><strong>{a.question.prompt}</strong><p>{translate({id:"exercises.reviewAnswer",message:"Tu respuesta: {answer}"}, {answer:a.answer})}</p><p>{translate({id:"exercises.reviewModel",message:"Respuesta modelo: {answer}"}, {answer:a.question.answers[0]})}</p><p>{a.question.explanation}</p><Link to={a.question.lesson}>{translate({id:"exercises.reviewLessonLink",message:"Repasar lección →"})}</Link></article>)}</div>}
            <div className={styles.actions}>
              <button type="button" className="button button--primary" onClick={() => start(session)}>{translate({id:"exercises.repeat",message:"Repetir práctica"})}</button>
              {attempts.some(a => !a.correct) && <button type="button" className="button button--secondary" onClick={() => start(attempts.filter(a => !a.correct).map(a => a.question))}>{translate({id:"exercises.mistakes",message:"Repasar errores"})}</button>}
              <button type="button" className="button button--outline button--secondary" onClick={reset}>{translate({id:"exercises.new",message:"Nueva práctica"})}</button>
            </div>
          </section>
        ) : current && (
          <section className={styles.panel}>
            <div className={styles.meta}><span>{categoryLabel(current.category)}</span><span>{index + 1} / {session.length}</span></div>
            <progress max={session.length} value={index + (submitted ? 1 : 0)} aria-label={translate({id:"exercises.progress",message:"Progreso de práctica"})} />
            <form onSubmit={submit}>
              <fieldset disabled={submitted}>
                <legend><h2 ref={promptRef} tabIndex={-1}>{current.prompt}</h2></legend>
                {current.type === 'choice' ? <div className={styles.options}>{current.options?.map(option => <label className={styles.option} key={option}><input type="radio" name="exercise-answer" value={option} checked={answer === option} onChange={() => setAnswer(option)} />{option}</label>)}</div> : <label>{translate({id:"exercises.yourAnswer",message:"Tu respuesta"})}<input data-testid="exercise-answer" className={styles.answer} value={answer} onChange={e => setAnswer(e.target.value)} autoComplete="off" maxLength={500} placeholder={translate({id:"exercises.placeholder",message:"Escribe tu respuesta…"})} /></label>}
              </fieldset>
              {!submitted && <button type="submit" className="button button--primary" disabled={!answer.trim()}>{translate({id:"exercises.check",message:"Comprobar respuesta"})}</button>}
            </form>
            {last && <div className={styles.feedback} role="status">
              <h3 ref={feedbackRef} tabIndex={-1}>{last.correct ? translate({id:"exercises.correct",message:"¡Correcto!"}) : translate({id:"exercises.incorrect",message:"Revisa tu respuesta"})}</h3>
              <p><strong>{translate({id:"exercises.model",message:"Respuesta modelo:"})}</strong> {current.answers[0]}</p>
              <p>{current.explanation}</p>
              {current.type === 'translation' && <small>{translate({id:"exercises.translationNote",message:"Se comparan respuestas predefinidas; otras traducciones correctas pueden no coincidir."})}</small>}
              <div className={styles.actions}>
                {current.type === 'translation' && <button type="button" className="button button--outline button--primary" disabled={!speech.supported} onClick={() => speech.speak(current.answers[0], 'en-US', .8, '')}>{translate({id:"exercises.listen",message:"Escuchar respuesta"})}</button>}
                <Link to={current.lesson} className="button button--outline button--secondary">{translate({id:"exercises.reviewLesson",message:"Repasar lección"})}</Link>
                <button type="button" className="button button--primary" onClick={next}>{index + 1 === session.length ? translate({id:"exercises.result",message:"Ver resultado"}) : translate({id:"exercises.next",message:"Siguiente pregunta"})}</button>
              </div>
              {speech.error && <p>{speech.error}</p>}
            </div>}
            <button type="button" className="button button--outline button--secondary" onClick={reset}>{translate({id:"exercises.end",message:"Terminar práctica"})}</button>
          </section>
        )}
        <p className={styles.note}>{translate({id:"exercises.note",message:"Los resultados corresponden a esta sesión. Las traducciones se comparan con respuestas modelo, no con una IA."})}</p>
      </main>
    </Layout>
  );
}
