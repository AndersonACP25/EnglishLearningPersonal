import React, {useState} from 'react';
import Layout from '@theme/Layout';
import {translate} from '@docusaurus/Translate';
import {usePluginData} from '@docusaurus/useGlobalData';
import type {Lesson} from '../Progress/model';
import {categoryLabel} from '../SearchPage/labels';
import {ExportActions} from '../Notebook/ExportActions';
import styles from './styles.module.css';

const fold = (text: string) => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

export default function ExportPage() {
  const {lessons} = usePluginData('elp-local-search') as {lessons: Lesson[]};
  const [ids, setIds] = useState(new Set<string>());
  const [query, setQuery] = useState('');
  const selected = lessons.filter(lesson => ids.has(lesson.id));
  const title = translate({id:'custom.title',message:'Exportar lecciones'});
  const search = translate({id:'custom.search',message:'Buscar por título o categoría'});
  const categories = Array.from(new Set(lessons.map(lesson => lesson.category)));
  function toggle(rows: Lesson[], checked: boolean) {
    const next = new Set(ids);
    for (const lesson of rows) {
      if (checked) next.add(lesson.id);
      else next.delete(lesson.id);
    }
    setIds(next);
  }
  const groups = categories.map(key => {
    const name = categoryLabel(key, key);
    const rows = lessons.filter(lesson => lesson.category === key);
    const matches = rows.filter(lesson => fold(name + ' ' + lesson.title).includes(fold(query.trim())));
    return {key, name, rows, matches};
  }).filter(group => group.matches.length);
  return <Layout title={title}>
    <main className={styles.page}>
      <h1>{title}</h1>
      <p>{translate({id:'custom.help',message:'Combina categorías completas y lecciones sueltas. El archivo seguirá el orden del curso, sin duplicados.'})}</p>
      <ExportActions selected={selected} name="seleccion">
        <div className={styles.bar}>
          <input type="search" aria-label={search} placeholder={search} value={query} onChange={event => setQuery(event.target.value)}/>
          <button type="button" className="button button--secondary" onClick={() => toggle(lessons,true)}>
            {translate({id:'custom.all',message:'Seleccionar todo'})}
          </button>
          <button type="button" className="button button--outline button--primary" onClick={() => setIds(new Set<string>())}>
            {translate({id:'custom.clear',message:'Limpiar selección'})}
          </button>
        </div>
        <div className={styles.list} data-testid="export-list">
          {!groups.length && <p>{translate({id:'custom.empty',message:'No hay coincidencias.'})}</p>}
          {groups.map(({key,name,rows,matches}) => {
            const count = rows.filter(row => ids.has(row.id)).length;
            return <section key={key}>
              <label className={styles.group}>
                <input type="checkbox" checked={count === rows.length} data-category={key}
                  ref={node => {if (node) node.indeterminate = count > 0 && count < rows.length;}}
                  onChange={event => toggle(rows,event.target.checked)}/>
                {name} <small>{count} / {rows.length}</small>
              </label>
              {matches.map(lesson => <label key={lesson.id}>
                <input type="checkbox" checked={ids.has(lesson.id)} data-lesson={lesson.id}
                  onChange={event => toggle([lesson],event.target.checked)}/>
                {lesson.title}
              </label>)}
            </section>;
          })}
        </div>
        <strong className={styles.total} role="status" data-testid="export-count">
          {translate({id:'custom.count',message:'Selección'})} · {selected.length} / {lessons.length}
        </strong>
      </ExportActions>
    </main>
  </Layout>;
}
