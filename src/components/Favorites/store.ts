export type Favorite = {id: string; kind: 'lesson' | 'word'; title: string; route: string; detail?: string};
const KEY = 'elp-favorites-v1';
const EVENT = 'elp-favorites-change';
let memory: Favorite[] | undefined;
let warning = false;

export function lessonFavorite(title: string, route: string): Favorite {
  const clean = route.split(/[?#]/)[0].replace(/^\/en(?=\/|$)/, '').replace(/\/+$/, '') || '/';
  return {id: 'lesson:' + clean, kind: 'lesson', title, route: clean};
}

function valid(value: unknown): value is Favorite {
  if (!value || typeof value !== 'object') return false;
  const item = value as Partial<Favorite>;
  return typeof item.id === 'string' && (item.kind === 'lesson' || item.kind === 'word') &&
    typeof item.title === 'string' && typeof item.route === 'string' && /^\/(?!\/)/.test(item.route) &&
    !/[\\\u0000-\u001f]/.test(item.route) && (item.detail === undefined || typeof item.detail === 'string');
}

export function readFavorites(): Favorite[] {
  if (typeof window === 'undefined') return [];
  if (memory) return memory;
  try {
    const data: unknown = JSON.parse(window.localStorage.getItem(KEY) || '[]');
    return memory = Array.isArray(data) ? data.filter(valid) : [];
  } catch { warning = true; return memory = []; }
}

export function toggleFavorite(item: Favorite) {
  const items = readFavorites();
  memory = items.some(x => x.id === item.id) ? items.filter(x => x.id !== item.id) : [item, ...items];
  try { window.localStorage.setItem(KEY, JSON.stringify(memory)); warning = false; }
  catch { warning = true; }
  window.dispatchEvent(new Event(EVENT));
}

export function subscribeFavorites(callback: () => void) {
  const sync = (event: StorageEvent) => {
    if (event.key === KEY || event.key === null) {memory = undefined; callback();}
  };
  window.addEventListener(EVENT, callback);
  window.addEventListener('storage', sync);
  return () => {window.removeEventListener(EVENT, callback); window.removeEventListener('storage', sync);};
}
export function favoritesWarning() {return warning;}
