import React, {useMemo, useState} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import {searchDocuments, type SearchDocument} from './search';
import styles from './styles.module.css';
import FavoriteButton from '../Favorites/FavoriteButton';
import {lessonFavorite} from '../Favorites/store';

const suggestions = ['Present Simple', 'went', 'pronunciación', 'QA Automation'];

export default function SearchPage({indexData}: {indexData: {documents: SearchDocument[]} | {default: {documents: SearchDocument[]}}}) {
  const data = indexData && 'documents' in indexData ? indexData : indexData && 'default' in indexData ? indexData.default : undefined;
  const documents: SearchDocument[] = Array.isArray(data?.documents) ? data.documents : [];
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(15);
  const results = useMemo(() => query.trim() ? searchDocuments(documents, query) : documents.map(doc => ({doc, score: 0, excerpt: doc.text.slice(0, 150)})), [documents, query]);
  const active = query.trim().length >= 1;

  function change(value: string) {
    setQuery(value);
    setLimit(15);
  }

  return (
    <Layout title="Buscar" description="Encuentra palabras, reglas y ejemplos en tus apuntes de inglés.">
      <main className={styles.page}>
        <header className={styles.header}>
          <p className="learning-kicker">Biblioteca ELP</p>
          <h1>¿Qué quieres aprender?</h1>
          <p>Busca palabras en inglés, traducciones, reglas o ejemplos de cualquier lección.</p>
        </header>
        <div className={styles.searchBar} role="search">
          <label htmlFor="elp-search">Buscar en tus apuntes</label>
          <div className={styles.inputRow}>
            <input id="elp-search" type="search" value={query} onChange={event => change(event.target.value)} placeholder="Ej. went, pasado, linking…" autoComplete="off" />
            {query && <button type="button" className="button button--secondary" onClick={() => change('')}>Limpiar</button>}
          </div>
        </div>
        {!active && (
          <section>
            <p>Explora las lecciones o prueba una búsqueda:</p>
            <div className={styles.suggestions}>
              {suggestions.map(item => <button type="button" key={item} className="button button--outline button--primary" onClick={() => change(item)}>{item}</button>)}
            </div>
          </section>
        )}
          <section aria-label="Resultados">
            <p role="status" aria-live="polite">{results.length} {results.length === 1 ? 'resultado' : 'resultados'}</p>
            {results.length === 0 && <p>No encontramos coincidencias. Prueba otra palabra o una frase más corta.</p>}
            <div className={styles.results}>
              {results.slice(0, limit).map(({doc, excerpt}) => (
                <article key={doc.id} className={styles.result}>
                  <Link to={doc.route}><h2>{doc.title}</h2></Link>
                  <p>{excerpt}</p>
                  <Link to={doc.route}>Ver lección →</Link>
                  <FavoriteButton item={lessonFavorite(doc.title, doc.route)}/>
                </article>
              ))}
            </div>
            {results.length > limit && <button type="button" className="button button--primary" onClick={() => setLimit(value => value + 15)}>Mostrar más resultados</button>}
          </section>
      </main>
    </Layout>
  );
}
