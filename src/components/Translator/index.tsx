import React, {useEffect, useRef, useState} from 'react';
import Layout from '@theme/Layout';
import {useSpeech} from '../Pronunciation/useSpeech';
import {translate, type Translation} from './translate';
import styles from './styles.module.css';

type Direction = 'es-en' | 'en-es';
type IconName = 'swap' | 'clear' | 'audio' | 'copy' | 'stop';
function Icon({name}: {name: IconName}) {
  const paths: Record<IconName, string> = {swap:'M4 7h15m-4-4 4 4-4 4M20 17H5m4-4-4 4 4 4',clear:'M6 6l12 12M18 6 6 18',audio:'M3 9h4l5-4v14l-5-4H3z M16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14',copy:'M9 9h11v12H9z M5 15H4V3h12v2',stop:'M6 6h12v12H6z'};
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg>;
}
export default function Translator() {
  const [input,setInput] = useState('');
  const [direction,setDirection] = useState<Direction>('es-en');
  const [result,setResult] = useState<Translation|null>(null);
  const [loading,setLoading] = useState(false);
  const [error,setError] = useState('');
  const [rate,setRate] = useState(.8);
  const [accent,setAccent] = useState('en-US');
  const [copied,setCopied] = useState(false);
  const request = useRef<AbortController|null>(null);
  const speech = useSpeech();
  const inputRef = useRef<HTMLTextAreaElement>(null);
  useEffect(() => () => request.current?.abort(), []);
  const bytes = new TextEncoder().encode(input.trim()).length;
  const valid = bytes > 0 && bytes <= 500;
  const source = direction === 'es-en' ? 'Español' : 'Inglés';
  const target = direction === 'es-en' ? 'Inglés' : 'Español';
  const english = direction === 'es-en' ? result?.text || '' : input;
  function resetResult() {
    request.current?.abort(); request.current = null; speech.stop();
    setResult(null); setError(''); setLoading(false); setCopied(false);
  }
  function swap() {
    const next = result?.text ?? input;
    resetResult(); setDirection(value => value === 'es-en' ? 'en-es' : 'es-en'); setInput(next); inputRef.current?.focus();
  }
  async function submit(event: React.FormEvent) {
    event.preventDefault(); if (!valid || loading) return; resetResult();
    const controller = new AbortController(); request.current = controller; setLoading(true);
    const timer = window.setTimeout(() => controller.abort(), 15000);
    try {const value = await translate(input,direction,controller.signal); if (request.current === controller) setResult(value);}
    catch (e) {if (request.current === controller) setError(controller.signal.aborted ? 'La consulta tardó demasiado. Intenta nuevamente.' : e instanceof Error ? e.message : 'No se pudo conectar.');}
    finally {window.clearTimeout(timer); if (request.current === controller) setLoading(false);}
  }
  function listen(text: string, isEnglish: boolean) {if (speech.speaking) speech.stop(); else speech.speak(text,isEnglish ? accent : 'es-ES',rate,'');}
  async function copy() {if (!result) return; try {await navigator.clipboard.writeText(result.text); setCopied(true);} catch {setError('No se pudo copiar automáticamente. Selecciona el texto para copiarlo.');}}
  return <Layout title="Traductor" description="Traduce y escucha palabras y frases en inglés.">
    <main className={styles.page}>
      <header className={styles.header}><p className="learning-kicker">Herramientas ELP</p><h1>Traductor</h1><p>Traduce palabras y frases. Escucha cómo suenan.</p></header>
      <form className={styles.translator} onSubmit={submit}>
        <div className={styles.languages}>
          <span className={styles.language}>{source}</span>
          <button type="button" className={styles.iconButton} title="Intercambiar idiomas" aria-label="Intercambiar idiomas" onClick={swap}><Icon name="swap"/></button>
          <span className={styles.language}>{target}</span>
        </div>
        <div className={styles.panels}>
          <section className={styles.sourcePanel}>
            <label className={styles.srOnly} htmlFor="translation-input">Texto en {source}</label>
            <div className={styles.editor}><textarea ref={inputRef} id="translation-input" rows={6} value={input} onChange={e=>{resetResult();setInput(e.target.value);}} placeholder="Escribe o pega texto…" aria-describedby="translation-limit" lang={direction === 'es-en' ? 'es' : 'en'}/>
            {input && <button type="button" className={styles.clearButton} aria-label="Borrar texto" title="Borrar texto" onClick={()=>{resetResult();setInput('');inputRef.current?.focus();}}><Icon name="clear"/></button>}</div>
            <div className={styles.panelActions}><button type="button" className={styles.iconButton} disabled={!speech.supported || !input.trim()} aria-label="Escuchar texto original o detener audio" title="Escuchar texto original" onClick={()=>listen(input,direction === 'en-es')}><Icon name={speech.speaking?'stop':'audio'}/></button><span id="translation-limit" className={bytes>500?styles.overLimit:styles.counter}>{bytes}/500 bytes</span></div>
          </section>
          <section className={styles.targetPanel} aria-label={'Traducción en '+target}>
            <div className={styles.output} aria-live="polite" aria-busy={loading} lang={direction === 'es-en' ? 'en' : 'es'}>{loading ? 'Traduciendo…' : result?.text || <span className={styles.placeholder}>Traducción</span>}</div>
            <div className={styles.panelActions}><button type="button" className={styles.iconButton} disabled={!speech.supported || !result?.text} aria-label="Escuchar traducción o detener audio" title="Escuchar traducción" onClick={()=>listen(result?.text || '',direction === 'es-en')}><Icon name={speech.speaking?'stop':'audio'}/></button><button type="button" className={styles.iconButton} disabled={!result} aria-label="Copiar traducción" title="Copiar traducción" onClick={copy}><Icon name="copy"/></button><span role="status" className={styles.counter}>{copied?'Copiado':''}</span></div>
          </section>
        </div>
        <div className={styles.footer}><span className={bytes>500?styles.overLimit:styles.counter}>{bytes>500?'Reduce el texto a 500 bytes.':'Español e inglés · Traducción de texto'}</span><button type="submit" className="button button--primary" disabled={!valid||loading}>{loading?'Traduciendo…':'Traducir'}</button></div>
        {error && <p role="alert" className={styles.error}>{error}</p>}
      </form>
      <section className={styles.pronunciation}><div><h2>Pronunciación en inglés</h2><p lang="en">{english.trim() || '—'}</p>{english.trim() && <p className={styles.counter}>{result?.phonetics.length?'IPA: '+result.phonetics.join(' · '):'IPA no disponible para esta consulta. Puedes escuchar el texto.'}</p>}</div>
        <div className={styles.settings}><label>Acento<select value={accent} onChange={e=>setAccent(e.target.value)}><option value="en-US">Estados Unidos</option><option value="en-GB">Reino Unido</option></select></label><label>Velocidad<select value={rate} onChange={e=>setRate(Number(e.target.value))}><option value={.65}>0.65×</option><option value={.8}>0.8×</option><option value={1}>1×</option></select></label><button type="button" className={styles.iconButton} disabled={!speech.supported||!english.trim()} aria-label="Escuchar inglés o detener audio" onClick={()=>listen(english,true)}><Icon name={speech.speaking?'stop':'audio'}/></button></div>
        {speech.error && <p role="status">{speech.error}</p>}
      </section>
      <p className={styles.privacy}>Traducción: MyMemory · IPA: Free Dictionary API · Audio del navegador. El texto se envía a servicios externos solo al traducir. No introduzcas datos privados. Requiere conexión y está sujeto a límites del servicio.</p>
    </main>
  </Layout>;
}
