import {translate} from '@docusaurus/Translate';
import React from 'react';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';
import {categoryLabel, tagLabel} from './labels';
import FavoriteButton from '../Favorites/FavoriteButton';
import {lessonFavorite} from '../Favorites/store';
import type {SearchDocument} from './search';

type Props = {
  documentCount: number;
  results: {doc: SearchDocument; score: number; excerpt: string}[];
  limit: number;
  onTag: (value: string) => void;
  onMore: () => void;
};

export default function SearchResults({documentCount, results, limit, onTag, onMore}: Props) {
  return (
          <section aria-label={translate({id:"search.results",message:"Resultados"})} data-index-count={documentCount}>
            <p role="status" aria-live="polite">{results.length === 1 ? translate({id:"search.count.one",message:"1 resultado"}) : translate({id:"search.count.other",message:"{count} resultados"}, {count:results.length})}</p>
            {!results.length && <p>{translate({id:"search.empty",message:"No encontramos coincidencias. Prueba otra palabra, una frase más corta o cambia los filtros."})}</p>}
            <div className={styles.results}>{results.slice(0, limit).map(({doc, excerpt}) => <article key={doc.id} className={styles.result}>
              <Link to={doc.route}><h2>{doc.title}</h2></Link>
              <div className={styles.metadata}>{doc.categoryLabel && <span data-category={doc.category}>{categoryLabel(doc.category || '', doc.categoryLabel)}</span>}{doc.tags?.map(t => <button key={t.key} type="button" className={styles.tag} aria-label={translate({id:"search.filterTag",message:"Filtrar por etiqueta: {tag}"}, {tag:tagLabel(t.key, t.label)})} onClick={() => onTag(t.key)}>{tagLabel(t.key, t.label)}</button>)}</div>
              <p>{excerpt}</p>
              <div className={styles.resultActions}><Link className={styles.lessonLink} to={doc.route}>{translate({id:"search.open",message:"Ver lección →"})}</Link><FavoriteButton item={lessonFavorite(doc.title, doc.route)}/></div>
            </article>)}</div>
            {results.length > limit && <button type="button" className="button button--primary" onClick={onMore}>{translate({id:"search.more",message:"Mostrar más resultados"})}</button>}
          </section>
  );
}
