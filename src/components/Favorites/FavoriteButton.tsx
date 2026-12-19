import {translate} from '@docusaurus/Translate';
import React from 'react';
import {type Favorite, toggleFavorite} from './store';
import {useFavorites} from './useFavorites';
import styles from './styles.module.css';

export default function FavoriteButton({item}: {item: Favorite}) {
  const {items, ready, warning} = useFavorites();
  const saved = items.some(x => x.id === item.id);
  return <div className={styles.control}>
    <button type="button" className={styles.bookmark} disabled={!ready} aria-pressed={saved} aria-label={saved ? translate({id:"favorite.remove",message:"Quitar de favoritos: {title}"}, {title:item.title}) : translate({id:"favorite.save",message:"Guardar en favoritos: {title}"}, {title:item.title})} onClick={() => toggleFavorite(item)}>
      <svg width="19" height="19" viewBox="0 0 24 24" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M6 4h12v17l-6-4-6 4z" strokeLinejoin="round"/></svg>
      {saved ? translate({id:"favorite.saved",message:"Guardado"}) : translate({id:"favorite.button",message:"Guardar"})}
    </button>
    {warning && <small role="status">{translate({id:"favorite.warning",message:"Almacenamiento no disponible; los cambios pueden perderse."})}</small>}
  </div>;
}
