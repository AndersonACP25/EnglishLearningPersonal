import React, {useEffect, useMemo, useState} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import {useAllDocsData} from '@docusaurus/plugin-content-docs/client';
import {readSearchIndex, resolveDocuments, searchDocuments, filterDocuments} from './search';
import styles from './styles.module.css';
import FavoriteButton from '../Favorites/FavoriteButton';
import {lessonFavorite} from '../Favorites/store';

const suggestions = ['Present Simple', 'went', 'pronunciación', 'QA Automation'];

export default function SearchPage({indexData}: {indexData?: unknown}) {
  const docsData = useAllDocsData();
  const [loaded, setLoaded] = useState<unknown>(indexData);
  const [loadError, setLoadError] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let active = true;
    setReady(true);
    setLoaded(indexData);
    setLoadError(false);
    if (indexData && typeof (indexData as PromiseLike<unknown>).then === 'function') {
      Promise.resolve(indexData).then(value => {if (active) setLoaded(value);}, () => {if (active) {setLoaded(null); setLoadError(true);}});
    }
    return () => {active = false;};
  }, [indexData]);
  const documents = useMemo(() => resolveDocuments(readSearchIndex(loaded), docsData), [loaded, docsData]);
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(15);
  const [category, setCategory] = useState('');
  const [tag, setTag] = useState('');
  const categoryOptions = Array.from(new Map(documents.filter(d => d.category).map(d => [d.category!, d.categoryLabel || d.category!] as const))).sort((a, b) => a[1].localeCompare(b[1], 'es'));
  const tagOptions = Array.from(new Map(documents.flatMap(d => (d.tags || []).map(t => [t.key, t.label] as const)))).sort((a, b) => a[1].localeCompare(b[1], 'es'));
  const filtered = filterDocuments(documents, category, tag);
  // The query is the single source of truth; calculate from the current corpus.
  const results = query.trim() ? searchDocuments(filtered, query) : filtered.map(doc => ({doc, score: 0, excerpt: doc.text.slice(0, 150)}));
  const active = Boolean(query.trim() || category || tag);
  const waiting = Boolean(loaded && typeof (loaded as PromiseLike<unknown>).then === 'function');
  function change(value: string) {setQuery(value); setLimit(15);}
  function resetFilters() {setCategory(''); setTag(''); setLimit(15);}
  return (
    <Layout title="Buscar" description="Encuentra palabras, reglas y ejemplos en tus apuntes de inglés.">
      <main className={styles.page}>
        <header className={styles.header}>
          <p className="learning-kicker">Biblioteca ELP</p>
          <h1>Busca en tus apuntes</h1>
          <p>Encuentra palabras, traducciones, reglas y ejemplos de las lecciones.</p>
        </header>
        <div className={styles.searchBar} role="search">
          <label htmlFor="elp-search">Buscar en las lecciones</label>
          <div className={styles.inputRow}>
            <input id="elp-search" type="text" inputMode="search" disabled={!ready || !documents.length} value={query} onChange={event => change(event.currentTarget.value)} placeholder="Ej. went, pasado, linking…" autoComplete="off" />
            {query && <button type="button" className="button button--secondary" onClick={() => change('')}>Limpiar</button>}
          </div>
          <div className={styles.filters}>
            <label htmlFor="elp-category">Categoría<select id="elp-category" disabled={!ready || !documents.length} value={category} onChange={event => {setCategory(event.currentTarget.value); setLimit(15);}}><option value="">Todas las categorías</option>{categoryOptions.map(([key,label]) => <option key={key} value={key}>{label}</option>)}</select></label>
            <label htmlFor="elp-tag">Etiqueta<select id="elp-tag" disabled={!ready || !documents.length} value={tag} onChange={event => {setTag(event.currentTarget.value); setLimit(15);}}><option value="">Todas las etiquetas</option>{tagOptions.map(([key,label]) => <option key={key} value={key}>{label}</option>)}</select></label>
          </div>
          <div className={styles.filterActions}><Link to="/tags">Explorar etiquetas</Link>{(category || tag) && <button type="button" className="button button--outline button--secondary button--sm" onClick={resetFilters}>Restablecer filtros</button>}</div>
        </div>
        {waiting ? <p role="status">Cargando índice…</p> : loadError || !documents.length ? <p role="alert">No se pudo cargar el índice de búsqueda. Recarga la página con conexión a Internet.</p> : <>
          {!active && <section><p>Explora {documents.length} documentos o prueba una búsqueda:</p><div className={styles.suggestions}>{suggestions.map(item => <button type="button" disabled={!ready} key={item} className="button button--outline button--primary" onClick={() => change(item)}>{item}</button>)}</div></section>}
          <section aria-label="Resultados" data-index-count={documents.length}>
            <p role="status" aria-live="polite">{results.length} {results.length === 1 ? 'resultado' : 'resultados'}</p>
            {!results.length && <p>No encontramos coincidencias. Prueba otra palabra, una frase más corta o cambia los filtros.</p>}
            <div className={styles.results}>{results.slice(0, limit).map(({doc, excerpt}) => <article key={doc.id} className={styles.result}>
              <Link to={doc.route}><h2>{doc.title}</h2></Link>
              <div className={styles.metadata}>{doc.categoryLabel && <span data-category={doc.category}>{doc.categoryLabel}</span>}{doc.tags?.map(t => <button key={t.key} type="button" className={styles.tag} aria-label={'Filtrar por etiqueta: ' + t.label} onClick={() => {setTag(t.key); setLimit(15);}}>{t.label}</button>)}</div>
              <p>{excerpt}</p>
              <div className={styles.resultActions}><Link className={styles.lessonLink} to={doc.route}>Ver lección →</Link><FavoriteButton item={lessonFavorite(doc.title, doc.route)}/></div>
            </article>)}</div>
            {results.length > limit && <button type="button" className="button button--primary" onClick={() => setLimit(value => value + 15)}>Mostrar más resultados</button>}
          </section>
        </>}
      </main>
    </Layout>
  );
}
