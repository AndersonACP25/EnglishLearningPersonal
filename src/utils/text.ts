export function plainEnglish(text: string) {
  return text.replace(/\s*\[[^\]]*\]/g, '').trim();
}
