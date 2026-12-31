import {useEffect,useRef,useState} from 'react';
import {translate} from '@docusaurus/Translate';
import {colors,readHighlights,updateHighlights,overlaps,STORAGE_KEY,type Highlight,type Color} from './model';
import {capture,restore} from './dom';

type Registry = {set(name:string,value:unknown):unknown;delete(name:string):unknown};
function api(){
  if(typeof window==='undefined')return null;
  const css=window.CSS as typeof CSS & {highlights?:Registry};
  const Ctor=(window as unknown as {Highlight?:new (...ranges:Range[])=>unknown}).Highlight;
  return css?.highlights && Ctor ? {registry:css.highlights,Ctor}:null;
}
export function useHighlights(lessonKey:string){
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
  return {root,items,selection,setSelection,ready,supported,error,missing,save,add};
}
