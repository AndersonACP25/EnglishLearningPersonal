import {translate} from '@docusaurus/Translate';
import React from 'react';
import styles from './styles.module.css';
import {categoryLabel} from './labels';
import type {Question} from './questions';

type Props = {
  ready: boolean;
  category: string;
  setCategory: (value: string) => void;
  categories: string[];
  kind: string;
  setKind: (value: string) => void;
  types: Set<Question['type']>;
  size: number;
  setSize: (value: number) => void;
  available: number;
  onStart: () => void;
};

export default function PracticeSetup({ready, category, setCategory, categories, kind, setKind, types, size, setSize, available, onStart}: Props) {
  return (
    <section className={styles.panel}>
      <h2>{translate({id:"exercises.setup",message:"Configura la práctica"})}</h2>
      <div className={styles.settings}>
        <label>{translate({id:"exercises.topic",message:"Tema"})}<select data-testid="exercise-category" disabled={!ready} value={category} onChange={e => {setCategory(e.currentTarget.value); setKind('');}}><option value="">{translate({id:"exercises.all",message:"Todos"})}</option>{categories.map(c => <option key={c} value={c}>{categoryLabel(c)}</option>)}</select></label>
        <label>{translate({id:"exercises.type",message:"Tipo"})}<select data-testid="exercise-type" disabled={!ready} value={kind} onChange={e => setKind(e.target.value)}><option value="">{translate({id:"exercises.all",message:"Todos"})}</option><option value="choice" disabled={!types.has("choice")}>{translate({id:"exercises.choice",message:"Selección múltiple"})}</option><option value="fill" disabled={!types.has("fill")}>{translate({id:"exercises.fill",message:"Completar"})}</option><option value="translation" disabled={!types.has("translation")}>{translate({id:"exercises.translation",message:"Traducción"})}</option></select></label>
        <label>{translate({id:"exercises.questions",message:"Preguntas"})}<select disabled={!ready} value={size} onChange={e => setSize(Number(e.target.value))}><option value={5}>5</option><option value={10}>10</option><option value={20}>20</option><option value={1000}>{translate({id:"exercises.allQuestions",message:"Todas"})}</option></select></label>
      </div>
      <p role="status">{available === 1 ? translate({id:"exercises.available.one",message:"{count} pregunta disponible · {size} en esta sesión"}, {count:available,size:Math.min(size,available)}) : translate({id:"exercises.available.other",message:"{count} preguntas disponibles · {size} en esta sesión"}, {count:available,size:Math.min(size,available)})}</p>
      <button type="button" className="button button--primary" disabled={!ready || !available} onClick={onStart}>{translate({id:"exercises.start",message:"Comenzar práctica"})}</button>
    </section>
  );
}
