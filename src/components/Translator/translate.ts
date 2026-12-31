export type Translation = {text: string; phonetics: string[]};
export async function translate(text: string, direction: 'es-en' | 'en-es', signal: AbortSignal): Promise<Translation> {
  const input = text.trim();
  if (!input || new TextEncoder().encode(input).length > 500) throw new Error('Escribe entre 1 y 500 bytes de texto.');
  const params = new URLSearchParams({q: input, langpair: direction === 'es-en' ? 'es|en' : 'en|es'});
  const response = await fetch('https://api.mymemory.translated.net/get?' + params, {signal});
  if (!response.ok) throw new Error('El servicio de traducción no está disponible.');
  const data = await response.json();
  if (Number(data.responseStatus) !== 200 || typeof data.responseData?.translatedText !== 'string') throw new Error('No se pudo traducir. Es posible que se haya alcanzado el límite del servicio.');
  const decoded = new DOMParser().parseFromString(data.responseData.translatedText, 'text/html').body.textContent || '';
  const english = direction === 'es-en' ? decoded : input;
  let phonetics: string[] = [];
  if (/^[a-z]+(?:[-'][a-z]+)*$/i.test(english.trim())) {
    try {
      const dictionary = await fetch('https://api.dictionaryapi.dev/api/v2/entries/en/' + encodeURIComponent(english.trim().toLowerCase()), {signal});
      if (dictionary.ok) {
        const entries = await dictionary.json();
        if (Array.isArray(entries)) phonetics = Array.from(new Set<string>(entries.flatMap(entry => [entry.phonetic, ...(entry.phonetics || []).map((p: {text?: string}) => p.text)]).filter((p: unknown) => typeof p === 'string' && p)));
      }
    } catch (error) {if (signal.aborted) throw error;}
  }
  return {text: decoded, phonetics};
}
