import {translate as t} from '@docusaurus/Translate';
import {useEffect, useRef, useState} from 'react';

export function useSpeech() {
  const [supported, setSupported] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [speaking, setSpeaking] = useState(false);
  const [error, setError] = useState('');
  const current = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) return;
    const synth = window.speechSynthesis;
    setSupported(true);
    const refresh = () => setVoices(synth.getVoices().filter(voice => /^en(?:[-_]|$)/i.test(voice.lang)));
    refresh();
    synth.addEventListener('voiceschanged', refresh);
    return () => {
      synth.removeEventListener('voiceschanged', refresh);
      if (current.current) {
        current.current.onend = null;
        current.current.onerror = null;
        current.current = null;
        synth.cancel();
      }
    };
  }, []);

  function stop() {
    if (current.current) {
      current.current.onend = null;
      current.current.onerror = null;
      current.current = null;
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  }

  function speak(text: string, lang: string, rate: number, voiceURI: string) {
    if (!supported || !text.trim()) return;
    stop();
    setError('');
    const synth = window.speechSynthesis;
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(text.trim());
    utterance.lang = lang;
    utterance.rate = rate;
    const selected = voices.find(voice => voice.voiceURI === voiceURI && voice.lang.toLowerCase().replace('_', '-') === lang.toLowerCase());
      // Prefer the requested accent; allow the browser to select a fallback.
    const matching = selected || synth.getVoices().find(voice => voice.lang.toLowerCase().replace('_', '-') === lang.toLowerCase());
    if (matching) utterance.voice = matching;
    current.current = utterance;
    utterance.onend = () => {
      if (current.current !== utterance) return;
      current.current = null;
      setSpeaking(false);
    };
    utterance.onerror = event => {
      if (current.current !== utterance) return;
      current.current = null;
      setSpeaking(false);
      if (!['canceled', 'interrupted'].includes(event.error)) setError(t({id:"audio.playError",message:"No se pudo reproducir el audio. Comprueba las voces del idioma en el dispositivo y vuelve a intentarlo."}));
    };
    try {
      setSpeaking(true);
      synth.speak(utterance);
    } catch {
      current.current = null;
      setSpeaking(false);
      setError(t({id:"audio.startError",message:"No se pudo iniciar el audio en este navegador."}));
    }
  }

  return {supported, voices, speaking, error, speak, stop};
}
