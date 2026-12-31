import {translate as t} from '@docusaurus/Translate';
import React from 'react';
import type {Translation} from './translate';
import Icon from './Icon';
import styles from './styles.module.css';

type Props = {
  english: string;
  result: Translation | null;
  accent: string;
  setAccent: (value: string) => void;
  rate: number;
  setRate: (value: number) => void;
  speechSupported: boolean;
  speaking: boolean;
  speechError: string;
  listen: (text: string, isEnglish: boolean) => void;
};

export default function PronunciationPanel({english, result, accent, setAccent, rate, setRate, speechSupported, speaking, speechError, listen}: Props) {
  return (
      <section className={styles.pronunciation}><div><h2>{t({id:"translator.pronunciation",message:"Pronunciación en inglés"})}</h2><p lang="en">{english.trim() || '—'}</p>{english.trim() && <p className={styles.counter}>{result?.phonetics.length?'IPA: '+result.phonetics.join(' · '):t({id:"translator.noIPA",message:"IPA no disponible para esta consulta. Puedes escuchar el texto."})}</p>}</div>
        <div className={styles.settings}><label>{t({id:"audio.accent",message:"Acento"})}<select value={accent} onChange={e=>setAccent(e.target.value)}><option value="en-US">{t({id:"audio.us",message:"Estados Unidos"})}</option><option value="en-GB">{t({id:"audio.uk",message:"Reino Unido"})}</option></select></label><label>{t({id:"audio.rate",message:"Velocidad"})}<select value={rate} onChange={e=>setRate(Number(e.target.value))}><option value={.65}>0.65×</option><option value={.8}>0.8×</option><option value={1}>1×</option></select></label><button type="button" className={styles.iconButton} disabled={!speechSupported||!english.trim()} aria-label={t({id:"translator.listenEnglish",message:"Escuchar inglés o detener audio"})} onClick={()=>listen(english,true)}><Icon name={speaking?'stop':'audio'}/></button></div>
        {speechError && <p role="status">{speechError}</p>}
      </section>
  );
}
