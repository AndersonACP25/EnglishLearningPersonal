export const prefix = 'elp-notes-v1:';
export type Note = {text: string; updated: number};
type Local = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;

export function readNote(storage: Pick<Storage, 'getItem'>, id: string): Note | null {
  const raw = storage.getItem(prefix + id);
  if (raw === null) return null;
  const note = JSON.parse(raw);
  if (typeof note?.text !== 'string' || !Number.isSafeInteger(note.updated) ||
      note.updated < 0 || note.updated > 8640000000000000) throw new Error('Invalid note');
  return note;
}

// Compare the saved copy before replacing it, including when deleting.
export function writeNote(storage: Local, id: string, previous: Note | null, text: string | null) {
  const current = readNote(storage, id);
  if (current?.updated !== previous?.updated || current?.text !== previous?.text) return 'conflict';
  if (text === null) {
    storage.removeItem(prefix + id);
    return null;
  }
  if (!text.trim()) return previous;
  const next = {text, updated: Date.now()};
  storage.setItem(prefix + id, JSON.stringify(next));
  return next;
}
