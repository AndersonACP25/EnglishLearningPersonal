import React from 'react';
import Layout from '@theme/Layout';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {groups,completeSelection,toggle,validSelection,percentage,formatSize,updateAvailable,sameSelection,type Language} from './model';
import {labels,groupLabels} from './labels';
import {useOffline} from './useOffline';
import styles from './styles.module.css';

export default function Offline(){
  const {i18n:{currentLocale}}=useDocusaurusContext();
  const locale:Language=currentLocale==='en'?'en':'es';
  const t=labels(),names=groupLabels(),state=useOffline(locale);
  const {selection,setSelection,pack,estimate,progress,busy,online,available,loading,estimating,error,notice}=state;
  const isUpdate=updateAvailable(pack,estimate);
  const same=!!pack&&sameSelection(pack.selection,selection);
  const lowSpace=!!estimate&&state.storage?.free!=null&&state.storage.free<estimate.bytes;
  const size=(bytes:number)=>formatSize(bytes,locale);
  const languageName=(lang:Language)=>lang==='en'?t.english:t.spanish;
  return <Layout title={t.title} description={t.intro}>
    <main className={styles.page}>
      <header className="learning-hero"><p className="learning-kicker">Offline Learning · ELP</p><h1>{t.title}</h1><p>{t.intro}</p></header>
      <div className={styles.alerts}>
      {loading&&<p role="status">{t.waiting}</p>}
      {!loading&&!available&&<p role="status" className="alert alert--warning">{t.unsupported}</p>}
      {!online&&<p role="status" className="alert alert--warning">{t.network}</p>}
      {error&&<div role="alert" className="alert alert--danger">{t.failed} <details><summary>{locale==='en'?'Technical details':'Detalles técnicos'}</summary><p>{error}</p></details> <button className="button button--secondary button--sm" disabled={busy} onClick={()=>void state.refresh()}>{t.retry}</button></div>}
      {notice&&<p role="status" className="alert alert--success">{t[notice]}</p>}
      </div>
      <div className={styles.grid}>
        <section className={styles.panel}>
          <fieldset disabled={busy||loading||!available}>
            <legend>{t.languages}</legend>
            <div className={styles.languages}>{(['es','en'] as const).map(lang=><label className={styles.choice} key={lang}><input type="checkbox" checked={selection.languages.includes(lang)} onChange={e=>setSelection({...selection,languages:toggle(selection.languages,lang,e.target.checked)})}/>{languageName(lang)}</label>)}</div>
          </fieldset>
          <fieldset disabled={busy||loading||!available}>
            <legend>{t.blocks}</legend>
            <button type="button" className="button button--secondary button--outline button--sm" onClick={()=>setSelection(selection.groups.length===groups.length?{...selection,groups:[]}:completeSelection(selection.languages))}>{selection.groups.length===groups.length?t.none:t.all}</button>
            <div className={styles.choices}>{groups.map(group=><label key={group} className={styles.choice}><input type="checkbox" checked={selection.groups.includes(group)} onChange={e=>setSelection({...selection,groups:toggle(selection.groups,group,e.target.checked)})}/><span>{names[group]}{group==='tools'&&<small>{t.toolsNote}</small>}</span></label>)}</div>
          </fieldset>
        </section>
        <section className={styles.panel}>
          <h2>{t.estimate}</h2>
          <div className={styles.total} data-testid="offline-estimate">{estimating?t.estimating:estimate?size(estimate.bytes):t.unknown}</div>
          {estimate&&<p>{t.resources}: {estimate.resources}</p>}
          {!validSelection(selection)&&<p>{t.choose}</p>}
          {busy&&progress&&<div role="status"><p>{t.progress} {percentage(progress)}%</p><progress aria-label={t.progress} value={progress.done} max={progress.total}/><small>{progress.done}/{progress.total} · {size(progress.bytes)} / {size(progress.totalBytes)}</small></div>}
          {busy&&!progress&&<p role="status">{t.waiting}</p>}
          {busy&&<button type="button" className="button button--outline button--secondary button--block" data-testid="offline-cancel" disabled={state.cancelling||!progress} onClick={()=>void state.cancel()}>{state.cancelling?t.cancelling:t.cancel}</button>}
          {lowSpace&&<p role="status" className="alert alert--warning">{t.lowSpace}</p>}
          <button className="button button--primary button--block" data-testid="offline-download" disabled={!available||loading||busy||!online||!estimate||estimating||!validSelection(selection)} onClick={()=>{if(!pack||window.confirm(t.confirmReplace))void state.download();}}>{pack?(isUpdate&&same?t.updating:t.replace):t.download}</button>
          <p className={styles.note}>{t.note}</p>
          <hr/>
          <h2>{t.savedSelection}</h2>
          {pack?<div data-testid="offline-pack"><strong className={styles.saved}>{t.installed}</strong>{estimate&&<p role="status">{isUpdate?t.update:t.current}</p>}<p>{t.version}: <code>{pack.version.slice(0,8)}</code></p>{pack.downloadedAt&&<p>{t.date}: {new Date(pack.downloadedAt).toLocaleString(locale)}</p>}<button type="button" className="button button--secondary button--outline button--sm" disabled={busy||loading} onClick={()=>setSelection(pack.selection)}>{t.useSaved}</button><p>{pack.selection.languages.map(languageName).join(' · ')} · {size(pack.bytes)}</p><ul>{pack.selection.groups.map(group=><li key={group}>{names[group]}</li>)}</ul><button className="button button--outline button--danger button--block" disabled={busy||loading} onClick={()=>{if(window.confirm(t.confirm))void state.remove();}}>{t.remove}</button></div>:<p data-testid="offline-empty">{t.empty}</p>}
          <hr/><h2>{t.storage}</h2>
          {state.storage?.usage!=null&&<p>{t.usage}: {size(state.storage.usage)}</p>}
          {state.storage?.free!=null&&<p>{t.free}: {size(state.storage.free)}</p>}
          {state.storage?.persistent===true?<p>{t.persisted}</p>:<button type="button" className="button button--outline button--secondary button--block" disabled={!available||busy||loading} onClick={()=>void state.persist()}>{t.persist}</button>}
        </section>
      </div>
    </main>
  </Layout>;
}
