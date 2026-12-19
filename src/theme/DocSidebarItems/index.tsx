import React, {useMemo, useState} from 'react';
import Original from '@theme-original/DocSidebarItems';
import type {Props} from '@theme/DocSidebarItems';
import type {PropSidebarItem} from '@docusaurus/plugin-content-docs';
import {normalize} from '@site/src/components/SearchPage/search';
import styles from './styles.module.css';

function filterItems(items: readonly PropSidebarItem[], query: string): PropSidebarItem[] {
  return items.flatMap((item): PropSidebarItem[] => {
    if (item.type === 'html') return [];
    if (normalize(item.label).includes(query)) return [item];
    if (item.type !== 'category') return [];
    const children = filterItems(item.items, query);
    return children.length ? [{...item, items: children, collapsed: false, collapsible: false}] : [];
  });
}
function count(items: readonly PropSidebarItem[]): number {
  return items.reduce((sum, item) => sum + (item.type === 'category' ? count(item.items) : item.type === 'link' ? 1 : 0), 0);
}
function RootSidebar(props: Props) {
  const [query, setQuery] = useState('');
  const value = normalize(query);
  const items = useMemo(() => value ? filterItems(props.items, value) : props.items, [props.items, value]);
  return <>
    <li className={styles.filter}>
      <label htmlFor={undefined}>Filtrar lecciones
        <input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Ej. 23, presente…" aria-label="Filtrar lecciones del menú" />
      </label>
      {value && <div className={styles.meta}><span role="status">{count(items)} coincidencias</span><button type="button" onClick={() => setQuery('')}>Limpiar</button></div>}
    </li>
    {items.length ? <Original {...props} key={value ? 'filtered' : 'all'} items={items}/> : <li className={styles.empty}>No hay lecciones que coincidan.</li>}
  </>;
}
export default function DocSidebarItems(props: Props) {
  return props.level === 1 ? <RootSidebar {...props}/> : <Original {...props}/>;
}
