export const activityPrefix = 'elp-activity-v1:';
const idleLimit = 120_000;
export type Activity = {last: number; total: number; day: string; today: number; days?: Record<string, number>};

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
  // Older v1 records retain only the most recent local day.
  const days = item.days ?? {[item.day]: item.today};
  if (typeof days !== 'object' || Array.isArray(days) || Object.entries(days).some(([key, ms]) =>
    !/^\d{4}-\d{1,2}-\d{1,2}$/.test(key) || typeof ms !== 'number' || !Number.isSafeInteger(ms) || ms < 0 || ms > item.total)) {
    throw new Error('Invalid daily totals');
  }
  return {...item, days};
}

export function record(storage: Pick<Storage, 'getItem' | 'setItem'>, id: string, end: number, elapsed: number) {
  const previous = readActivity(storage, id);
  const day = localDay(end);
  const midnight = new Date(end).setHours(0, 0, 0, 0);
  const days = previous?.days ?? {};
  // The clock caps each interval at two minutes, so only one midnight can intervene.
  const current = Math.min(elapsed, end - midnight);
  if (elapsed > current) {
    const yesterday = localDay(midnight - 1);
    days[yesterday] = (days[yesterday] ?? 0) + elapsed - current;
  }
  if (current) days[day] = (days[day] ?? 0) + current;
  const value: Activity = {
    last: end, total: (previous?.total ?? 0) + elapsed, day, days, today: days[day] ?? 0,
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

export const goalKey = 'elp-weekly-goal-v1';
export const goals = [15, 30, 60, 90, 120, 180, 300];

export function weeklyGoal(raw: string | null) {
  const minutes = Number(raw);
  return goals.includes(minutes) ? minutes : 60;
}

export function studyStats(rows: Activity[], now: number) {
  const totals = new Map<number, number>();
  // Use UTC day numbers for local calendar dates so DST does not break streaks.
  const ordinal = (key: string) => {
    const [year, month, date] = key.split('-').map(Number);
    return Date.UTC(year, month - 1, date) / 86400000;
  };
  const today = ordinal(localDay(now));
  for (const row of rows) {
    for (const [key, ms] of Object.entries(row.days ?? {[row.day]: row.today})) {
      const day = ordinal(key);
      if (day <= today) totals.set(day, (totals.get(day) ?? 0) + ms);
    }
  }
  const monday = today - (new Date(now).getDay() + 6) % 7;
  const week = Array.from({length: 7}, (_, i) => totals.get(monday + i) ?? 0);
  let best = 0, run = 0, last = -Infinity;
  // The production spread transform treats iterators as arrays. Materialize dates first.
  const orderedDays = Array.from(totals.keys()).sort((a, b) => a - b);
  for (const day of orderedDays) {
    if ((totals.get(day) ?? 0) < 60000) continue;
    run = day === last + 1 ? run + 1 : 1;
    last = day;
    best = Math.max(best, run);
  }
  return {week, elapsed: week.reduce((sum, ms) => sum + ms, 0),
    streak: last >= today - 1 ? run : 0, best, today: totals.get(today) ?? 0};
}
