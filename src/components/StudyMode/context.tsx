import React, {createContext, useContext, useEffect, useState, type ReactNode} from 'react';
export type Kind = 'translation' | 'pronunciation' | 'example' | 'answer';
type Settings = {enabled: boolean; translation: boolean; pronunciation: boolean; example: boolean; answer: boolean};
const defaults: Settings = {enabled: false, translation: true, pronunciation: true, example: false, answer: true};
const KEY = 'elp-study-v1';
const Context = createContext({settings: defaults, update: (_value: Partial<Settings>) => {}, revision: 0, reset: () => {}, ready: false});
export function StudyProvider({children}: {children: ReactNode}) {
  const [settings, setSettings] = useState(defaults);
  const [ready, setReady] = useState(false);
  const [revision, setRevision] = useState(0);
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || '{}');
      setSettings({...defaults, ...Object.fromEntries(Object.keys(defaults).filter(key => typeof saved?.[key] === 'boolean').map(key => [key, saved[key]]))});
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) try {localStorage.setItem(KEY, JSON.stringify(settings));} catch {}
  }, [settings, ready]);
  const update = (value: Partial<Settings>) => {
    setSettings(previous => ({...previous, ...value}));
    setRevision(previous => previous + 1);
  };
  return <Context.Provider value={{settings, update, revision, reset: () => setRevision(value => value + 1), ready}}>{children}</Context.Provider>;
}
export const useStudy = () => useContext(Context);
