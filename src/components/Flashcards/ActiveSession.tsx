import React from 'react';
import {translate} from '@docusaurus/Translate';
import FavoriteButton from '../Favorites/FavoriteButton';
import {type Card, type Rating} from './session';
import {categoryLabel} from './labels';
import styles from './styles.module.css';

type Props = {
  current: Card;
  position: number;
  total: number;
  direction: string;
  revealed: boolean;
  cardRef: React.RefObject<HTMLHeadingElement | null>;
  answerRef: React.RefObject<HTMLHeadingElement | null>;
  speechSupported: boolean;
  speechError: string;
  listen: (value: string) => void;
  rate: (rating: Rating) => void;
  onReveal: () => void;
  reset: () => void;
};

export default function ActiveSession({current, position, total, direction, revealed, cardRef, answerRef, speechSupported, speechError, listen, rate, onReveal, reset}: Props) {
  return (
          <section className={styles.panel}>
            <div className={styles.meta}><span>{categoryLabel(current.category)}</span><span>{position + 1} / {total}</span></div>
            <progress max={total} value={position} aria-label={translate({id:"flashcards.progress",message:"Progreso de sesión"})} />
            <div className={styles.card}>
              <small>{direction === 'en-es' ? translate({id:"flashcards.english",message:"Inglés"}) : translate({id:"flashcards.spanish",message:"Español"})}</small>
              <h2 ref={cardRef} tabIndex={-1} lang={direction === 'en-es' ? 'en' : 'es'}>{direction === 'en-es' ? current.english : current.spanish}</h2>
              {direction === 'en-es' && <button type="button" className="button button--outline button--primary" disabled={!speechSupported} onClick={() => listen(current.english)}>{translate({id:"flashcards.listen",message:"Escuchar"})}</button>}
              {!revealed ? <button type="button" className="button button--primary" data-testid="flashcard-reveal" onClick={onReveal}>{translate({id:"flashcards.reveal",message:"Mostrar respuesta"})}</button> : (
                <div className={styles.answer} data-testid="flashcard-answer">
                  <small>{direction === 'en-es' ? translate({id:"flashcards.spanish",message:"Español"}) : translate({id:"flashcards.english",message:"Inglés"})}</small>
                  <FavoriteButton item={{id: 'card:' + current.id, kind: 'word', title: current.english, detail: current.spanish, route: current.forms ? '/verb-tenses/31-pasado' : '/vocabulary/46-100-palabras'}}/>
                  <h3 ref={answerRef} tabIndex={-1} lang={direction === 'en-es' ? 'es' : 'en'}>{direction === 'en-es' ? current.spanish : current.english}</h3>
                  {current.pronunciation && <p>{translate({id:"flashcards.approx",message:"Pronunciación aproximada: {value}"}, {value:current.pronunciation})}</p>}
                  {current.example && <p lang="en">{current.example}</p>}
                  {current.forms && <dl>{current.forms.map((form, i) => <React.Fragment key={i}><dt>{[translate({id:"flashcards.base",message:"Base (V1)"}), translate({id:"flashcards.past",message:"Pasado (V2)"}), translate({id:"flashcards.participle",message:"Participio (V3)"})][i]}</dt><dd lang="en">{form}</dd></React.Fragment>)}</dl>}
                  <button type="button" className="button button--outline button--primary" disabled={!speechSupported} onClick={() => listen(current.example || current.english)}>{current.example ? translate({id:"flashcards.listenExample",message:"Escuchar ejemplo"}) : translate({id:"flashcards.listenVerb",message:"Escuchar verbo"})}</button>
                </div>
              )}
            </div>
            {revealed && <div className={styles.actions}>
              <button type="button" className="button button--secondary" onClick={() => rate('review')}>{translate({id:"flashcards.review",message:"Necesito repasar"})}</button>
              <button type="button" className="button button--success" data-testid="flashcard-known" onClick={() => rate('known')}>{translate({id:"flashcards.known",message:"Lo recordé"})}</button>
            </div>}
            <button type="button" className="button button--outline button--secondary" onClick={reset}>{translate({id:"flashcards.end",message:"Terminar sesión"})}</button>
            {speechError && <p role="status">{speechError}</p>}
          </section>
  );
}
