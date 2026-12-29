import {useEffect, useState} from 'react';
import {record, studyClock} from './activity';

export function useStudyTime(id?: string) {
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    setFailed(false);
    if (!id) return;
    function save(end: number, elapsed: number) {
      try { record(window.localStorage, id!, end, elapsed); }
      catch { setFailed(true); }
    }
    const clock = studyClock(save);
    const pause = () => clock.pause(Date.now());
    const active = () => !document.hidden && document.hasFocus();
    const interact = () => { if (active()) clock.interact(Date.now()); };
    const sync = () => active() ? interact() : pause();
    const inputs = ['pointerdown', 'keydown', 'scroll', 'touchstart'];
    if (active()) save(Date.now(), 0);
    interact();
    inputs.forEach(name => window.addEventListener(name, interact, {capture: true, passive: true}));
    window.addEventListener('focus', sync);
    window.addEventListener('blur', pause);
    window.addEventListener('pagehide', pause);
    window.addEventListener('pageshow', sync);
    document.addEventListener('visibilitychange', sync);
    const timer = window.setInterval(() => {
      if (active()) clock.flush(Date.now());
      else pause();
    }, 15000);
    return () => {
      window.clearInterval(timer);
      inputs.forEach(name => window.removeEventListener(name, interact, true));
      window.removeEventListener('focus', sync);
      window.removeEventListener('blur', pause);
      window.removeEventListener('pagehide', pause);
      window.removeEventListener('pageshow', sync);
      document.removeEventListener('visibilitychange', sync);
      pause();
    };
  }, [id]);
  return failed;
}
