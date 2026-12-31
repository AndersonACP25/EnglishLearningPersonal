import {bestPrefix, validPoints} from '../Exams/history';
import {prefix as notes, readNote} from '../Notebook/store';
import {prefix as progress, readEntries, type Lesson} from '../Progress/model';
import {activityPrefix as activity, goalKey, goals, readActivity} from '../Progress/activity';

export const maxBytes = 16 * 1024 * 1024;
export const restored = 'elp-backup-restored';
type Local = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;
type Kind = 'notes' | 'progress' | 'activity' | 'goal' | 'exam';
type Item = {key: string; title: string; kind: Kind; value: unknown};
export type Change = {item: Item; before: string | null; after: string};

function catalog(lessons: Lesson[]) {
  const keys = new Map<string, {title: string; kind: Kind; lesson?: Lesson}>();
  keys.set(goalKey, {title: '', kind: 'goal'});
  for (const lesson of lessons) {
    const {title, id, category} = lesson;
    if (category) keys.set(bestPrefix + category, {title:category, kind:'exam'});
    keys.set(notes + id, {kind:'notes', title, lesson});
    keys.set(progress + id, {kind:'progress', title, lesson});
    keys.set(activity + id, {kind:'activity', title, lesson});
  }
  return keys;
}

function validDay(key: string) {
  if (!/^\d{4}-\d{1,2}-\d{1,2}$/.test(key)) return false;
  const [y,m,d] = key.split('-').map(Number);
  const date = new Date(Date.UTC(y,m-1,d));
  return [date.getUTCFullYear(), date.getUTCMonth()+1, date.getUTCDate()].join('-') === key;
}

// Read only known keys, and rebuild every value from validated fields.
function validate(kind: Kind, value: unknown, lesson?: Lesson) {
  if (kind === 'exam') {
    if (!validPoints(value)) throw new Error('exam');
    return value;
  }
  if (kind === 'goal') {
    if (typeof value !== 'number' || !goals.includes(value)) throw new Error('goal');
    return value;
  }
  if (!lesson || !value || typeof value !== 'object' || Array.isArray(value)) throw new Error('record');
  const storage = {getItem: () => JSON.stringify(value)};
  if (kind === 'notes') {
    const note = readNote(storage, lesson.id);
    if (!note?.text.trim()) throw new Error('note');
    return {text:note.text, updated:note.updated};
  }
  if (kind === 'progress') {
    const result = readEntries([lesson], storage);
    if (result.invalid) throw new Error('progress');
    return result.entries[lesson.id];
  }
  const row = readActivity(storage, lesson.id);
  if (!row || !validDay(row.day) || !row.days) throw new Error('activity');
  const {day, today, days, total, last} = row;
  if (Object.keys(days).some(key => !validDay(key)) ||
      (days[day] ?? 0) !== today || Object.values(days).reduce((a,b)=>a+b,0) > total) {
    throw new Error('daily totals');
  }
  return {last, total, day, days, today};
}

export function exportBackup(storage: Local, lessons: Lesson[]) {
  const records = [];
  for (const [key, meta] of Array.from(catalog(lessons).entries())) {
    const raw = storage.getItem(key);
    if (raw !== null) records.push({key, value: validate(meta.kind, JSON.parse(raw), meta.lesson)});
  }
  return JSON.stringify({format:'elp-study', version:1, created:Date.now(), records});
}

export function previewBackup(source: string, storage: Local, lessons: Lesson[]) {
  const data = JSON.parse(source);
  const keys = catalog(lessons);
  if (data?.format !== 'elp-study' || data.version !== 1 || !Array.isArray(data.records) ||
      data.records.length > keys.size || !Number.isSafeInteger(data.created) ||
      data.created < 0 || data.created > 8640000000000000) throw new Error('format');
  const changes: Change[] = [];
  let identical = 0;
  for (const record of data.records) {
    const key = record?.key;
    const meta = keys.get(key);
    if (!meta) throw new Error('unknown or duplicate key');
    keys.delete(key);
    const value = validate(meta.kind, record.value, meta.lesson);
    const before = storage.getItem(key);
    const after = JSON.stringify(value);
    if (before === after) identical++;
    else changes.push({item:{key, title:meta.title, kind:meta.kind, value}, before, after});
  }
  return {changes, identical, created:data.created as number};
}

export function applyBackup(storage: Local, changes: Change[]) {
  if (changes.some(c => storage.getItem(c.item.key) !== c.before)) return 'stale';
  const written: Change[] = [];
  try {
    for (const change of changes) {
      storage.setItem(change.item.key, change.after);
      written.push(change);
    }
    return 'saved';
  } catch {
    let partial = false;
    for (const {item, before, after} of written.reverse()) {
      try {
        if (storage.getItem(item.key) !== after) { partial = true; continue; }
        if (before === null) storage.removeItem(item.key);
        else storage.setItem(item.key, before);
      } catch { partial = true; }
    }
    return partial ? 'partial' : 'failed';
  }
}

export function selectedChanges(changes: Change[], replacements: ReadonlySet<string>) {
  return changes.filter(change => change.before === null || replacements.has(change.item.key));
}
