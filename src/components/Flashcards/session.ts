export type Card = {
  id: string;
  category: string;
  english: string;
  spanish: string;
  pronunciation?: string;
  example?: string;
  forms?: string[];
};
export type Decks = {words: Card[]; verbs: Card[]};
export type Rating = 'known' | 'review';
export type Ratings = Record<string, Rating>;

export function readRatings(): Ratings {
  try {
    const value: unknown = JSON.parse(localStorage.getItem('elp-flashcards-v1') || '{}');
    if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
    return Object.fromEntries(Object.entries(value).filter(([key, rating]) =>
      /^(word|verb)-\d+$/.test(key) && (rating === 'known' || rating === 'review'))) as Ratings;
  } catch { return {}; }
}

export function saveRatings(ratings: Ratings) {
  try { localStorage.setItem('elp-flashcards-v1', JSON.stringify(ratings)); return true; }
  catch { return false; }
}
