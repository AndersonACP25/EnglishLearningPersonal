import {translate} from '@docusaurus/Translate';
import React, {useMemo, useState} from 'react';
import Layout from '@theme/Layout';
import {searchDocuments, filterDocuments} from './search';
import styles from './styles.module.css';
import {categoryLabel, tagLabel} from './labels';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useSearchIndex} from './useSearchIndex';
import SearchFilters from './SearchFilters';
import SearchResults from './SearchResults';

const suggestions = ['Present Simple', 'went', 'pronunciación', 'QA Automation'];

export default function SearchPage({indexData}: {indexData?: unknown}) {
  const {i18n: {currentLocale}} = useDocusaurusContext();
  const {documents, loadError, ready, waiting} = useSearchIndex(indexData);
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(15);
  const [category, setCategory] = useState('');
  const [tag, setTag] = useState('');
  const categoryOptions = useMemo(() => Array.from(new Map(documents.filter(d => d.category).map(d => [d.category!, categoryLabel(d.category!, d.categoryLabel || d.category!)] as const))).sort((a, b) => a[1].localeCompare(b[1], currentLocale)), [documents, currentLocale]);
  const tagOptions = useMemo(() => Array.from(new Map(documents.flatMap(d => (d.tags || []).map(t => [t.key, tagLabel(t.key, t.label)] as const)))).sort((a, b) => a[1].localeCompare(b[1], currentLocale)), [documents, currentLocale]);
  const filtered = useMemo(() => filterDocuments(documents, category, tag), [documents, category, tag]);
  // The query is the single source of truth; calculate from the current corpus.
  const results = useMemo(() => query.trim() ? searchDocuments(filtered, query) : filtered.map(doc => ({doc, score: 0, excerpt: doc.text.slice(0, 150)})), [filtered, query]);
  const active = Boolean(query.trim() || category || tag);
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
        <SearchFilters ready={ready} documentCount={documents.length} query={query} change={change} category={category} onCategory={value=>{setCategory(value); setLimit(15);}} categoryOptions={categoryOptions} tag={tag} onTag={value=>{setTag(value); setLimit(15);}} tagOptions={tagOptions} resetFilters={resetFilters}/>
        {waiting ? <p role="status">{translate({id:"search.loading",message:"Cargando índice…"})}</p> : loadError || !documents.length ? <p role="alert">{translate({id:"search.error",message:"No se pudo cargar el índice de búsqueda. Recarga la página con conexión a Internet."})}</p> : <>
          {!active && <section><p>{documents.length === 1 ? translate({id:"search.suggestions.one",message:"Explora {count} documento o prueba una búsqueda:"}, {count:documents.length}) : translate({id:"search.suggestions.other",message:"Explora {count} documentos o prueba una búsqueda:"}, {count:documents.length})}</p><div className={styles.suggestions}>{suggestions.map(item => <button type="button" disabled={!ready} key={item} className="button button--outline button--primary" onClick={() => change(item)}>{item}</button>)}</div></section>}
          <SearchResults documentCount={documents.length} results={results} limit={limit} onTag={value=>{setTag(value); setLimit(15);}} onMore={()=>setLimit(value=>value+15)}/>
        </>}
      </main>
    </Layout>
  );
}
