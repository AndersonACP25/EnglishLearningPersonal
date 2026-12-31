import {translate as t} from '@docusaurus/Translate';
import React, {useEffect, useRef, useState} from 'react';
import {useConnection} from '../Offline/useConnection';
import {useSpeech} from '../Pronunciation/useSpeech';
import {translate, type Translation} from './translate';
import {copyText} from '../../utils/clipboard';
import {localizedError} from './errors';

type Direction = 'es-en' | 'en-es';

export function useTranslator() {
  const online=useConnection();
  const [input,setInput] = useState('');
  const [direction,setDirection] = useState<Direction>('es-en');
  const [result,setResult] = useState<Translation|null>(null);
  const [loading,setLoading] = useState(false);
  const [error,setError] = useState('');
  const [rate,setRate] = useState(.8);
  const [accent,setAccent] = useState('en-US');
  const [copied,setCopied] = useState(false);
  const request = useRef<AbortController|null>(null);
  const speech = useSpeech();
  const inputRef = useRef<HTMLTextAreaElement>(null);
  useEffect(() => () => request.current?.abort(), []);
  const bytes = new TextEncoder().encode(input.trim()).length;
  const valid = bytes > 0 && bytes <= 500;
  const source = direction === 'es-en' ? t({id:"translator.spanish",message:"Español"}) : t({id:"translator.english",message:"Inglés"});
  const target = direction === 'es-en' ? t({id:"translator.english",message:"Inglés"}) : t({id:"translator.spanish",message:"Español"});
  const english = direction === 'es-en' ? result?.text || '' : input;
  function resetResult() {
    request.current?.abort(); request.current = null; speech.stop();
    setResult(null); setError(''); setLoading(false); setCopied(false);
  }
  function swap() {
    const next = result?.text ?? input;
    resetResult(); setDirection(value => value === 'es-en' ? 'en-es' : 'es-en'); setInput(next); inputRef.current?.focus();
  }
  async function submit(event: React.FormEvent) {
    event.preventDefault(); if (!valid || loading || !online) return; resetResult();
    const controller = new AbortController(); request.current = controller; setLoading(true);
    const timer = window.setTimeout(() => controller.abort(), 15000);
    try {const value = await translate(input,direction,controller.signal); if (request.current === controller) setResult(value);}
    catch (e) {if (request.current === controller) setError(controller.signal.aborted ? t({id:"translator.timeout",message:"La consulta tardó demasiado. Intenta nuevamente."}) : localizedError(e));}
    finally {window.clearTimeout(timer); if (request.current === controller) setLoading(false);}
  }
  function listen(text: string, isEnglish: boolean) {if (speech.speaking) speech.stop(); else speech.speak(text,isEnglish ? accent : 'es-ES',rate,'');}
  async function copy() {if (!result) return; try {await copyText(result.text); setCopied(true);} catch {setError(t({id:"translator.copyError",message:"No se pudo copiar automáticamente. Selecciona el texto para copiarlo."}));}}
  return {online, input, setInput, direction, result, loading, error, rate, setRate, accent, setAccent, copied, speech, inputRef, bytes, valid, source, target, english, resetResult, swap, submit, listen, copy};
}
