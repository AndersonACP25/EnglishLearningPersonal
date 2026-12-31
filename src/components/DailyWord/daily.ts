export type Word = {id:string; english:string; spanish:string; pronunciation:string; example:string};

export function localDateKey(date: Date) {
  return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000;
}

// 37 is coprime with the 100-card deck and alternates topics.
export function wordForDay(words: Word[], day: number) {
  return words[((day * 37) % words.length + words.length) % words.length];
}

export function choices(words: Word[], day: number) {
  const options = [0, 1, 2].map(offset => wordForDay(words, day + offset));
  const pivot = Math.abs(day % 3);
  return options.slice(pivot).concat(options.slice(0, pivot));
}
