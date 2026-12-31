import type {Lesson} from '../Progress/model';
import {lessonCopy, lessonText} from './lesson';

type Options = {
  lessons: Lesson[];
  base: string;
  format: 'txt' | 'md' | 'pdf';
  answers: boolean;
  signal: AbortSignal;
  progress: (count: number) => void;
};

// Keep only one fetched page at a time. Only printing needs the full DOM.
export async function collectLessons({lessons, base, format, answers, signal, progress}: Options) {
  const book = document.createElement('div');
  const sections: string[] = [];
  for (let index = 0; index < lessons.length; index++) {
    const lesson = lessons[index];
    signal.throwIfAborted();
    const path = base.replace(/\/$/, '') + lesson.route;
    const response = await fetch(path, {signal, mode: 'same-origin'});
    if (!response.ok) throw new Error(path);
    const page = new DOMParser().parseFromString(await response.text(), 'text/html');
    const source = page.querySelector<HTMLElement>('.theme-doc-markdown');
    if (!source?.querySelector('h1')) throw new Error(path);
    source.querySelectorAll('a[href]').forEach(link => {
      link.setAttribute('href', new URL(link.getAttribute('href')!, response.url || location.origin + path).href);
    });
    const copy = lessonCopy(source, answers);
    if (format === 'pdf') book.appendChild(copy);
    else sections.push(lessonText(copy, format).trim());
    progress(index + 1);
  }
  signal.throwIfAborted();
  return format === 'pdf' ? book : sections.join('\n\n---\n\n') + '\n';
}
