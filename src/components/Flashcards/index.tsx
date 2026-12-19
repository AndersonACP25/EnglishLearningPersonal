import {translate} from '@docusaurus/Translate';
import React, {useEffect, useRef, useState} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import {useSpeech} from '../Pronunciation/useSpeech';
import {type Card, type Decks, type Rating, type Ratings, plainEnglish, readRatings, saveRatings, shuffle} from './session';
import styles from './styles.module.css';
import FavoriteButton from '../Favorites/FavoriteButton';
import {useFavorites} from '../Favorites/useFavorites';

function categoryLabel(value: string): string {
  switch(value) {
    case "Personas y relaciones": return translate({id:"flashcards.category.0",message:"Personas y relaciones"});
    case "Trabajo y organización": return translate({id:"flashcards.category.1",message:"Trabajo y organización"});
    case "Aprendizaje y comunicación": return translate({id:"flashcards.category.2",message:"Aprendizaje y comunicación"});
    case "Tiempo y frecuencia": return translate({id:"flashcards.category.3",message:"Tiempo y frecuencia"});
    case "Viajes y transporte": return translate({id:"flashcards.category.4",message:"Viajes y transporte"});
    case "Compras y dinero": return translate({id:"flashcards.category.5",message:"Compras y dinero"});
    case "Entorno y clima": return translate({id:"flashcards.category.6",message:"Entorno y clima"});
    case "Bienestar y sensaciones": return translate({id:"flashcards.category.7",message:"Bienestar y sensaciones"});
    case "Cualidades y emociones": return translate({id:"flashcards.category.8",message:"Cualidades y emociones"});
    case "Acciones útiles": return translate({id:"flashcards.category.9",message:"Acciones útiles"});
    case "Verbos irregulares": return translate({id:"flashcards.category.10",message:"Verbos irregulares"});
    default: return value;
  }
}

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
            <p>{pool.length === 1 ? translate({id:"flashcards.available.one",message:"{count} tarjeta disponible"}, {count:pool.length}) : translate({id:"flashcards.available.other",message:"{count} tarjetas disponibles"}, {count:pool.length})}</p>
            <button type="button" className="button button--primary" data-testid="flashcard-start" disabled={!ready || !pool.length} onClick={() => start()}>{translate({id:"flashcards.start",message:"Comenzar sesión"})}</button>
          </section>
        ) : finished ? (
          <section className={styles.panel}>
            <h2 ref={resultRef} tabIndex={-1}>{translate({id:"flashcards.finished",message:"¡Sesión completada!"})}</h2>
            <p><strong>{translate({id:"flashcards.score",message:"{known} de {total}"}, {known:sessionKnown,total:session.length})}</strong> {sessionKnown===1 ? translate({id:"flashcards.remembered.one",message:"tarjeta recordada."}) : translate({id:"flashcards.remembered.other",message:"tarjetas recordadas."})}</p>
            <p>{translate({id:"flashcards.reviewCount",message:"{count} para repasar."}, {count:session.length-sessionKnown})}</p>
            <div className={styles.actions}><button type="button" className="button button--primary" onClick={() => start(session)}>{translate({id:"flashcards.repeat",message:"Repetir sesión"})}</button><button type="button" className="button button--secondary" onClick={reset}>{translate({id:"flashcards.otherDeck",message:"Elegir otro mazo"})}</button></div>
          </section>
        ) : current && (
          <section className={styles.panel}>
            <div className={styles.meta}><span>{categoryLabel(current.category)}</span><span>{position + 1} / {session.length}</span></div>
            <progress max={session.length} value={position} aria-label={translate({id:"flashcards.progress",message:"Progreso de sesión"})} />
            <div className={styles.card}>
              <small>{direction === 'en-es' ? translate({id:"flashcards.english",message:"Inglés"}) : translate({id:"flashcards.spanish",message:"Español"})}</small>
              <h2 ref={cardRef} tabIndex={-1} lang={direction === 'en-es' ? 'en' : 'es'}>{direction === 'en-es' ? current.english : current.spanish}</h2>
              {direction === 'en-es' && <button type="button" className="button button--outline button--primary" disabled={!speech.supported} onClick={() => listen(current.english)}>{translate({id:"flashcards.listen",message:"Escuchar"})}</button>}
              {!revealed ? <button type="button" className="button button--primary" data-testid="flashcard-reveal" onClick={() => setRevealed(true)}>{translate({id:"flashcards.reveal",message:"Mostrar respuesta"})}</button> : (
                <div className={styles.answer} data-testid="flashcard-answer">
                  <small>{direction === 'en-es' ? translate({id:"flashcards.spanish",message:"Español"}) : translate({id:"flashcards.english",message:"Inglés"})}</small>
                  <FavoriteButton item={{id: 'card:' + current.id, kind: 'word', title: current.english, detail: current.spanish, route: current.forms ? '/verb-tenses/31-pasado' : '/vocabulary/46-100-palabras'}}/>
                  <h3 ref={answerRef} tabIndex={-1} lang={direction === 'en-es' ? 'es' : 'en'}>{direction === 'en-es' ? current.spanish : current.english}</h3>
                  {current.pronunciation && <p>{translate({id:"flashcards.approx",message:"Pronunciación aproximada: {value}"}, {value:current.pronunciation})}</p>}
                  {current.example && <p lang="en">{current.example}</p>}
                  {current.forms && <dl>{current.forms.map((form, i) => <React.Fragment key={i}><dt>{[translate({id:"flashcards.base",message:"Base (V1)"}), translate({id:"flashcards.past",message:"Pasado (V2)"}), translate({id:"flashcards.participle",message:"Participio (V3)"})][i]}</dt><dd lang="en">{form}</dd></React.Fragment>)}</dl>}
                  <button type="button" className="button button--outline button--primary" disabled={!speech.supported} onClick={() => listen(current.example || current.english)}>{current.example ? translate({id:"flashcards.listenExample",message:"Escuchar ejemplo"}) : translate({id:"flashcards.listenVerb",message:"Escuchar verbo"})}</button>
                </div>
              )}
            </div>
            {revealed && <div className={styles.actions}>
              <button type="button" className="button button--secondary" onClick={() => rate('review')}>{translate({id:"flashcards.review",message:"Necesito repasar"})}</button>
              <button type="button" className="button button--success" data-testid="flashcard-known" onClick={() => rate('known')}>{translate({id:"flashcards.known",message:"Lo recordé"})}</button>
            </div>}
            <button type="button" className="button button--outline button--secondary" onClick={reset}>{translate({id:"flashcards.end",message:"Terminar sesión"})}</button>
            {speech.error && <p role="status">{speech.error}</p>}
          </section>
        )}
        {storageError && <p role="status">{translate({id:"flashcards.storageError",message:"No se pudo guardar el progreso de forma permanente en este navegador."})}</p>}
        <p className={styles.note}>{translate({id:"flashcards.note",message:"El progreso se guarda en este navegador, no se sincroniza entre dispositivos. El audio utiliza la voz del sistema; algunas voces requieren Internet."})}</p>
        <p><Link to="/vocabulary/46-100-palabras">{translate({id:"flashcards.vocabLesson",message:"Lección de vocabulario"})}</Link> · <Link to="/verb-tenses/31-pasado">{translate({id:"flashcards.verbsLesson",message:"Lección de verbos irregulares"})}</Link></p>
      </main>
    </Layout>
  );
}
