import {usePluginData} from '@docusaurus/useGlobalData';
import {translate} from '@docusaurus/Translate';
import React, {useMemo, useRef, useState} from 'react';
import Original from '@theme-original/DocSidebarItems';
import type {Props} from '@theme/DocSidebarItems';
import type {PropSidebarItem} from '@docusaurus/plugin-content-docs';
import {normalize} from '@site/src/components/SearchPage/search';
import styles from './styles.module.css';

function filterItems(items: readonly PropSidebarItem[], query: string, numbers: Record<string, string>): PropSidebarItem[] {
  return items.flatMap((item): PropSidebarItem[] => {
    if (item.type === 'html') return [];
    const number = item.type === 'link' ? numbers[item.href.replace(/\/$/, '')] : undefined;
    const label = number ? `${number} ${item.label}` : item.label;
    if (normalize(label).includes(query)) return [item];
    if (item.type !== 'category') return [];
    const children = filterItems(item.items, query, numbers);
    return children.length ? [{...item, items: children, collapsed: false, collapsible: false}] : [];
  });
}
function count(items: readonly PropSidebarItem[]): number {
  return items.reduce((sum, item) => sum + (item.type === 'category' ? count(item.items) : item.type === 'link' ? 1 : 0), 0);
}
function RootSidebar(props: Props) {
  const {lessonNumbers} = usePluginData('elp-local-search') as {lessonNumbers: Record<string, string>};
  const [query, setQuery] = useState('');
  const filterRef = useRef<HTMLInputElement>(null);
  function clearFilter() {setQuery(''); filterRef.current?.focus();}
  const value = normalize(query);
  const items = useMemo(() => value ? filterItems(props.items, value, lessonNumbers) : props.items, [props.items, value, lessonNumbers]);
  return <>
    <li className={styles.filter}>
      <label>{translate({id:"sidebar.filter",message:"Filtrar lecciones"})}
        <input ref={filterRef} type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder={translate({id:"sidebar.placeholder",message:"Ej. 23, presente…"})} aria-label={translate({id:"sidebar.filterLabel",message:"Filtrar lecciones del menú"})} />
      </label>
      {value && <div className={styles.meta}><span role="status">{count(items)===1 ? translate({id:"sidebar.match.one",message:"1 coincidencia"}) : translate({id:"sidebar.match.other",message:"{count} coincidencias"}, {count:count(items)})}</span><button type="button" onClick={clearFilter}>{translate({id:"sidebar.clear",message:"Limpiar"})}</button></div>}
    </li>
    {items.length ? <Original {...props} key={value ? 'filtered' : 'all'} items={items}/> : <li className={styles.empty}>{translate({id:"sidebar.empty",message:"No hay lecciones que coincidan."})}</li>}
  </>;
}
export default function DocSidebarItems(props: Props) {
  return props.level === 1 ? <RootSidebar {...props}/> : <Original {...props}/>;
}
