import {translate} from '@docusaurus/Translate';
import React, {useEffect, useMemo, useState} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import {useAllDocsData} from '@docusaurus/plugin-content-docs/client';
import {readSearchIndex, resolveDocuments, searchDocuments, filterDocuments} from './search';
import styles from './styles.module.css';
import {categoryLabel, tagLabel} from './labels';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import FavoriteButton from '../Favorites/FavoriteButton';
import {lessonFavorite} from '../Favorites/store';

const suggestions = ['Present Simple', 'went', 'pronunciación', 'QA Automation'];

export default function SearchPage({indexData}: {indexData?: unknown}) {
  const docsData = useAllDocsData();
  const {i18n: {currentLocale}} = useDocusaurusContext();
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
  const categoryOptions = Array.from(new Map(documents.filter(d => d.category).map(d => [d.category!, categoryLabel(d.category!, d.categoryLabel || d.category!)] as const))).sort((a, b) => a[1].localeCompare(b[1], currentLocale));
  const tagOptions = Array.from(new Map(documents.flatMap(d => (d.tags || []).map(t => [t.key, tagLabel(t.key, t.label)] as const)))).sort((a, b) => a[1].localeCompare(b[1], currentLocale));
  const filtered = filterDocuments(documents, category, tag);
  // The query is the single source of truth; calculate from the current corpus.
  const results = query.trim() ? searchDocuments(filtered, query) : filtered.map(doc => ({doc, score: 0, excerpt: doc.text.slice(0, 150)}));
  const active = Boolean(query.trim() || category || tag);
  const waiting = Boolean(loaded && typeof (loaded as PromiseLike<unknown>).then === 'function');
  function change(value: string) {setQuery(value); setLimit(15);}
  function resetFilters() {setCategory(''); setTag(''); setLimit(15);}
  return (
    <Layout title={translate({id:"search.title",message:"Buscar"})} description={translate({id:"search.description",message:"Encuentra palabras, reglas y ejemplos en tus apuntes de inglés."})}>
      <main className={styles.page}>
        <header className={styles.header}>
          <p className="learning-kicker">{translate({id:"search.kicker",message:"Biblioteca ELP"})}</p>
          <h1>{translate({id:"search.heading",message:"Busca en tus apuntes"})}</h1>
          <p>{translate({id:"search.intro",message:"Encuentra palabras, traducciones, reglas y ejemplos de las lecciones."})}</p>
        </header>
        <div className={styles.searchBar} role="search">
          <label htmlFor="elp-search">{translate({id:"search.label",message:"Buscar en las lecciones"})}</label>
          <div className={styles.inputRow}>
            <input id="elp-search" type="text" inputMode="search" disabled={!ready || !documents.length} value={query} onChange={event => change(event.currentTarget.value)} placeholder={translate({id:"search.placeholder",message:"Ej. went, pasado, linking…"})} autoComplete="off" />
            {query && <button type="button" className="button button--secondary" onClick={() => change('')}>{translate({id:"search.clear",message:"Limpiar"})}</button>}
          </div>
          <div className={styles.filters}>
            <label htmlFor="elp-category">{translate({id:"search.category",message:"Categoría"})}<select id="elp-category" disabled={!ready || !documents.length} value={category} onChange={event => {setCategory(event.currentTarget.value); setLimit(15);}}><option value="">{translate({id:"search.allCategories",message:"Todas las categorías"})}</option>{categoryOptions.map(([key,label]) => <option key={key} value={key}>{label}</option>)}</select></label>
            <label htmlFor="elp-tag">{translate({id:"search.tag",message:"Etiqueta"})}<select id="elp-tag" disabled={!ready || !documents.length} value={tag} onChange={event => {setTag(event.currentTarget.value); setLimit(15);}}><option value="">{translate({id:"search.allTags",message:"Todas las etiquetas"})}</option>{tagOptions.map(([key,label]) => <option key={key} value={key}>{label}</option>)}</select></label>
          </div>
          <div className={styles.filterActions}><Link to="/tags">{translate({id:"search.exploreTags",message:"Explorar etiquetas"})}</Link>{(category || tag) && <button type="button" className="button button--outline button--secondary button--sm" onClick={resetFilters}>{translate({id:"search.reset",message:"Restablecer filtros"})}</button>}</div>
        </div>
        {waiting ? <p role="status">{translate({id:"search.loading",message:"Cargando índice…"})}</p> : loadError || !documents.length ? <p role="alert">{translate({id:"search.error",message:"No se pudo cargar el índice de búsqueda. Recarga la página con conexión a Internet."})}</p> : <>
          {!active && <section><p>{documents.length === 1 ? translate({id:"search.suggestions.one",message:"Explora {count} documento o prueba una búsqueda:"}, {count:documents.length}) : translate({id:"search.suggestions.other",message:"Explora {count} documentos o prueba una búsqueda:"}, {count:documents.length})}</p><div className={styles.suggestions}>{suggestions.map(item => <button type="button" disabled={!ready} key={item} className="button button--outline button--primary" onClick={() => change(item)}>{item}</button>)}</div></section>}
          <section aria-label={translate({id:"search.results",message:"Resultados"})} data-index-count={documents.length}>
            <p role="status" aria-live="polite">{results.length === 1 ? translate({id:"search.count.one",message:"1 resultado"}) : translate({id:"search.count.other",message:"{count} resultados"}, {count:results.length})}</p>
            {!results.length && <p>{translate({id:"search.empty",message:"No encontramos coincidencias. Prueba otra palabra, una frase más corta o cambia los filtros."})}</p>}
            <div className={styles.results}>{results.slice(0, limit).map(({doc, excerpt}) => <article key={doc.id} className={styles.result}>
              <Link to={doc.route}><h2>{doc.title}</h2></Link>
              <div className={styles.metadata}>{doc.categoryLabel && <span data-category={doc.category}>{categoryLabel(doc.category || '', doc.categoryLabel)}</span>}{doc.tags?.map(t => <button key={t.key} type="button" className={styles.tag} aria-label={translate({id:"search.filterTag",message:"Filtrar por etiqueta: {tag}"}, {tag:tagLabel(t.key, t.label)})} onClick={() => {setTag(t.key); setLimit(15);}}>{tagLabel(t.key, t.label)}</button>)}</div>
              <p>{excerpt}</p>
              <div className={styles.resultActions}><Link className={styles.lessonLink} to={doc.route}>{translate({id:"search.open",message:"Ver lección →"})}</Link><FavoriteButton item={lessonFavorite(doc.title, doc.route)}/></div>
            </article>)}</div>
            {results.length > limit && <button type="button" className="button button--primary" onClick={() => setLimit(value => value + 15)}>{translate({id:"search.more",message:"Mostrar más resultados"})}</button>}
          </section>
        </>}
      </main>
    </Layout>
  );
}
