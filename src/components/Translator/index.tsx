import React, {useEffect, useRef, useState} from 'react';
import Layout from '@theme/Layout';
import {useSpeech} from '../Pronunciation/useSpeech';
import {translate, type Translation} from './translate';
import styles from './styles.module.css';

export default function Translator() {
  const [input, setInput] = useState('');
  const [direction, setDirection] = useState<'es-en' | 'en-es'>('es-en');
  const [result, setResult] = useState<Translation | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [rate, setRate] = useState(.8);
  const [accent, setAccent] = useState('en-US');
  const [copied, setCopied] = useState(false);
  const request = useRef<AbortController | null>(null);
  const speech = useSpeech();
  useEffect(() => () => request.current?.abort(), []);
  function clear() {request.current?.abort(); request.current = null; speech.stop(); setResult(null); setError(''); setLoading(false); setCopied(false);}
  async function submit(event: React.FormEvent) {
    event.preventDefault(); clear();
    const controller = new AbortController(); request.current = controller; setLoading(true);
    const timer = window.setTimeout(() => controller.abort(), 15000);
    try {const value = await translate(input, direction, controller.signal); if (request.current === controller) setResult(value);}
    catch (e) {if (request.current === controller) setError(controller.signal.aborted ? 'La consulta tardó demasiado. Intenta nuevamente.' : e instanceof Error ? e.message : 'No se pudo conectar.');}
    finally {window.clearTimeout(timer); if (request.current === controller) setLoading(false);}
  }
  const english = direction === 'es-en' ? result?.text || '' : input;
  return <Layout title="Traductor" description="Traduce y escucha palabras y frases en inglés.">
    <main className={styles.page}>
      <header className="learning-hero"><p className="learning-kicker">Herramientas ELP</p><h1>Traductor</h1><p>Descubre cómo se escribe y cómo suena una palabra o frase en inglés.</p></header>
      <form onSubmit={submit} className={styles.panel}>
        <label>Idiomas<select value={direction} onChange={e => {clear(); setDirection(e.target.value as 'es-en' | 'en-es');}}><option value="es-en">Español → Inglés</option><option value="en-es">Inglés → Español</option></select></label>
        <div className={styles.grid}>
          <label>{direction === 'es-en' ? 'Español' : 'Inglés'}<textarea rows={5} maxLength={500} value={input} onChange={e => {clear(); setInput(e.target.value);}} placeholder="Escribe una palabra o frase…"/></label>
          <section aria-label="Traducción"><strong>{direction === 'es-en' ? 'Inglés' : 'Español'}</strong><div className={styles.result} aria-live="polite">{loading ? 'Traduciendo…' : result?.text || 'Aquí aparecerá la traducción.'}</div></section>
        </div>
        <div className={styles.actions}><button type="submit" className="button button--primary" disabled={loading || !input.trim()}>Traducir</button><button type="button" className="button button--secondary" onClick={() => {clear(); setInput('');}}>Limpiar</button>{result && <button type="button" className="button button--outline button--primary" onClick={async () => {try {await navigator.clipboard.writeText(result.text); setCopied(true);} catch {setError('No se pudo copiar automáticamente.');}}}>{copied ? 'Copiado' : 'Copiar'}</button>}</div>
        {error && <p role="alert">{error}</p>}
      </form>
      {english.trim() && <section className={styles.panel}><h2>Pronunciación en inglés</h2><p lang="en">{english}</p>{result?.phonetics.length ? <p>IPA del diccionario: {result.phonetics.join(' · ')}</p> : <p>Transcripción IPA no disponible para esta consulta. Puedes escuchar el texto.</p>}<div className={styles.grid}><label>Acento<select value={accent} onChange={e => setAccent(e.target.value)}><option value="en-US">Estados Unidos</option><option value="en-GB">Reino Unido</option></select></label><label>Velocidad<select value={rate} onChange={e => setRate(Number(e.target.value))}><option value={.65}>0.65×</option><option value={.8}>0.8×</option><option value={1}>1×</option></select></label></div><div className={styles.actions}><button type="button" className="button button--primary" disabled={!speech.supported} onClick={() => speech.speak(english, accent, rate, '')}>Escuchar</button><button type="button" className="button button--secondary" disabled={!speech.speaking} onClick={speech.stop}>Detener</button></div>{speech.error && <p role="status">{speech.error}</p>}</section>}
      <small>Traducción: MyMemory. Fonética: Free Dictionary API. El texto se envía a servicios externos al traducir; no introduzcas datos privados. Requiere conexión y está sujeto a disponibilidad y límites de uso. Audio sintético del navegador.</small>
    </main>
  </Layout>;
}
