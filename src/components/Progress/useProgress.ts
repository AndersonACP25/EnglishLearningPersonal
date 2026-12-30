import {restored} from '../Backup/backup';
import {useEffect, useState} from 'react';
import {usePluginData} from '@docusaurus/useGlobalData';
import {prefix, readEntries, saveStatus, type Lesson, type Entries, type Status} from './model';

export function useProgress() {
  const {lessons} = usePluginData('elp-local-search') as {lessons: Lesson[]};
  const [entries, setEntries] = useState<Entries>({});
  const [ready, setReady] = useState(false);
  const [warning, setWarning] = useState(false);

  function refresh() {
    try {
      const result = readEntries(lessons, window.localStorage);
      setEntries(result.entries);
      setWarning(result.invalid);
    } catch { setWarning(true); }
    setReady(true);
  }

  useEffect(() => {
    refresh();
    function sync(event: StorageEvent) {
      if (!event.key || event.key.startsWith(prefix)) refresh();
    }
    window.addEventListener('storage', sync);
    window.addEventListener('pageshow', refresh);
    window.addEventListener(restored, refresh);
    return () => {
      window.removeEventListener('storage', sync);
      window.removeEventListener('pageshow', refresh);
      window.removeEventListener(restored, refresh);
    };
  }, [lessons]);

  function change(id: string, status: Status) {
    try {
      saveStatus(window.localStorage, id, status);
      refresh();
    } catch { setWarning(true); }
  }
  return {lessons, entries, ready, warning, change};
}
