import {translate} from '@docusaurus/Translate';
import React from 'react';
import styles from './styles.module.css';
import Link from '@docusaurus/Link';
import {type Attempt, type summarize} from './evaluate';
import type {Question} from './questions';

type Props = {
  resultRef: React.RefObject<HTMLHeadingElement | null>;
  stats: ReturnType<typeof summarize>;
  attempts: Attempt[];
  session: Question[];
  start: (items: Question[]) => void;
  reset: () => void;
};

export default function PracticeResult({resultRef, stats, attempts, session, start, reset}: Props) {
  return (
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
  );
}
