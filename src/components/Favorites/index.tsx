import {translate} from '@docusaurus/Translate';
import React, {useState} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import {useFavorites} from './useFavorites';
import FavoriteButton from './FavoriteButton';
import styles from './styles.module.css';
import {normalize} from '../SearchPage/search';

export default function Favorites() {
  const {items, ready, warning} = useFavorites();
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const results = items.filter(item => (filter === 'all' || item.kind === filter) && normalize(item.title + ' ' + (item.detail || '')).includes(normalize(query.trim())));
  return <Layout title={translate({id:"favorites.title",message:"Favoritos"})} description={translate({id:"favorites.description",message:"Tus lecciones y palabras guardadas."})}>
    <main className={styles.page}>
      <header className={styles.hero}><p className="learning-kicker">{translate({id:"favorites.kicker",message:"Mi biblioteca ELP"})}</p><h1>{translate({id:"favorites.title",message:"Favoritos"})}</h1><p>{translate({id:"favorites.intro",message:"Todo lo que quieres volver a estudiar, en un solo lugar."})}</p><strong>{items.length === 1 ? translate({id:"favorites.count.one",message:"1 elemento guardado"}) : translate({id:"favorites.count.other",message:"{count} elementos guardados"}, {count:items.length})}</strong></header>
      <div className={styles.filters}>
        <label>{translate({id:"favorites.type",message:"Tipo"})}<select value={filter} onChange={e => setFilter(e.target.value)}><option value="all">{translate({id:"favorites.all",message:"Todos"})}</option><option value="lesson">{translate({id:"favorites.lessons",message:"Lecciones"})}</option><option value="word">{translate({id:"favorites.words",message:"Palabras y verbos"})}</option></select></label>
        <label>{translate({id:"favorites.search",message:"Buscar en favoritos"})}<input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder={translate({id:"favorites.placeholder",message:"Ej. pasado, meeting…"})}/></label>
      </div>
      {!ready ? <p role="status">{translate({id:"favorites.loading",message:"Cargando favoritos…"})}</p> : results.length ? <div className={styles.results}>{results.map(item => <article className={styles.item} key={item.id}><div><small>{item.kind === 'lesson' ? translate({id:"favorites.lesson",message:"Lección"}) : translate({id:"favorites.word",message:"Palabra o verbo"})}</small><h2><Link to={item.route}>{item.title}</Link></h2>{item.detail && <p>{item.detail}</p>}</div><FavoriteButton item={item}/></article>)}</div> : <div className={styles.empty}><h2>{items.length ? translate({id:"favorites.noMatches",message:"Sin coincidencias"}) : translate({id:"favorites.empty",message:"Aún no tienes favoritos"})}</h2><p>{items.length ? translate({id:"favorites.tryFilter",message:"Prueba otro filtro."}) : translate({id:"favorites.emptyHelp",message:"Guarda lecciones desde la biblioteca o palabras desde las flashcards."})}</p><Link className="button button--primary" to="/buscar">{translate({id:"favorites.explore",message:"Explorar lecciones"})}</Link> <Link className="button button--secondary" to="/flashcards">{translate({id:"favorites.practice",message:"Practicar flashcards"})}</Link></div>}
      {warning && <p role="status">{translate({id:"favorites.warning",message:"Los cambios pueden no conservarse al cerrar el navegador."})}</p>}
      <p className={styles.note}>{translate({id:"favorites.note",message:"Los favoritos se guardan en este dispositivo; no se sincronizan entre PC y celular."})}</p>
    </main>
  </Layout>;
}
