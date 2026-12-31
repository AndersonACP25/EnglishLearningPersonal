import {translate} from '@docusaurus/Translate';
import React from 'react';
import styles from './styles.module.css';
import Link from '@docusaurus/Link';
import {categoryLabel} from './labels';
import type {Question} from './questions';
import type {Attempt} from './evaluate';

type Props = {
  current: Question;
  index: number;
  total: number;
  submitted: boolean;
  answer: string;
  setAnswer: (value: string) => void;
  submit: (event: React.FormEvent) => void;
  promptRef: React.RefObject<HTMLHeadingElement | null>;
  feedbackRef: React.RefObject<HTMLHeadingElement | null>;
  last?: Attempt;
  speechSupported: boolean;
  speechError: string;
  onListen: () => void;
  next: () => void;
  reset: () => void;
};

export default function ActivePractice({current, index, total, submitted, answer, setAnswer, submit, promptRef, feedbackRef, last, speechSupported, speechError, onListen, next, reset}: Props) {
  return (
    <section className={styles.panel}>
      <div className={styles.meta}><span>{categoryLabel(current.category)}</span><span>{index + 1} / {total}</span></div>
      <progress max={total} value={index + (submitted ? 1 : 0)} aria-label={translate({id:"exercises.progress",message:"Progreso de práctica"})} />
      <form onSubmit={submit}>
        <fieldset disabled={submitted}>
          <legend><h2 ref={promptRef} tabIndex={-1}>{current.prompt}</h2></legend>
          {current.type === 'choice' ? <div className={styles.options}>{current.options?.map(option => <label className={styles.option} key={option}><input type="radio" name="exercise-answer" value={option} checked={answer === option} onChange={() => setAnswer(option)} />{option}</label>)}</div> : <label>{translate({id:"exercises.yourAnswer",message:"Tu respuesta"})}<input data-testid="exercise-answer" className={styles.answer} value={answer} onChange={e => setAnswer(e.target.value)} autoComplete="off" maxLength={500} placeholder={translate({id:"exercises.placeholder",message:"Escribe tu respuesta…"})} /></label>}
        </fieldset>
        {!submitted && <button type="submit" className="button button--primary" disabled={!answer.trim()}>{translate({id:"exercises.check",message:"Comprobar respuesta"})}</button>}
      </form>
      {last && <div className={styles.feedback}>
        <div role="status">
        <h3 ref={feedbackRef} tabIndex={-1}>{last.correct ? translate({id:"exercises.correct",message:"¡Correcto!"}) : translate({id:"exercises.incorrect",message:"Revisa tu respuesta"})}</h3>
        <p><strong>{translate({id:"exercises.model",message:"Respuesta modelo:"})}</strong> {current.answers[0]}</p>
        <p>{current.explanation}</p>
        {current.type === 'translation' && <small>{translate({id:"exercises.translationNote",message:"Se comparan respuestas predefinidas; otras traducciones correctas pueden no coincidir."})}</small>}
        </div>
        <div className={styles.actions}>
          {current.type === 'translation' && <button type="button" className="button button--outline button--primary" disabled={!speechSupported} onClick={onListen}>{translate({id:"exercises.listen",message:"Escuchar respuesta"})}</button>}
          <Link to={current.lesson} className="button button--outline button--secondary">{translate({id:"exercises.reviewLesson",message:"Repasar lección"})}</Link>
          <button type="button" className="button button--primary" onClick={next}>{index + 1 === total ? translate({id:"exercises.result",message:"Ver resultado"}) : translate({id:"exercises.next",message:"Siguiente pregunta"})}</button>
        </div>
        {speechError && <p>{speechError}</p>}
      </div>}
      <button type="button" className="button button--outline button--secondary" onClick={reset}>{translate({id:"exercises.end",message:"Terminar práctica"})}</button>
    </section>
  );
}
