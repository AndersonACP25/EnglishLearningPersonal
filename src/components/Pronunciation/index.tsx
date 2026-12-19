import {translate as t} from '@docusaurus/Translate';
import React, {useId, useState} from 'react';
import {useConnection} from '../Offline/useConnection';
import {useSpeech} from './useSpeech';
import styles from './styles.module.css';

type Props = {
  initialText?: string;
  examples?: string[];
};

export default function Pronunciation({initialText = '', examples = []}: Props) {
  const online=useConnection();
  const id = useId();
  const [text, setText] = useState(initialText);
  const [lang, setLang] = useState('en-US');
  const [voice, setVoice] = useState('');
  const [rate, setRate] = useState(1);
  const speech = useSpeech();
  const voices = speech.voices.filter(item => item.lang.toLowerCase().replace('_', '-') === lang.toLowerCase());

  function play(value = text) {
    speech.speak(value, lang, rate, voice);
  }

  return (
    <section className={styles.player} aria-labelledby={id + '-title'}>
      <h2 id={id + '-title'}>{t({id:"pronunciation.title",message:"Escucha y repite"})}</h2>
      <p>{t({id:"pronunciation.intro",message:"Escribe una palabra o frase en inglés. Escúchala, repítela y compara tu pronunciación."})}</p>
      {!online&&<p className="alert alert--warning" role="status">{t({id:'connection.audio',message:'Sin Internet, el audio depende de las voces locales instaladas. Algunas voces no estarán disponibles.'})}</p>}
      <label htmlFor={id + '-text'}>{t({id:"pronunciation.text",message:"Texto en inglés"})}</label>
      <textarea id={id + '-text'} rows={3} lang="en" maxLength={500} value={text} placeholder="Example: How are you today?" onChange={event => setText(event.target.value)} />
      <div className={styles.settings}>
        <div>
          <label htmlFor={id + '-accent'}>{t({id:"audio.accent",message:"Acento"})}</label>
          <select id={id + '-accent'} value={lang} onChange={event => {setLang(event.target.value); setVoice('');}}>
            <option value="en-US">{t({id:"audio.us",message:"Estados Unidos"})}</option>
            <option value="en-GB">{t({id:"audio.uk",message:"Reino Unido"})}</option>
          </select>
        </div>
        <div>
          <label htmlFor={id + '-voice'}>{t({id:"pronunciation.voice",message:"Voz"})}</label>
          <select id={id + '-voice'} value={voice} onChange={event => setVoice(event.target.value)}>
            <option value="">{t({id:"pronunciation.automatic",message:"Automática"})}</option>
            {voices.map(item => <option key={item.voiceURI} value={item.voiceURI}>{item.name}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor={id + '-rate'}>{t({id:"audio.rate",message:"Velocidad"})}</label>
          <select id={id + '-rate'} value={rate} onChange={event => setRate(Number(event.target.value))}>
            <option value={0.65}>{t({id:"pronunciation.verySlow",message:"0.65× · Muy lenta"})}</option>
            <option value={0.8}>{t({id:"pronunciation.slow",message:"0.8× · Lenta"})}</option>
            <option value={1}>{t({id:"pronunciation.normal",message:"1× · Normal"})}</option>
            <option value={1.2}>{t({id:"pronunciation.fast",message:"1.2× · Rápida"})}</option>
          </select>
        </div>
      </div>
      <div className={styles.actions}>
        <button type="button" className="button button--primary" disabled={!speech.supported || !text.trim()} onClick={() => play()}> {speech.speaking ? t({id:"pronunciation.replay",message:"Volver a escuchar"}) : t({id:"pronunciation.play",message:"▶ Escuchar"})}</button>
        <button type="button" className="button button--outline button--secondary" disabled={!speech.speaking} onClick={speech.stop}>{t({id:"pronunciation.stop",message:"Detener"})}</button>
        <button type="button" className="button button--outline button--secondary" disabled={!text} onClick={() => {speech.stop(); setText('');}}>{t({id:"pronunciation.clear",message:"Limpiar"})}</button>
      </div>
      {examples.length > 0 && <div className={styles.examples}>
        <h3>{t({id:"pronunciation.examples",message:"Ejemplos para practicar"})}</h3>
        {examples.map(example => <button type="button" key={example} lang="en" className="button button--outline button--primary" onClick={() => {setText(example); if (speech.supported) play(example);}}>{example}</button>)}
      </div>}
      <p role="status" aria-live="polite" className={styles.status}>{speech.error || (!speech.supported ? t({id:"pronunciation.unsupported",message:"La reproducción de voz requiere un navegador compatible."}) : speech.speaking ? t({id:"pronunciation.playing",message:"Reproduciendo…"}) : t({id:"pronunciation.ready",message:"Listo para escuchar."}))}</p>
      {speech.supported && voices.length === 0 && <p className={styles.status}>{t({id:"pronunciation.noVoice",message:"No se ha detectado una voz específica para este acento. El navegador puede elegir otra voz disponible."})}</p>}
      <small>{t({id:"pronunciation.disclaimer",message:"La voz es sintética y depende del navegador y del sistema. Algunas voces necesitan conexión a Internet. No sustituye una grabación de un hablante nativo."})}</small>
    </section>
  );
}
