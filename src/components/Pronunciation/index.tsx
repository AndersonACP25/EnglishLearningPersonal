import React, {useId, useState} from 'react';
import {useSpeech} from './useSpeech';
import styles from './styles.module.css';

type Props = {
  initialText?: string;
  examples?: string[];
};

export default function Pronunciation({initialText = '', examples = []}: Props) {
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
      <h2 id={id + '-title'}>Escucha y repite</h2>
      <p>Escribe una palabra o frase en inglés. Escúchala, repítela y compara tu pronunciación.</p>
      <label htmlFor={id + '-text'}>Texto en inglés</label>
      <textarea id={id + '-text'} rows={3} lang="en" maxLength={500} value={text} placeholder="Example: How are you today?" onChange={event => setText(event.target.value)} />
      <div className={styles.settings}>
        <div>
          <label htmlFor={id + '-accent'}>Acento</label>
          <select id={id + '-accent'} value={lang} onChange={event => {setLang(event.target.value); setVoice('');}}>
            <option value="en-US">Estados Unidos</option>
            <option value="en-GB">Reino Unido</option>
          </select>
        </div>
        <div>
          <label htmlFor={id + '-voice'}>Voz</label>
          <select id={id + '-voice'} value={voice} onChange={event => setVoice(event.target.value)}>
            <option value="">Automática</option>
            {voices.map(item => <option key={item.voiceURI} value={item.voiceURI}>{item.name}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor={id + '-rate'}>Velocidad</label>
          <select id={id + '-rate'} value={rate} onChange={event => setRate(Number(event.target.value))}>
            <option value={0.65}>0.65× · Muy lenta</option>
            <option value={0.8}>0.8× · Lenta</option>
            <option value={1}>1× · Normal</option>
            <option value={1.2}>1.2× · Rápida</option>
          </select>
        </div>
      </div>
      <div className={styles.actions}>
        <button type="button" className="button button--primary" disabled={!speech.supported || !text.trim()} onClick={() => play()}> {speech.speaking ? 'Volver a escuchar' : '▶ Escuchar'}</button>
        <button type="button" className="button button--outline button--secondary" disabled={!speech.speaking} onClick={speech.stop}>Detener</button>
        <button type="button" className="button button--outline button--secondary" disabled={!text} onClick={() => {speech.stop(); setText('');}}>Limpiar</button>
      </div>
      {examples.length > 0 && <div className={styles.examples}>
        <h3>Ejemplos para practicar</h3>
        {examples.map(example => <button type="button" key={example} lang="en" className="button button--outline button--primary" onClick={() => {setText(example); if (speech.supported) play(example);}}>{example}</button>)}
      </div>}
      <p role="status" aria-live="polite" className={styles.status}>{speech.error || (!speech.supported ? 'La reproducción de voz requiere un navegador compatible.' : speech.speaking ? 'Reproduciendo…' : 'Listo para escuchar.')}</p>
      {speech.supported && voices.length === 0 && <p className={styles.status}>No se ha detectado una voz específica para este acento. El navegador puede elegir otra voz disponible.</p>}
      <small>La voz es sintética y depende del navegador y del sistema. Algunas voces necesitan conexión a Internet. No sustituye una grabación de un hablante nativo.</small>
    </section>
  );
}
