import React, {useId, useMemo, useState} from 'react';
import {usePluginData} from '@docusaurus/useGlobalData';
import {useSpeech} from '../Pronunciation/useSpeech';
import {buildVerbs, conjugate, groups, aspects, type Person, type SentenceType} from './model';
import styles from './styles.module.css';

type Deck = {verbs?: Array<{english:string; spanish:string; forms?:string[]}>};
const people: Person[] = ['I','You','He','She','It','We','They'];
const sentenceTypes: {value: SentenceType; label: string}[] = [
  {value:'affirmative',label:'Afirmativa'},
  {value:'negative',label:'Negativa'},
  {value:'question',label:'Interrogativa'}
];

export default function Conjugation() {
  const id = useId();
  const data = usePluginData('elp-flashcards') as Deck | undefined;
  const verbs = useMemo(() => buildVerbs(data?.verbs ?? []), [data?.verbs]);
  const [selected,setSelected] = useState('write');
  const [person,setPerson] = useState<Person>('I');
  const [type,setType] = useState<SentenceType>('affirmative');
  const [filter,setFilter] = useState('all');
  const [status,setStatus] = useState('');
  const speech = useSpeech();
  const verb = verbs.find(item => item.base === selected) ?? verbs[0];
  const forms = conjugate(verb,person,type);
  const displayed = groups.flatMap((group,i) => filter === 'all' || filter === group ? [{group,i}] : []);
  function change(action: () => void) {
    speech.stop();
    setStatus('');
    action();
  }
  async function copy(value: string) {
    try {
      if (!navigator.clipboard) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(value);
      setStatus('Texto copiado.');
    } catch {
      setStatus('No se pudo copiar automáticamente. Selecciona el texto y cópialo manualmente.');
    }
  }
  return (
    <section className={styles.panel} aria-labelledby={id+'-title'}>
      <h3 id={id+'-title'}>Comparador de conjugaciones</h3>
      <p className={styles.intro}>{verbs.length} verbos disponibles · Cambia las opciones para comparar estructuras.</p>
      {!data?.verbs?.length && <p role="status">No se ha cargado el catálogo irregular. Los verbos regulares siguen disponibles.</p>}
      <div className={styles.controls}>
        <label htmlFor={id+'-verb'}>Verbo<select id={id+'-verb'} value={verb.base} onChange={e=>change(()=>setSelected(e.target.value))}>
          {verbs.map(item=><option key={item.base} value={item.base}>{item.base} — {item.spanish}</option>)}
        </select></label>
        <label htmlFor={id+'-person'}>Pronombre<select id={id+'-person'} value={person} onChange={e=>change(()=>setPerson(e.target.value as Person))}>
          {people.map(item=><option key={item}>{item}</option>)}
        </select></label>
        <label htmlFor={id+'-type'}>Tipo de oración<select id={id+'-type'} value={type} onChange={e=>change(()=>setType(e.target.value as SentenceType))}>
          {sentenceTypes.map(item=><option key={item.value} value={item.value}>{item.label}</option>)}
        </select></label>
        <label htmlFor={id+'-filter'}>Tiempo<select id={id+'-filter'} value={filter} onChange={e=>change(()=>setFilter(e.target.value))}>
          <option value="all">Todos</option>{groups.map(group=><option key={group}>{group}</option>)}
        </select></label>
      </div>
      <div className={styles.forms}>
        {[['V1',verb.base],['V2',verb.past],['V3',verb.participle],['V-s',verb.third],['V-ing',verb.ing]].map(([label,value])=><div key={label} className={styles.form}><small>{label}</small><strong lang="en">{verb.base==='be'&&label==='V2'?'was / were':value}</strong></div>)}
      </div>
      {verb.variants && <p className={styles.note}>Variantes del catálogo: <span lang="en">{verb.variants}</span>. Se utiliza la primera forma para los ejemplos.</p>}
      {verb.note && <p className={styles.note}>{verb.note}</p>}
      <p className={styles.note}>Ejemplos de estructura gramatical; algunos verbos y sujetos requieren un contexto específico para sonar naturales. Las negativas se muestran sin contracciones.</p>
      <div className={styles.groups}>
        {displayed.map(({group,i})=><section key={group} className={styles.group} aria-label={group+' Tenses'}>
          <h4>{group} Tenses</h4>
          {aspects.map((aspect,j)=>{
            const sentence = forms[i*4+j];
            return <div className={styles.result} key={aspect}>
              <div className={styles.resultText}><small>{group} {aspect}</small><strong lang="en">{sentence}</strong></div>
              <div className={styles.actions}>
                <button type="button" className="button button--outline button--primary button--sm" disabled={!speech.supported} onClick={()=>speech.speak(sentence,'en-US',.8,'')} aria-label={'Escuchar '+group+' '+aspect}>Escuchar</button>
                <button type="button" className="button button--outline button--secondary button--sm" onClick={()=>void copy(sentence)} aria-label={'Copiar '+group+' '+aspect}>Copiar</button>
              </div>
            </div>;
          })}
        </section>)}
      </div>
      <div className={styles.footer}>
        <button type="button" className="button button--primary button--sm" onClick={()=>void copy(displayed.flatMap(({group,i})=>aspects.map((aspect,j)=>group+' '+aspect+': '+forms[i*4+j])).join('\n'))}>Copiar comparación</button>
        <button type="button" className="button button--outline button--secondary button--sm" disabled={!speech.speaking} onClick={speech.stop}>Detener audio</button>
        <button type="button" className="button button--outline button--secondary button--sm" onClick={()=>change(()=>{setSelected('write');setPerson('I');setType('affirmative');setFilter('all');})}>Restablecer</button>
      </div>
      <p role="status" aria-live="polite" className={styles.note}>{status || speech.error || (!speech.supported?'Audio no disponible en este navegador.':'')}</p>
    </section>
  );
}
