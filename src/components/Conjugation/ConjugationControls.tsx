import {translate as t} from '@docusaurus/Translate';
import React from 'react';
import styles from './styles.module.css';
import {groups, type Person, type SentenceType, type Verb} from './model';

const people: Person[] = ['I','You','He','She','It','We','They'];
const sentenceTypes: {value: SentenceType; label: string}[] = [
  {value:'affirmative',label:t({id:"conjugation.affirmative",message:"Afirmativa"})},
  {value:'negative',label:t({id:"conjugation.negative",message:"Negativa"})},
  {value:'question',label:t({id:"conjugation.question",message:"Interrogativa"})}
];

type Props = {
  id: string;
  verbs: Verb[];
  verb: Verb;
  person: Person;
  type: SentenceType;
  filter: string;
  setSelected: (value: string) => void;
  setPerson: (value: Person) => void;
  setType: (value: SentenceType) => void;
  setFilter: (value: string) => void;
  change: (action: () => void) => void;
};

export default function ConjugationControls({id, verbs, verb, person, type, filter, setSelected, setPerson, setType, setFilter, change}: Props) {
  return (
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
  );
}
