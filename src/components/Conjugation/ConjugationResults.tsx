import {translate as t} from '@docusaurus/Translate';
import React from 'react';
import styles from './styles.module.css';
import {groups, aspects} from './model';

type Props = {
  displayed: {group: typeof groups[number]; i: number}[];
  forms: string[];
  speechSupported: boolean;
  onListen: (sentence: string) => void;
  copy: (value: string) => Promise<void>;
};

export default function ConjugationResults({displayed, forms, speechSupported, onListen, copy}: Props) {
  return (
      <div className={styles.groups}>
        {displayed.map(({group,i})=><section key={group} className={styles.group} aria-label={group+' Tenses'}>
          <h4>{group} Tenses</h4>
          {aspects.map((aspect,j)=>{
            const sentence = forms[i*4+j];
            return <div className={styles.result} key={aspect}>
              <div className={styles.resultText}><small>{group} {aspect}</small><strong lang="en">{sentence}</strong></div>
              <div className={styles.actions}>
                <button type="button" className="button button--outline button--primary button--sm" disabled={!speechSupported} onClick={()=>onListen(sentence)} aria-label={t({id:"conjugation.listenTense",message:"Escuchar {tense}"}, {tense:group+' '+aspect})}>{t({id:"conjugation.listen",message:"Escuchar"})}</button>
                <button type="button" className="button button--outline button--secondary button--sm" onClick={()=>void copy(sentence)} aria-label={t({id:"conjugation.copyTense",message:"Copiar {tense}"}, {tense:group+' '+aspect})}>{t({id:"conjugation.copy",message:"Copiar"})}</button>
              </div>
            </div>;
          })}
        </section>)}
      </div>
  );
}
