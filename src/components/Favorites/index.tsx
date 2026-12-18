import React, {useState} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import {useFavorites} from './useFavorites';
import FavoriteButton from './FavoriteButton';
import styles from './styles.module.css';

export default function Favorites() {
  const {items, ready, warning} = useFavorites();
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const normalize = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
  const results = items.filter(item => (filter === 'all' || item.kind === filter) && normalize(item.title + ' ' + (item.detail || '')).includes(normalize(query.trim())));
  return <Layout title="Favoritos" description="Tus lecciones y palabras guardadas.">
    <main className={styles.page}>
      <header className={styles.hero}><p className="learning-kicker">Mi biblioteca ELP</p><h1>Favoritos</h1><p>Todo lo que quieres volver a estudiar, en un solo lugar.</p><strong>{items.length} elementos guardados</strong></header>
      <div className={styles.filters}>
        <label>Tipo<select value={filter} onChange={e => setFilter(e.target.value)}><option value="all">Todos</option><option value="lesson">Lecciones</option><option value="word">Palabras y verbos</option></select></label>
        <label>Buscar en favoritos<input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Ej. pasado, meeting…"/></label>
      </div>
      {!ready ? <p role="status">Cargando favoritos…</p> : results.length ? <div className={styles.results}>{results.map(item => <article className={styles.item} key={item.id}><div><small>{item.kind === 'lesson' ? 'Lección' : 'Palabra o verbo'}</small><h2><Link to={item.route}>{item.title}</Link></h2>{item.detail && <p>{item.detail}</p>}</div><FavoriteButton item={item}/></article>)}</div> : <div className={styles.empty}><h2>{items.length ? 'Sin coincidencias' : 'Aún no tienes favoritos'}</h2><p>{items.length ? 'Prueba otro filtro.' : 'Guarda lecciones desde la biblioteca o palabras desde las flashcards.'}</p><Link className="button button--primary" to="/buscar">Explorar lecciones</Link> <Link className="button button--secondary" to="/flashcards">Practicar flashcards</Link></div>}
      {warning && <p role="status">Los cambios pueden no conservarse al cerrar el navegador.</p>}
      <p className={styles.note}>Los favoritos se guardan en este dispositivo; no se sincronizan entre PC y celular.</p>
    </main>
  </Layout>;
}
