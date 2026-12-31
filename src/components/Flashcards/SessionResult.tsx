import {translate} from '@docusaurus/Translate';
import React from 'react';
import styles from './styles.module.css';

type Props = {
  resultRef: React.RefObject<HTMLHeadingElement | null>;
  sessionKnown: number;
  total: number;
  onRepeat: () => void;
  onReset: () => void;
};

export default function SessionResult({resultRef, sessionKnown, total, onRepeat, onReset}: Props) {
  return (
          <section className={styles.panel}>
            <h2 ref={resultRef} tabIndex={-1}>{translate({id:"flashcards.finished",message:"¡Sesión completada!"})}</h2>
            <p><strong>{translate({id:"flashcards.score",message:"{known} de {total}"}, {known:sessionKnown,total:total})}</strong> {sessionKnown===1 ? translate({id:"flashcards.remembered.one",message:"tarjeta recordada."}) : translate({id:"flashcards.remembered.other",message:"tarjetas recordadas."})}</p>
            <p>{translate({id:"flashcards.reviewCount",message:"{count} para repasar."}, {count:total-sessionKnown})}</p>
            <div className={styles.actions}><button type="button" className="button button--primary" onClick={onRepeat}>{translate({id:"flashcards.repeat",message:"Repetir sesión"})}</button><button type="button" className="button button--secondary" onClick={onReset}>{translate({id:"flashcards.otherDeck",message:"Elegir otro mazo"})}</button></div>
          </section>
  );
}
