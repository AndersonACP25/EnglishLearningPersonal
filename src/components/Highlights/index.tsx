import React,{useEffect,useRef,useState,type ReactNode} from 'react';
import {translate} from '@docusaurus/Translate';
import {colors,readHighlights,updateHighlights,overlaps,STORAGE_KEY,type Highlight,type Color} from './model';
import {capture,restore} from './dom';
import styles from './styles.module.css';

type Registry = {set(name:string,value:unknown):unknown;delete(name:string):unknown};
function api(){
  if(typeof window==='undefined')return null;
  const css=window.CSS as typeof CSS & {highlights?:Registry};
  const Ctor=(window as unknown as {Highlight?:new (...ranges:Range[])=>unknown}).Highlight;
  return css?.highlights && Ctor ? {registry:css.highlights,Ctor}:null;
}
const labels=()=>({yellow:translate({id:'highlight.yellow',message:"Amarillo"}),green:translate({id:'highlight.green',message:"Verde"}),blue:translate({id:'highlight.blue',message:"Azul"}),pink:translate({id:'highlight.pink',message:"Rosa"})});
export default function Highlights({lessonKey,children,tools,expanded}:{lessonKey:string;children:ReactNode;tools?:ReactNode;expanded?:boolean}){
  const root=useRef<HTMLDivElement>(null);
  const [items,setItems]=useState<Highlight[]>([]);
  const [selection,setSelection]=useState<ReturnType<typeof capture>>(null);
  const [ready,setReady]=useState(false);
  const [supported,setSupported]=useState(false);
  const [error,setError]=useState('');
  const [missing,setMissing]=useState<string[]>([]);
  useEffect(()=>{
    setReady(false);setSelection(null);setError('');
    setSupported(Boolean(api()));
    try {setItems(readHighlights(localStorage.getItem(STORAGE_KEY),lessonKey));}
    catch {setItems([]);setError(translate({id:'highlight.error',message:"No se pudo guardar el resaltado en este dispositivo."}));}
    setReady(true);
    function sync(event:StorageEvent){if(event.key===STORAGE_KEY||event.key===null)setItems(readHighlights(event.newValue,lessonKey));}
    window.addEventListener('storage',sync);
    return ()=>window.removeEventListener('storage',sync);
  },[lessonKey]);
  useEffect(()=>{
    function select(){
      setSelection(root.current ? capture(root.current,window.getSelection()) : null);
      setError('');
    }
    document.addEventListener('selectionchange',select);
    // A reader can select server-rendered text before hydration finishes.
    if (window.getSelection()?.rangeCount) select();
    return ()=>document.removeEventListener('selectionchange',select);
  },[lessonKey]);
  useEffect(()=>{
    if(!ready||!root.current)return;
    const el=root.current;
    const draw=()=>{
      const engine=api();
      const ranges=items.map(item=>({item,range:restore(el,item)}));
      setMissing(ranges.filter(x=>!x.range).map(x=>x.item.id));
      if(engine)for(const color of colors){
        engine.registry.set('elp-'+color,new engine.Ctor(...ranges.filter(x=>x.item.color===color&&x.range).map(x=>x.range!)));
      }
    };
    draw();
    const observer=new MutationObserver(draw);
    observer.observe(el,{subtree:true,childList:true,characterData:true});
    return ()=>{observer.disconnect();const engine=api();if(engine)for(const color of colors)engine.registry.delete('elp-'+color);};
  },[items,ready,lessonKey]);
  function save(next:Highlight[]){
    try {localStorage.setItem(STORAGE_KEY,updateHighlights(localStorage.getItem(STORAGE_KEY),lessonKey,next));setItems(next);setError('');return true;}
    catch {setError(translate({id:'highlight.error',message:"No se pudo guardar el resaltado en este dispositivo."}));return false;}
  }
  function add(color:Color){
    if(!selection)return;
    if(items.length>=100){setError(translate({id:'highlight.limit',message:"Máximo de 100 resaltados por lección."}));return;}
    if(items.some(item=>overlaps(item,selection))){setError(translate({id:'highlight.invalid',message:"Selecciona texto de un solo párrafo o elemento de lista, sin superponer resaltados."}));return;}
    const id = Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
    if (!save([...items,{...selection,color,id}])) return;
    window.getSelection()?.removeAllRanges();setSelection(null);
  }
  return <>
    {ready && supported && selection && <Palette add={add} error={error} dismiss={() => setSelection(null)}/>}
    <div id="lesson-options" hidden={expanded === false}>
    {tools}
    <section className={styles.panel} aria-label={translate({id:'highlight.title',message:"Resaltados"})} data-highlight-ui>
      <details>
        <summary className={styles.summary}><span className={styles.heading}><span className={styles.markIcon} aria-hidden="true"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="m14 4 6 6-9 9H5v-6z"/><path d="m11 7 6 6M4 21h16"/></svg></span>{translate({id:'highlight.title',message:"Resaltados"})}</span><span className={styles.counter}>{items.length === 1 ? translate({id:"highlight.count.one",message:"{count} resaltado"}, {count:items.length}) : translate({id:"highlight.count.other",message:"{count} resaltados"}, {count:items.length})}</span></summary>
        <div className={styles.body}>
        <p>{translate({id:'highlight.help',message:"Selecciona texto de un párrafo o lista y elige un color. Los resaltados se guardan en este navegador."})}</p>
        {ready&&!supported&&<p role="status">{translate({id:'highlight.unsupported',message:"Este navegador no admite el resaltado visual. Puedes consultar y eliminar las selecciones guardadas."})}</p>}
        <div className={styles.colors}>
          {colors.map(color=><button key={color} type="button" className={styles[color]} disabled={!ready||!supported||!selection} onPointerDown={event=>event.preventDefault()} onClick={()=>add(color)}><span className={styles.swatch} aria-hidden="true"/>{labels()[color]}</button>)}
        </div>
        {items.length ? <ul className={styles.list}>{items.map(item=><li key={item.id}><span className={styles.quote+' '+styles[item.color]}>{item.quote}</span>{missing.includes(item.id)&&<small>{translate({id:'highlight.missing',message:"Texto no localizado en esta versión."})}</small>}<button type="button" className={styles.remove} onClick={()=>save(items.filter(h=>h.id!==item.id))}>{translate({id:'highlight.remove',message:"Eliminar"})}</button></li>)}</ul>:<p className={styles.empty}>{translate({id:'highlight.empty',message:"Aún no hay resaltados."})}</p>}
        {items.length>0&&<button type="button" className={styles.clear} onClick={()=>{if(window.confirm(translate({id:'highlight.confirm',message:"¿Eliminar todos los resaltados de esta lección?"})))save([]);}}>{translate({id:'highlight.clear',message:"Eliminar todos"})}</button>}
        {error&&<p role="alert">{error}</p>}
      </div>
      </details>
    </section>
    </div>
    <div ref={root}>{children}</div>
  </>;
}

function Palette({add, dismiss, error}: {add: (color: Color) => void; dismiss: () => void; error: string}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function position() {
      const node = ref.current;
      const selection = window.getSelection();
      if (!node || !selection?.rangeCount) return;
      const rect = selection.getRangeAt(0).getBoundingClientRect();
      node.style.visibility = rect.bottom < 0 || rect.top > innerHeight ? 'hidden' : 'visible';
      const x = rect.left + (rect.width - node.offsetWidth) / 2;
      node.style.left = Math.max(8, Math.min(x, innerWidth - node.offsetWidth - 8)) + 'px';
      const above = rect.top - node.offsetHeight - 12;
      node.style.top = (above > 68 ? above : Math.min(rect.bottom + 12, innerHeight - node.offsetHeight - 8)) + 'px';
    }
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') dismiss();
    }
    position();
    window.addEventListener('scroll', position, true);
    window.addEventListener('resize', position);
    document.addEventListener('keydown', escape);
    return () => {
      window.removeEventListener('scroll', position, true);
      window.removeEventListener('resize', position);
      document.removeEventListener('keydown', escape);
    };
  }, [dismiss]);
  return <div ref={ref} className={styles.palette} data-testid="highlight-palette" role="group"
    aria-label={translate({id:'highlight.title',message:'Resaltados'})}
    onPointerDown={event => event.preventDefault()}>
    {colors.map(color => <button key={color} type="button" className={styles[color]}
      aria-label={labels()[color]} title={labels()[color]} onClick={() => add(color)}>
      <span className={styles.swatch}/>
    </button>)}
    <button type="button" aria-label={translate({id:'reader.close',message:'Cerrar paleta'})} onClick={dismiss}>×</button>
    {error && <small role="alert">{error}</small>}
  </div>;
}
