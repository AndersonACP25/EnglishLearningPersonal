import type {Question} from './questions';

export function normalizeAnswer(value: string): string {
  return value.normalize('NFC').toLowerCase().replace(/[‘’]/g, "'")
    .replace(/(?<!\d)[.,]|[.,](?!\d)|[¿?¡!;:]/g, '').replace(/\s+/g, ' ').trim();
}

export function isCorrect(question: Question, answer: string): boolean {
  const normalized = normalizeAnswer(answer);
  return normalized.length > 0 && question.answers.some(value => normalizeAnswer(value) === normalized);
}

export type Attempt = {question: Question; answer: string; correct: boolean};
export function summarize(attempts: Attempt[]) {
  const correct = attempts.filter(item => item.correct).length;
  return {correct, total: attempts.length, percentage: attempts.length ? Math.round(correct / attempts.length * 100) : 0};
}
