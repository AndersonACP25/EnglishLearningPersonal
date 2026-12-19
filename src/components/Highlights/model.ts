export const colors = ['yellow','green','blue','pink'] as const;
export type Color = typeof colors[number];
export type Highlight = {id:string; start:number; end:number; quote:string; color:Color};
export const STORAGE_KEY = 'elp-highlights-v1';
export function valid(value: unknown): value is Highlight {
  if (!value || typeof value !== 'object') return false;
  const h = value as Partial<Highlight>;
  return typeof h.id === 'string' && typeof h.start === 'number' && typeof h.end === 'number' &&
    Number.isSafeInteger(h.start) && Number.isSafeInteger(h.end) && h.start >= 0 && h.end > h.start &&
    typeof h.quote === 'string' && h.quote.length === h.end - h.start && h.quote.length <= 2000 &&
    colors.includes(h.color as Color);
}
export function readHighlights(raw:string|null, key:string): Highlight[] {
  try {
    const data = JSON.parse(raw || '{}');
    const list = Object.prototype.hasOwnProperty.call(data || {}, key) ? data[key] : [];
    return Array.isArray(list) ? list.filter(valid).slice(0,100) : [];
  } catch {return [];}
}
export function updateHighlights(raw:string|null,key:string,items:Highlight[]): string {
  let data:Record<string,unknown> = {};
  try {const parsed=JSON.parse(raw || '{}'); if(parsed && typeof parsed==='object' && !Array.isArray(parsed)) data=parsed;} catch {}
  return JSON.stringify({...data,[key]:items.filter(valid).slice(0,100)});
}
// Exact offsets first; relocate only when the quote is unique. Never guess an ambiguous match.
export function locate(text:string, h:Highlight): {start:number;end:number}|null {
  if(text.slice(h.start,h.end)===h.quote) return {start:h.start,end:h.end};
  const start=text.indexOf(h.quote);
  return start>=0 && text.indexOf(h.quote,start+1)===-1 ? {start,end:start+h.quote.length} : null;
}
export function overlaps(a:{start:number;end:number},b:{start:number;end:number}) {
  return a.start<b.end && b.start<a.end;
}
