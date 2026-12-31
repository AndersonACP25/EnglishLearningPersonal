export const bestPrefix = 'elp-exam-best-v1:';
export const historyPrefix = 'elp-exam-history-v1:';
export type Attempt = {at: number; points: number};
export type History = Record<string, Attempt[]>;

export function validPoints(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0 && value <= 5;
}

export function readAttempts(raw: string | null): Attempt[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(row => Number.isSafeInteger(row?.at) && row.at >= 0 &&
      row.at <= 8640000000000000 - 864000000 && validPoints(row.points))
      .slice(0,10).map(({at,points}) => ({at,points}));
  } catch { return []; }
}

// Count local calendar days, even when the learner studies late at night.
export function reviewDate(attempt: Attempt) {
  const date = new Date(attempt.at);
  const days = attempt.points === 5 ? 7 : attempt.points === 4 ? 3 : 1;
  date.setHours(0,0,0,0);
  date.setDate(date.getDate() + days);
  return date;
}

export function recordAttempt(storage: Pick<Storage,'getItem'|'setItem'>, id: string, points: number, at: number) {
  if (!validPoints(points)) throw new Error('Invalid exam score');
  const raw = storage.getItem(bestPrefix + id);
  const high = Math.max(points, raw && /^[0-5]$/.test(raw) ? Number(raw) : 0);
  const attempts = [{at,points}, ...readAttempts(storage.getItem(historyPrefix + id))].slice(0,10);
  storage.setItem(bestPrefix + id, String(high));
  storage.setItem(historyPrefix + id, JSON.stringify(attempts));
  return {attempts,high};
}
