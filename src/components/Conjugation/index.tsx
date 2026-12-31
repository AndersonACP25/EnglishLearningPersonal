import {translate as t} from '@docusaurus/Translate';
import React, {useId, useMemo, useState} from 'react';
import {usePluginData} from '@docusaurus/useGlobalData';
import {useSpeech} from '../Pronunciation/useSpeech';
import {buildVerbs, conjugate, groups, aspects, type Person, type SentenceType} from './model';
import {copyText} from '../../utils/clipboard';
import styles from './styles.module.css';

type Deck = {verbs?: Array<{english:string; spanish:string; forms?:string[]}>};
import {localizedNote} from './labels';
import ConjugationControls from './ConjugationControls';
import ConjugationResults from './ConjugationResults';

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
  const verb = useMemo(() => verbs.find(item => item.base === selected) ?? verbs[0], [verbs, selected]);
  const forms = useMemo(() => conjugate(verb,person,type), [verb, person, type]);
  const displayed = useMemo(() => groups.flatMap((group,i) => filter === 'all' || filter === group ? [{group,i}] : []), [filter]);
  function change(action: () => void) {
    speech.stop();
    setStatus('');
    action();
  }
  async function copy(value: string) {
    try {
      await copyText(value);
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
      <ConjugationControls id={id} verbs={verbs} verb={verb} person={person} type={type} filter={filter} setSelected={setSelected} setPerson={setPerson} setType={setType} setFilter={setFilter} change={change}/>
      <div className={styles.forms}>
        {[['V1',verb.base],['V2',verb.past],['V3',verb.participle],['V-s',verb.third],['V-ing',verb.ing]].map(([label,value])=><div key={label} className={styles.form}><small>{label}</small><strong lang="en">{verb.base==='be'&&label==='V2'?'was / were':value}</strong></div>)}
      </div>
      {verb.variants && <p className={styles.note}>{t({id:"conjugation.variants",message:"Variantes del catálogo: {variants}. Se utiliza la primera forma para los ejemplos."}, {variants:verb.variants})}</p>}
      {verb.note && <p className={styles.note}>{localizedNote(verb.base,verb.note)}</p>}
      <p className={styles.note}>{t({id:"conjugation.disclaimer",message:"Ejemplos de estructura gramatical; algunos verbos y sujetos requieren un contexto específico para sonar naturales. Las negativas se muestran sin contracciones."})}</p>
      <ConjugationResults displayed={displayed} forms={forms} speechSupported={speech.supported} onListen={sentence=>speech.speak(sentence,'en-US',.8,'')} copy={copy}/>
      <div className={styles.footer}>
        <button type="button" className="button button--primary button--sm" onClick={()=>void copy(displayed.flatMap(({group,i})=>aspects.map((aspect,j)=>group+' '+aspect+': '+forms[i*4+j])).join('\n'))}>{t({id:"conjugation.copyAll",message:"Copiar comparación"})}</button>
        <button type="button" className="button button--outline button--secondary button--sm" disabled={!speech.speaking} onClick={speech.stop}>{t({id:"conjugation.stop",message:"Detener audio"})}</button>
        <button type="button" className="button button--outline button--secondary button--sm" onClick={()=>change(()=>{setSelected('write');setPerson('I');setType('affirmative');setFilter('all');})}>{t({id:"conjugation.reset",message:"Restablecer"})}</button>
      </div>
      <p role="status" aria-live="polite" className={styles.note}>{status || speech.error || (!speech.supported?t({id:"conjugation.noAudio",message:"Audio no disponible en este navegador."}):'')}</p>
    </section>
  );
}
