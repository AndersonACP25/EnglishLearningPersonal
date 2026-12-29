export const activityPrefix = 'elp-activity-v1:';
const idleLimit = 120_000;
export type Activity = {last: number; total: number; day: string; today: number};

export function localDay(time: number) {
  const date = new Date(time);
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()].join('-');
}

export function readActivity(storage: Pick<Storage, 'getItem'>, id: string): Activity | null {
  const raw = storage.getItem(activityPrefix + id);
  if (raw === null) return null;
  const item = JSON.parse(raw);
  if (!item || ![item.last, item.total, item.today].every(n => Number.isSafeInteger(n) && n >= 0)
      || item.today > item.total || item.last > 8640000000000000 || typeof item.day !== 'string') {
    throw new Error('Invalid study activity');
  }
  return item;
}

export function record(storage: Pick<Storage, 'getItem' | 'setItem'>, id: string, end: number, elapsed: number) {
  const previous = readActivity(storage, id);
  const day = localDay(end);
  const midnight = new Date(end).setHours(0, 0, 0, 0);
  const today = previous?.day === day ? previous.today : 0;
  const value: Activity = {
    last: end, total: (previous?.total ?? 0) + elapsed, day,
    today: today + Math.min(elapsed, end - midnight),
  };
  storage.setItem(activityPrefix + id, JSON.stringify(value));
}

// Flush each interval once, including only the portion before the idle cutoff.
export function studyClock(write: (end: number, elapsed: number) => void) {
  let start: number | undefined;
  let cutoff = 0;
  function flush(now: number) {
    if (start === undefined) return;
    const end = Math.min(now, cutoff);
    if (end > start) write(end, end - start);
    start = now >= cutoff ? undefined : now;
  }
  return {
    flush,
    interact(now: number) {
      if (start !== undefined && now >= cutoff) flush(now);
      if (start === undefined) start = now;
      cutoff = now + idleLimit;
    },
    pause(now: number) {
      flush(now);
      start = undefined;
    },
  };
}

export function duration(ms: number) {
  const seconds = Math.floor(ms / 1000);
  return [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60]
    .map(n => String(n).padStart(2, '0')).join(':');
}
