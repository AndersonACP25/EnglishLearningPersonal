import {translate} from '@docusaurus/Translate';
import React, {useRef} from 'react';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

type Props = {
  ready: boolean;
  documentCount: number;
  query: string;
  change: (value: string) => void;
  category: string;
  onCategory: (value: string) => void;
  categoryOptions: [string, string][] | readonly (readonly [string, string])[];
  tag: string;
  onTag: (value: string) => void;
  tagOptions: [string, string][] | readonly (readonly [string, string])[];
  resetFilters: () => void;
};

export default function SearchFilters({ready, documentCount, query, change, category, onCategory, categoryOptions, tag, onTag, tagOptions, resetFilters}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  function clearQuery(){change('');inputRef.current?.focus();}
  function reset(){resetFilters();inputRef.current?.focus();}
  return (
        <div className={styles.searchBar} role="search">
          <label htmlFor="elp-search">{translate({id:"search.label",message:"Buscar en las lecciones"})}</label>
          <div className={styles.inputRow}>
            <input ref={inputRef} id="elp-search" type="text" inputMode="search" disabled={!ready || !documentCount} value={query} onChange={event => change(event.currentTarget.value)} placeholder={translate({id:"search.placeholder",message:"Ej. went, pasado, linking…"})} autoComplete="off" />
            {query && <button type="button" className="button button--secondary" onClick={clearQuery}>{translate({id:"search.clear",message:"Limpiar"})}</button>}
          </div>
          <div className={styles.filters}>
            <label htmlFor="elp-category">{translate({id:"search.category",message:"Categoría"})}<select id="elp-category" disabled={!ready || !documentCount} value={category} onChange={event => onCategory(event.currentTarget.value)}><option value="">{translate({id:"search.allCategories",message:"Todas las categorías"})}</option>{categoryOptions.map(([key,label]) => <option key={key} value={key}>{label}</option>)}</select></label>
            <label htmlFor="elp-tag">{translate({id:"search.tag",message:"Etiqueta"})}<select id="elp-tag" disabled={!ready || !documentCount} value={tag} onChange={event => onTag(event.currentTarget.value)}><option value="">{translate({id:"search.allTags",message:"Todas las etiquetas"})}</option>{tagOptions.map(([key,label]) => <option key={key} value={key}>{label}</option>)}</select></label>
          </div>
          <div className={styles.filterActions}><Link to="/tags">{translate({id:"search.exploreTags",message:"Explorar etiquetas"})}</Link>{(category || tag) && <button type="button" className="button button--outline button--secondary button--sm" onClick={reset}>{translate({id:"search.reset",message:"Restablecer filtros"})}</button>}</div>
        </div>
  );
}
