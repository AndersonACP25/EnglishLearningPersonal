import {useEffect, useState} from 'react';
import {type Favorite, readFavorites, subscribeFavorites, favoritesWarning} from './store';

export function useFavorites() {
  const [items, setItems] = useState<Favorite[]>([]);
  const [warning, setWarning] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const update = () => {setItems(readFavorites()); setWarning(favoritesWarning()); setReady(true);};
    const unsubscribe = subscribeFavorites(update);
    update();
    return unsubscribe;
  }, []);
  return {items, warning, ready};
}
