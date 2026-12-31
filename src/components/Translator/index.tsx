import {translate as t} from '@docusaurus/Translate';
import React from 'react';
import Layout from '@theme/Layout';
import Icon from './Icon';
import PronunciationPanel from './PronunciationPanel';
import {useTranslator} from './useTranslator';
import styles from './styles.module.css';

export default function Translator() {
  const {online, input, setInput, direction, result, loading, error, rate, setRate, accent, setAccent, copied, speech, inputRef, bytes, valid, source, target, english, resetResult, swap, submit, listen, copy} = useTranslator();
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
      <PronunciationPanel english={english} result={result} accent={accent} setAccent={setAccent} rate={rate} setRate={setRate} speechSupported={speech.supported} speaking={speech.speaking} speechError={speech.error} listen={listen} />
      <p className={styles.privacy}>{t({id:"translator.privacy",message:"Traducción: MyMemory · IPA: Free Dictionary API · Audio del navegador. El texto se envía a servicios externos solo al traducir. No introduzcas datos privados. Requiere conexión y está sujeto a límites del servicio."})}</p>
    </main>
  </Layout>;
}
