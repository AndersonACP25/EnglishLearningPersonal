import React from 'react';
import {translate} from '@docusaurus/Translate';
import {colors,type Color,type Highlight} from './model';
import {labels} from './labels';
import styles from './styles.module.css';

type Props = {
  items: Highlight[];
  ready: boolean;
  supported: boolean;
  hasSelection: boolean;
  missing: string[];
  error: string;
  save: (next: Highlight[]) => boolean;
  add: (color: Color) => void;
};

export default function HighlightsPanel({items,ready,supported,hasSelection,missing,error,save,add}:Props){
  return (
    <section className={styles.panel} aria-label={translate({id:'highlight.title',message:"Resaltados"})} data-highlight-ui>
      <details>
        <summary className={styles.summary}><span className={styles.heading}><span className={styles.markIcon} aria-hidden="true"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="m14 4 6 6-9 9H5v-6z"/><path d="m11 7 6 6M4 21h16"/></svg></span>{translate({id:'highlight.title',message:"Resaltados"})}</span><span className={styles.counter}>{items.length === 1 ? translate({id:"highlight.count.one",message:"{count} resaltado"}, {count:items.length}) : translate({id:"highlight.count.other",message:"{count} resaltados"}, {count:items.length})}</span></summary>
        <div className={styles.body}>
        <p>{translate({id:'highlight.help',message:"Selecciona texto de un párrafo o lista y elige un color. Los resaltados se guardan en este navegador."})}</p>
        {ready&&!supported&&<p role="status">{translate({id:'highlight.unsupported',message:"Este navegador no admite el resaltado visual. Puedes consultar y eliminar las selecciones guardadas."})}</p>}
        <div className={styles.colors}>
          {colors.map(color=><button key={color} type="button" className={styles[color]} disabled={!ready||!supported||!hasSelection} onPointerDown={event=>event.preventDefault()} onClick={()=>add(color)}><span className={styles.swatch} aria-hidden="true"/>{labels()[color]}</button>)}
        </div>
        {items.length ? <ul className={styles.list}>{items.map(item=><li key={item.id}><span className={styles.quote+' '+styles[item.color]}>{item.quote}</span>{missing.includes(item.id)&&<small>{translate({id:'highlight.missing',message:"Texto no localizado en esta versión."})}</small>}<button type="button" className={styles.remove} onClick={()=>save(items.filter(h=>h.id!==item.id))}>{translate({id:'highlight.remove',message:"Eliminar"})}</button></li>)}</ul>:<p className={styles.empty}>{translate({id:'highlight.empty',message:"Aún no hay resaltados."})}</p>}
        {items.length>0&&<button type="button" className={styles.clear} onClick={()=>{if(window.confirm(translate({id:'highlight.confirm',message:"¿Eliminar todos los resaltados de esta lección?"})))save([]);}}>{translate({id:'highlight.clear',message:"Eliminar todos"})}</button>}
        {error&&<p role="alert">{error}</p>}
      </div>
      </details>
    </section>
  );
}
