import {translate as t} from '@docusaurus/Translate';
import React, {useEffect, useRef, useState} from 'react';
import Layout from '@theme/Layout';
import {useConnection} from '../Offline/useConnection';
import {useSpeech} from '../Pronunciation/useSpeech';
import {translate, type Translation} from './translate';
import styles from './styles.module.css';

type Direction = 'es-en' | 'en-es';
type IconName = 'swap' | 'clear' | 'audio' | 'copy' | 'stop';
function Icon({name}: {name: IconName}) {
  const paths: Record<IconName, string> = {swap:'M4 7h15m-4-4 4 4-4 4M20 17H5m4-4-4 4 4 4',clear:'M6 6l12 12M18 6 6 18',audio:'M3 9h4l5-4v14l-5-4H3z M16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14',copy:'M9 9h11v12H9z M5 15H4V3h12v2',stop:'M6 6h12v12H6z'};
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg>;
}
function localizedError(error: unknown): string {
  const message = error instanceof Error ? error.message : '';
  switch (message) {
    case "Escribe entre 1 y 500 bytes de texto.": return t({id:"translator.invalid",message:"Escribe entre 1 y 500 bytes de texto."});
    case "El servicio de traducción no está disponible.": return t({id:"translator.unavailable",message:"El servicio de traducción no está disponible."});
    case "No se pudo traducir. Es posible que se haya alcanzado el límite del servicio.": return t({id:"translator.quota",message:"No se pudo traducir. Es posible que se haya alcanzado el límite del servicio."});
    default: return t({id:"translator.connection",message:"No se pudo conectar."});
  }
}
export default function Translator() {
  const online=useConnection();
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
  const source = direction === 'es-en' ? t({id:"translator.spanish",message:"Español"}) : t({id:"translator.english",message:"Inglés"});
  const target = direction === 'es-en' ? t({id:"translator.english",message:"Inglés"}) : t({id:"translator.spanish",message:"Español"});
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
    event.preventDefault(); if (!valid || loading || !online) return; resetResult();
    const controller = new AbortController(); request.current = controller; setLoading(true);
    const timer = window.setTimeout(() => controller.abort(), 15000);
    try {const value = await translate(input,direction,controller.signal); if (request.current === controller) setResult(value);}
    catch (e) {if (request.current === controller) setError(controller.signal.aborted ? t({id:"translator.timeout",message:"La consulta tardó demasiado. Intenta nuevamente."}) : localizedError(e));}
    finally {window.clearTimeout(timer); if (request.current === controller) setLoading(false);}
  }
  function listen(text: string, isEnglish: boolean) {if (speech.speaking) speech.stop(); else speech.speak(text,isEnglish ? accent : 'es-ES',rate,'');}
  async function copy() {if (!result) return; try {await navigator.clipboard.writeText(result.text); setCopied(true);} catch {setError(t({id:"translator.copyError",message:"No se pudo copiar automáticamente. Selecciona el texto para copiarlo."}));}}
  return <Layout title={t({id:"translator.title",message:"Traductor"})} description={t({id:"translator.description",message:"Traduce y escucha palabras y frases en inglés."})}>
    <main className={styles.page}>
      <header className={styles.header}><p className="learning-kicker">{t({id:"translator.kicker",message:"Herramientas ELP"})}</p><h1>{t({id:"translator.title",message:"Traductor"})}</h1><p>{t({id:"translator.intro",message:"Traduce palabras y frases. Escucha cómo suenan."})}</p></header>
      {!online&&<p role="status" className="alert alert--warning" data-testid="translator-offline">{t({id:'connection.translator',message:'La traducción requiere Internet. Puedes conservar el texto y volver a intentarlo al reconectar.'})}</p>}
      <form className={styles.translator} onSubmit={submit}>
        <div className={styles.languages}>
          <span className={styles.language}>{source}</span>
          <button type="button" className={styles.iconButton} title={t({id:"translator.swap",message:"Intercambiar idiomas"})} aria-label={t({id:"translator.swap",message:"Intercambiar idiomas"})} onClick={swap}><Icon name="swap"/></button>
          <span className={styles.language}>{target}</span>
        </div>
        <div className={styles.panels}>
          <section className={styles.sourcePanel}>
            <label className={styles.srOnly} htmlFor="translation-input">{t({id:"translator.source",message:"Texto en {language}"}, {language:source})}</label>
            <div className={styles.editor}><textarea ref={inputRef} id="translation-input" rows={6} value={input} onChange={e=>{resetResult();setInput(e.target.value);}} placeholder={t({id:"translator.placeholder",message:"Escribe o pega texto…"})} aria-describedby="translation-limit" lang={direction === 'es-en' ? 'es' : 'en'}/>
            {input && <button type="button" className={styles.clearButton} aria-label={t({id:"translator.clear",message:"Borrar texto"})} title={t({id:"translator.clear",message:"Borrar texto"})} onClick={()=>{resetResult();setInput('');inputRef.current?.focus();}}><Icon name="clear"/></button>}</div>
            <div className={styles.panelActions}><button type="button" className={styles.iconButton} disabled={!speech.supported || !input.trim()} aria-label={t({id:"translator.listenSourceStop",message:"Escuchar texto original o detener audio"})} title={t({id:"translator.listenSource",message:"Escuchar texto original"})} onClick={()=>listen(input,direction === 'en-es')}><Icon name={speech.speaking?'stop':'audio'}/></button><span id="translation-limit" className={bytes>500?styles.overLimit:styles.counter}>{bytes}/500 bytes</span></div>
          </section>
          <section className={styles.targetPanel} aria-label={t({id:"translator.target",message:"Traducción en {language}"}, {language:target})}>
            <div className={styles.output} aria-live="polite" aria-busy={loading} lang={direction === 'es-en' ? 'en' : 'es'}>{loading ? t({id:"translator.loading",message:"Traduciendo…"}) : result?.text || <span className={styles.placeholder}>{t({id:"translator.output",message:"Traducción"})}</span>}</div>
            <div className={styles.panelActions}><button type="button" className={styles.iconButton} disabled={!speech.supported || !result?.text} aria-label={t({id:"translator.listenTargetStop",message:"Escuchar traducción o detener audio"})} title={t({id:"translator.listenTarget",message:"Escuchar traducción"})} onClick={()=>listen(result?.text || '',direction === 'es-en')}><Icon name={speech.speaking?'stop':'audio'}/></button><button type="button" className={styles.iconButton} disabled={!result} aria-label={t({id:"translator.copy",message:"Copiar traducción"})} title={t({id:"translator.copy",message:"Copiar traducción"})} onClick={copy}><Icon name="copy"/></button><span role="status" className={styles.counter}>{copied?t({id:"translator.copied",message:"Copiado"}):''}</span></div>
          </section>
        </div>
        <div className={styles.footer}><span className={bytes>500?styles.overLimit:styles.counter}>{bytes>500?t({id:"translator.limit",message:"Reduce el texto a 500 bytes."}):t({id:"translator.direction",message:"Español e inglés · Traducción de texto"})}</span><button type="submit" className="button button--primary" disabled={!valid||loading||!online}>{loading?t({id:"translator.loading",message:"Traduciendo…"}):t({id:"translator.submit",message:"Traducir"})}</button></div>
        {error && <p role="alert" className={styles.error}>{error}</p>}
      </form>
      <section className={styles.pronunciation}><div><h2>{t({id:"translator.pronunciation",message:"Pronunciación en inglés"})}</h2><p lang="en">{english.trim() || '—'}</p>{english.trim() && <p className={styles.counter}>{result?.phonetics.length?'IPA: '+result.phonetics.join(' · '):t({id:"translator.noIPA",message:"IPA no disponible para esta consulta. Puedes escuchar el texto."})}</p>}</div>
        <div className={styles.settings}><label>{t({id:"audio.accent",message:"Acento"})}<select value={accent} onChange={e=>setAccent(e.target.value)}><option value="en-US">{t({id:"audio.us",message:"Estados Unidos"})}</option><option value="en-GB">{t({id:"audio.uk",message:"Reino Unido"})}</option></select></label><label>{t({id:"audio.rate",message:"Velocidad"})}<select value={rate} onChange={e=>setRate(Number(e.target.value))}><option value={.65}>0.65×</option><option value={.8}>0.8×</option><option value={1}>1×</option></select></label><button type="button" className={styles.iconButton} disabled={!speech.supported||!english.trim()} aria-label={t({id:"translator.listenEnglish",message:"Escuchar inglés o detener audio"})} onClick={()=>listen(english,true)}><Icon name={speech.speaking?'stop':'audio'}/></button></div>
        {speech.error && <p role="status">{speech.error}</p>}
      </section>
      <p className={styles.privacy}>{t({id:"translator.privacy",message:"Traducción: MyMemory · IPA: Free Dictionary API · Audio del navegador. El texto se envía a servicios externos solo al traducir. No introduzcas datos privados. Requiere conexión y está sujeto a límites del servicio."})}</p>
    </main>
  </Layout>;
}
