import React, {useEffect, useRef, useState} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import {useSpeech} from '../Pronunciation/useSpeech';
import {type Card, type Decks, type Rating, type Ratings, plainEnglish, readRatings, saveRatings, shuffle} from './session';
import styles from './styles.module.css';
import FavoriteButton from '../Favorites/FavoriteButton';
import {useFavorites} from '../Favorites/useFavorites';

export default function Flashcards({decks}: {decks: Decks}) {
  const [deck, setDeck] = useState<keyof Decks>('words');
  const [category, setCategory] = useState('');
  const [direction, setDirection] = useState('en-es');
  const [size, setSize] = useState(10);
  const [random, setRandom] = useState(false);
  const [onlyReview, setOnlyReview] = useState(false);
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

  useEffect(() => setRatings(readRatings()), []);

  const categories = [...new Set(decks[deck].map(card => card.category))];
  const pool = decks[deck].filter(card => (!category || card.category === category) && (!onlyReview || ratings[card.id] === 'review') && (!onlyFavorites || favorites.items.some(item => item.id === 'card:' + card.id)));
  const current = session[position];
  const finished = session.length > 0 && position >= session.length;
  const total = decks.words.length + decks.verbs.length;
  const known = [...decks.words, ...decks.verbs].filter(card => ratings[card.id] === 'known').length;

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
    <Layout title="Flashcards" description="Repasa vocabulario y verbos irregulares con tarjetas interactivas.">
      <main className={styles.page}>
        <header className={styles.hero}>
          <p className="learning-kicker">Práctica ELP</p>
          <h1>Flashcards</h1>
          <p>Recuerda la respuesta antes de mostrarla. Estudia en sesiones cortas y vuelve a repasar lo que te cueste.</p>
          <p><strong>{total} tarjetas</strong> · {known} marcadas como aprendidas en este dispositivo</p>
          <progress max={Math.max(total, 1)} value={known} aria-label="Tarjetas aprendidas" />
        </header>
        {session.length === 0 ? (
          <section className={styles.panel} aria-label="Configurar sesión">
            <h2>Configura tu sesión</h2>
            <div className={styles.settings}>
              <label>Mazo<select value={deck} onChange={e => {setDeck(e.target.value as keyof Decks); setCategory('');}}>
                <option value="words">Vocabulario ({decks.words.length})</option><option value="verbs">Verbos irregulares ({decks.verbs.length})</option>
              </select></label>
              <label>Categoría<select value={category} onChange={e => setCategory(e.target.value)}><option value="">Todas</option>{categories.map(c => <option key={c}>{c}</option>)}</select></label>
              <label>Dirección<select value={direction} onChange={e => setDirection(e.target.value)}><option value="en-es">Inglés → Español</option><option value="es-en">Español → Inglés</option></select></label>
              <label>Tarjetas por sesión<select value={size} onChange={e => setSize(Number(e.target.value))}>{[10,20,50,100,200].map(n => <option key={n} value={n}>{n === 200 ? 'Todas las disponibles' : n}</option>)}</select></label>
            </div>
            <label className={styles.check}><input type="checkbox" checked={random} onChange={e => setRandom(e.target.checked)} /> Orden aleatorio</label>
            <label className={styles.check}><input type="checkbox" checked={onlyReview} onChange={e => setOnlyReview(e.target.checked)} /> Solo tarjetas marcadas para repasar</label>
            <label className={styles.check}><input type="checkbox" checked={onlyFavorites} onChange={e => setOnlyFavorites(e.target.checked)} /> Solo favoritos</label>
            <p>{pool.length} tarjetas disponibles</p>
            <button type="button" className="button button--primary" disabled={!pool.length} onClick={() => start()}>Comenzar sesión</button>
          </section>
        ) : finished ? (
          <section className={styles.panel}>
            <h2 ref={resultRef} tabIndex={-1}>¡Sesión completada!</h2>
            <p><strong>{sessionKnown} de {session.length}</strong> tarjetas recordadas.</p>
            <p>{session.length - sessionKnown} para repasar.</p>
            <div className={styles.actions}><button type="button" className="button button--primary" onClick={() => start(session)}>Repetir sesión</button><button type="button" className="button button--secondary" onClick={reset}>Elegir otro mazo</button></div>
          </section>
        ) : current && (
          <section className={styles.panel}>
            <div className={styles.meta}><span>{current.category}</span><span>{position + 1} / {session.length}</span></div>
            <progress max={session.length} value={position} aria-label="Progreso de sesión" />
            <div className={styles.card}>
              <small>{direction === 'en-es' ? 'Inglés' : 'Español'}</small>
              <h2 ref={cardRef} tabIndex={-1} lang={direction === 'en-es' ? 'en' : 'es'}>{direction === 'en-es' ? current.english : current.spanish}</h2>
              {direction === 'en-es' && <button type="button" className="button button--outline button--primary" disabled={!speech.supported} onClick={() => listen(current.english)}>Escuchar</button>}
              {!revealed ? <button type="button" className="button button--primary" onClick={() => setRevealed(true)}>Mostrar respuesta</button> : (
                <div className={styles.answer}>
                  <small>{direction === 'en-es' ? 'Español' : 'Inglés'}</small>
                  <FavoriteButton item={{id: 'card:' + current.id, kind: 'word', title: current.english, detail: current.spanish, route: current.forms ? '/verb-tenses/31-pasado' : '/vocabulary/46-100-palabras'}}/>
                  <h3 ref={answerRef} tabIndex={-1} lang={direction === 'en-es' ? 'es' : 'en'}>{direction === 'en-es' ? current.spanish : current.english}</h3>
                  {current.pronunciation && <p>Pronunciación aproximada: {current.pronunciation}</p>}
                  {current.example && <p lang="en">{current.example}</p>}
                  {current.forms && <dl>{current.forms.map((form, i) => <React.Fragment key={i}><dt>{['Base (V1)', 'Pasado (V2)', 'Participio (V3)'][i]}</dt><dd lang="en">{form}</dd></React.Fragment>)}</dl>}
                  <button type="button" className="button button--outline button--primary" disabled={!speech.supported} onClick={() => listen(current.example || current.english)}>Escuchar {current.example ? 'ejemplo' : 'verbo'}</button>
                </div>
              )}
            </div>
            {revealed && <div className={styles.actions}>
              <button type="button" className="button button--secondary" onClick={() => rate('review')}>Necesito repasar</button>
              <button type="button" className="button button--success" onClick={() => rate('known')}>Lo recordé</button>
            </div>}
            <button type="button" className="button button--outline button--secondary" onClick={reset}>Terminar sesión</button>
            {speech.error && <p role="status">{speech.error}</p>}
          </section>
        )}
        {storageError && <p role="status">No se pudo guardar el progreso de forma permanente en este navegador.</p>}
        <p className={styles.note}>El progreso se guarda en este navegador, no se sincroniza entre dispositivos. El audio utiliza la voz del sistema; algunas voces requieren Internet.</p>
        <p><Link to="/vocabulary/46-100-palabras">Lección de vocabulario</Link> · <Link to="/verb-tenses/31-pasado">Lección de verbos irregulares</Link></p>
      </main>
    </Layout>
  );
}
