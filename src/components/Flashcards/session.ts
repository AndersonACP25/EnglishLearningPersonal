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

export function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function plainEnglish(text: string) {
  return text.replace(/\s*\[[^\]]*\]/g, '').trim();
}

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
