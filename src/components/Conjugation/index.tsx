import {translate as t} from '@docusaurus/Translate';
import React, {useId, useMemo, useState} from 'react';
import {usePluginData} from '@docusaurus/useGlobalData';
import {useSpeech} from '../Pronunciation/useSpeech';
import {buildVerbs, conjugate, groups, aspects, type Person, type SentenceType} from './model';
import styles from './styles.module.css';

type Deck = {verbs?: Array<{english:string; spanish:string; forms?:string[]}>};
const people: Person[] = ['I','You','He','She','It','We','They'];
const sentenceTypes: {value: SentenceType; label: string}[] = [
  {value:'affirmative',label:t({id:"conjugation.affirmative",message:"Afirmativa"})},
  {value:'negative',label:t({id:"conjugation.negative",message:"Negativa"})},
  {value:'question',label:t({id:"conjugation.question",message:"Interrogativa"})}
];

function localizedNote(base: string, fallback: string): string {
  switch (base) {
    case 'be': return t({id:"conjugation.note.be",message:"Las formas continuas de be suelen describir conducta temporal. Se usa careful como complemento."});
    case 'have': return t({id:"conjugation.note.have",message:"El continuo es natural con actividades como have lunch, no normalmente con posesión. Se usa lunch como complemento."});
    case 'know': return t({id:"conjugation.note.know",message:"Know suele evitar formas continuas cuando expresa conocimiento."});
    case 'cost': return t({id:"conjugation.note.cost",message:"Cost en el sentido de tener un precio normalmente no se usa en continuo."});
    case 'mean': return t({id:"conjugation.note.mean",message:"Mean normalmente evita el continuo en el sentido de significar."});
    case 'understand': return t({id:"conjugation.note.understand",message:"Understand suele preferir formas simples en su sentido de estado mental."});
    default: return fallback;
  }
}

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
      setStatus(t({id:"conjugation.copied",message:"Texto copiado."}));
    } catch {
      setStatus(t({id:"conjugation.copyError",message:"No se pudo copiar automáticamente. Selecciona el texto y cópialo manualmente."}));
    }
  }
  return (
    <section className={styles.panel} aria-labelledby={id+'-title'}>
      <h3 id={id+'-title'}>{t({id:"conjugation.title",message:"Comparador de conjugaciones"})}</h3>
      <p className={styles.intro}>{verbs.length === 1 ? t({id:"conjugation.count.one",message:"{count} verbo disponible · Cambia las opciones para comparar estructuras."}, {count:verbs.length}) : t({id:"conjugation.count.other",message:"{count} verbos disponibles · Cambia las opciones para comparar estructuras."}, {count:verbs.length})}</p>
      {!data?.verbs?.length && <p role="status">{t({id:"conjugation.noDeck",message:"No se ha cargado el catálogo irregular. Los verbos regulares siguen disponibles."})}</p>}
      <div className={styles.controls}>
        <label htmlFor={id+'-verb'}>{t({id:"conjugation.verb",message:"Verbo"})}<select id={id+'-verb'} value={verb.base} onChange={e=>change(()=>setSelected(e.target.value))}>
          {verbs.map(item=><option key={item.base} value={item.base}>{item.base} — {item.spanish}</option>)}
        </select></label>
        <label htmlFor={id+'-person'}>{t({id:"conjugation.person",message:"Pronombre"})}<select id={id+'-person'} value={person} onChange={e=>change(()=>setPerson(e.target.value as Person))}>
          {people.map(item=><option key={item}>{item}</option>)}
        </select></label>
        <label htmlFor={id+'-type'}>{t({id:"conjugation.type",message:"Tipo de oración"})}<select id={id+'-type'} value={type} onChange={e=>change(()=>setType(e.target.value as SentenceType))}>
          {sentenceTypes.map(item=><option key={item.value} value={item.value}>{item.label}</option>)}
        </select></label>
        <label htmlFor={id+'-filter'}>{t({id:"conjugation.tense",message:"Tiempo"})}<select id={id+'-filter'} value={filter} onChange={e=>change(()=>setFilter(e.target.value))}>
          <option value="all">{t({id:"conjugation.all",message:"Todos"})}</option>{groups.map(group=><option key={group}>{group}</option>)}
        </select></label>
      </div>
      <div className={styles.forms}>
        {[['V1',verb.base],['V2',verb.past],['V3',verb.participle],['V-s',verb.third],['V-ing',verb.ing]].map(([label,value])=><div key={label} className={styles.form}><small>{label}</small><strong lang="en">{verb.base==='be'&&label==='V2'?'was / were':value}</strong></div>)}
      </div>
      {verb.variants && <p className={styles.note}>{t({id:"conjugation.variants",message:"Variantes del catálogo: {variants}. Se utiliza la primera forma para los ejemplos."}, {variants:verb.variants})}</p>}
      {verb.note && <p className={styles.note}>{localizedNote(verb.base,verb.note)}</p>}
      <p className={styles.note}>{t({id:"conjugation.disclaimer",message:"Ejemplos de estructura gramatical; algunos verbos y sujetos requieren un contexto específico para sonar naturales. Las negativas se muestran sin contracciones."})}</p>
      <div className={styles.groups}>
        {displayed.map(({group,i})=><section key={group} className={styles.group} aria-label={group+' Tenses'}>
          <h4>{group} Tenses</h4>
          {aspects.map((aspect,j)=>{
            const sentence = forms[i*4+j];
            return <div className={styles.result} key={aspect}>
              <div className={styles.resultText}><small>{group} {aspect}</small><strong lang="en">{sentence}</strong></div>
              <div className={styles.actions}>
                <button type="button" className="button button--outline button--primary button--sm" disabled={!speech.supported} onClick={()=>speech.speak(sentence,'en-US',.8,'')} aria-label={t({id:"conjugation.listenTense",message:"Escuchar {tense}"}, {tense:group+' '+aspect})}>{t({id:"conjugation.listen",message:"Escuchar"})}</button>
                <button type="button" className="button button--outline button--secondary button--sm" onClick={()=>void copy(sentence)} aria-label={t({id:"conjugation.copyTense",message:"Copiar {tense}"}, {tense:group+' '+aspect})}>{t({id:"conjugation.copy",message:"Copiar"})}</button>
              </div>
            </div>;
          })}
        </section>)}
      </div>
      <div className={styles.footer}>
        <button type="button" className="button button--primary button--sm" onClick={()=>void copy(displayed.flatMap(({group,i})=>aspects.map((aspect,j)=>group+' '+aspect+': '+forms[i*4+j])).join('\n'))}>{t({id:"conjugation.copyAll",message:"Copiar comparación"})}</button>
        <button type="button" className="button button--outline button--secondary button--sm" disabled={!speech.speaking} onClick={speech.stop}>{t({id:"conjugation.stop",message:"Detener audio"})}</button>
        <button type="button" className="button button--outline button--secondary button--sm" onClick={()=>change(()=>{setSelected('write');setPerson('I');setType('affirmative');setFilter('all');})}>{t({id:"conjugation.reset",message:"Restablecer"})}</button>
      </div>
      <p role="status" aria-live="polite" className={styles.note}>{status || speech.error || (!speech.supported?t({id:"conjugation.noAudio",message:"Audio no disponible en este navegador."}):'')}</p>
    </section>
  );
}
