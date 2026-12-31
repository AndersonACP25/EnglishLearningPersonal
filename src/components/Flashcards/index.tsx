import {translate} from '@docusaurus/Translate';
import React, {useEffect, useMemo, useRef, useState} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import {useSpeech} from '../Pronunciation/useSpeech';
import {type Card, type Decks, type Rating, type Ratings, readRatings, saveRatings} from './session';
import {shuffle} from '../../utils/arrays';
import {plainEnglish} from '../../utils/text';
import styles from './styles.module.css';
import {useFavorites} from '../Favorites/useFavorites';

import SessionSetup from './SessionSetup';
import ActiveSession from './ActiveSession';
import SessionResult from './SessionResult';

export default function Flashcards({decks}: {decks: Decks}) {
  const [deck, setDeck] = useState<keyof Decks>('words');
  const [category, setCategory] = useState('');
  const [direction, setDirection] = useState('en-es');
  const [size, setSize] = useState(10);
  const [random, setRandom] = useState(false);
  const [onlyReview, setOnlyReview] = useState(false);
  const [ready, setReady] = useState(false);
  const [ratings, setRatings] = useState<Ratings>({});
  const [storageError, setStorageError] = useState(false);
  const [session, setSession] = useState<Card[]>([]);
  const [position, setPosition] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [sessionKnown, setSessionKnown] = useState(0);
  const speech = useSpeech();
  const cardRef = useRef<HTMLHeadingElement>(null);
  const answerRef = useRef<HTMLHeadingElement>(null);
  const resultRef = useRef<HTMLHeadingElement>(null);
  const favorites = useFavorites();
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  useEffect(() => {
    setRatings(readRatings());
    setReady(true);
  }, []);

  const cards = decks[deck];
  const categories = useMemo(() => Array.from(new Set(cards.map(card => card.category))), [cards]);
  const favoriteIds = useMemo(() => new Set(favorites.items.map(item => item.id)), [favorites.items]);
  const pool = useMemo(() => cards.filter(card => (!category || card.category === category) && (!onlyReview || ratings[card.id] === 'review') && (!onlyFavorites || favoriteIds.has('card:' + card.id))), [cards, category, onlyReview, ratings, onlyFavorites, favoriteIds]);
  const current = session[position];
  const finished = session.length > 0 && position >= session.length;
  const total = decks.words.length + decks.verbs.length;
  const known = useMemo(() => [...decks.words, ...decks.verbs].filter(card => ratings[card.id] === 'known').length, [decks.words, decks.verbs, ratings]);

  useEffect(() => {
    if (finished) resultRef.current?.focus();
    else if (current && revealed) answerRef.current?.focus();
    else if (current) cardRef.current?.focus();
  }, [current, revealed, finished]);

  function reset() {
    speech.stop();
    setSession([]);
    setPosition(0);
    setRevealed(false);
    setSessionKnown(0);
  }
  function start(items: Card[] = pool) {
    reset();
    setSession((random ? shuffle(items) : [...items]).slice(0, size));
  }
  function rate(rating: Rating) {
    if (!current || !revealed) return;
    speech.stop();
    const next = {...ratings, [current.id]: rating};
    setRatings(next);
    setStorageError(!saveRatings(next));
    if (rating === 'known') setSessionKnown(value => value + 1);
    setRevealed(false);
    setPosition(value => value + 1);
  }
  function listen(value: string) {
    speech.speak(plainEnglish(value), 'en-US', .8, '');
  }

  return (
    <Layout title="Flashcards" description={translate({id:"flashcards.description",message:"Repasa vocabulario y verbos irregulares con tarjetas interactivas."})}>
      <main className={styles.page}>
        <header className={styles.hero}>
          <p className="learning-kicker">{translate({id:"flashcards.kicker",message:"Práctica ELP"})}</p>
          <h1>Flashcards</h1>
          <p>{translate({id:"flashcards.intro",message:"Recuerda la respuesta antes de mostrarla. Estudia en sesiones cortas y vuelve a repasar lo que te cueste."})}</p>
          <p><strong>{total === 1 ? translate({id:"flashcards.total.one",message:"{count} tarjeta"}, {count:total}) : translate({id:"flashcards.total.other",message:"{count} tarjetas"}, {count:total})}</strong> · {known === 1 ? translate({id:"flashcards.learnedCount.one",message:"{count} marcada como aprendida en este dispositivo"}, {count:known}) : translate({id:"flashcards.learnedCount.other",message:"{count} marcadas como aprendidas en este dispositivo"}, {count:known})}</p>
          <progress max={Math.max(total, 1)} value={known} aria-label={translate({id:"flashcards.learned",message:"Tarjetas aprendidas"})} />
        </header>
        {session.length === 0 ? (
          <SessionSetup decks={decks} deck={deck} setDeck={setDeck} category={category} setCategory={setCategory} categories={categories} direction={direction} setDirection={setDirection} size={size} setSize={setSize} random={random} setRandom={setRandom} onlyReview={onlyReview} setOnlyReview={setOnlyReview} onlyFavorites={onlyFavorites} setOnlyFavorites={setOnlyFavorites} available={pool.length} ready={ready} onStart={() => start()} />
        ) : finished ? (
          <SessionResult resultRef={resultRef} sessionKnown={sessionKnown} total={session.length} onRepeat={() => start(session)} onReset={reset} />
        ) : current && (
          <ActiveSession current={current} position={position} total={session.length} direction={direction} revealed={revealed} cardRef={cardRef} answerRef={answerRef} speechSupported={speech.supported} speechError={speech.error} listen={listen} rate={rate} onReveal={() => setRevealed(true)} reset={reset} />
        )}
        {storageError && <p role="status">{translate({id:"flashcards.storageError",message:"No se pudo guardar el progreso de forma permanente en este navegador."})}</p>}
        <p className={styles.note}>{translate({id:"flashcards.note",message:"El progreso se guarda en este navegador, no se sincroniza entre dispositivos. El audio utiliza la voz del sistema; algunas voces requieren Internet."})}</p>
        <p><Link to="/vocabulary/46-100-palabras">{translate({id:"flashcards.vocabLesson",message:"Lección de vocabulario"})}</Link> · <Link to="/verb-tenses/31-pasado">{translate({id:"flashcards.verbsLesson",message:"Lección de verbos irregulares"})}</Link></p>
      </main>
    </Layout>
  );
}
