export type Lesson = {id: string; route: string; title: string; category: string; number: number};
export type Status = 'pending' | 'active' | 'done';
export type Entries = Record<string, {status: 'active' | 'done'; updated: number}>;
export const prefix = 'elp-progress-v1:';

export function readEntries(lessons: Lesson[], storage: Pick<Storage, 'getItem'>) {
  const entries: Entries = {};
  let invalid = false;
  for (const {id} of lessons) {
    const raw = storage.getItem(prefix + id);
    if (raw === null) continue;
    try {
      const value = JSON.parse(raw);
      if ((value?.status === 'active' || value?.status === 'done') && Number.isSafeInteger(value.updated) && value.updated >= 0) {
        entries[id] = {status: value.status, updated: value.updated};
      } else invalid = true;
    } catch { invalid = true; }
  }
  return {entries, invalid};
}

export function saveStatus(storage: Pick<Storage, 'setItem' | 'removeItem'>, id: string, status: Status) {
  if (status === 'pending') storage.removeItem(prefix + id);
  else storage.setItem(prefix + id, JSON.stringify({status, updated: Date.now()}));
}

export function summarize(lessons: Lesson[], entries: Entries) {
  const done = lessons.filter(l => entries[l.id]?.status === 'done').length;
  const active = lessons.filter(l => entries[l.id]?.status === 'active')
    .sort((a, b) => entries[b.id].updated - entries[a.id].updated);
  const total = lessons.length;
  return {total, done, active: active.length, pending: total - done - active.length,
    percent: total ? Math.floor(done * 100 / total) : 0, resume: active[0]};
}
