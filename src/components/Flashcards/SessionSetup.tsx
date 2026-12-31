import React from 'react';
import {translate} from '@docusaurus/Translate';
import {type Decks} from './session';
import {categoryLabel} from './labels';
import styles from './styles.module.css';

type Props = {
  decks: Decks;
  deck: keyof Decks;
  setDeck: (value: keyof Decks) => void;
  category: string;
  setCategory: (value: string) => void;
  categories: string[];
  direction: string;
  setDirection: (value: string) => void;
  size: number;
  setSize: (value: number) => void;
  random: boolean;
  setRandom: (value: boolean) => void;
  onlyReview: boolean;
  setOnlyReview: (value: boolean) => void;
  onlyFavorites: boolean;
  setOnlyFavorites: (value: boolean) => void;
  available: number;
  ready: boolean;
  onStart: () => void;
};

export default function SessionSetup({decks, deck, setDeck, category, setCategory, categories, direction, setDirection, size, setSize, random, setRandom, onlyReview, setOnlyReview, onlyFavorites, setOnlyFavorites, available, ready, onStart}: Props) {
  return (
          <section className={styles.panel} aria-label={translate({id:"flashcards.setup",message:"Configurar sesión"})}>
            <h2>{translate({id:"flashcards.heading",message:"Configura tu sesión"})}</h2>
            <div className={styles.settings}>
              <label>{translate({id:"flashcards.deck",message:"Mazo"})}<select value={deck} onChange={e => {setDeck(e.target.value as keyof Decks); setCategory('');}}>
                <option value="words">{translate({id:"flashcards.words",message:"Vocabulario ({count})"}, {count:decks.words.length})}</option><option value="verbs">{translate({id:"flashcards.verbs",message:"Verbos irregulares ({count})"}, {count:decks.verbs.length})}</option>
              </select></label>
              <label>{translate({id:"flashcards.category",message:"Categoría"})}<select value={category} onChange={e => setCategory(e.target.value)}><option value="">{translate({id:"flashcards.allCategories",message:"Todas"})}</option>{categories.map(c => <option key={c} value={c}>{categoryLabel(c)}</option>)}</select></label>
              <label>{translate({id:"flashcards.direction",message:"Dirección"})}<select value={direction} onChange={e => setDirection(e.target.value)}><option value="en-es">{translate({id:"flashcards.enEs",message:"Inglés → Español"})}</option><option value="es-en">{translate({id:"flashcards.esEn",message:"Español → Inglés"})}</option></select></label>
              <label>{translate({id:"flashcards.size",message:"Tarjetas por sesión"})}<select value={size} onChange={e => setSize(Number(e.target.value))}>{[10,20,50,100,200].map(n => <option key={n} value={n}>{n === 200 ? translate({id:"flashcards.allCards",message:"Todas las disponibles"}) : n}</option>)}</select></label>
            </div>
            <label className={styles.check}><input type="checkbox" checked={random} onChange={e => setRandom(e.target.checked)} /> {translate({id:"flashcards.random",message:"Orden aleatorio"})}</label>
            <label className={styles.check}><input type="checkbox" checked={onlyReview} onChange={e => setOnlyReview(e.target.checked)} /> {translate({id:"flashcards.onlyReview",message:"Solo tarjetas marcadas para repasar"})}</label>
            <label className={styles.check}><input type="checkbox" checked={onlyFavorites} onChange={e => setOnlyFavorites(e.target.checked)} /> {translate({id:"flashcards.onlyFavorites",message:"Solo favoritos"})}</label>
            <p role="status">{available === 1 ? translate({id:"flashcards.available.one",message:"{count} tarjeta disponible"}, {count:available}) : translate({id:"flashcards.available.other",message:"{count} tarjetas disponibles"}, {count:available})}</p>
            <button type="button" className="button button--primary" data-testid="flashcard-start" disabled={!ready || !available} onClick={onStart}>{translate({id:"flashcards.start",message:"Comenzar sesión"})}</button>
          </section>
  );
}
