import React,{useEffect,useRef} from 'react';
import {translate} from '@docusaurus/Translate';
import {colors,type Color} from './model';
import {labels} from './labels';
import styles from './styles.module.css';

export default function Palette({add, dismiss, error}: {add: (color: Color) => void; dismiss: () => void; error: string}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function position() {
      const node = ref.current;
      const selection = window.getSelection();
      if (!node || !selection?.rangeCount) return;
      const rect = selection.getRangeAt(0).getBoundingClientRect();
      node.style.visibility = rect.bottom < 0 || rect.top > innerHeight ? 'hidden' : 'visible';
      const x = rect.left + (rect.width - node.offsetWidth) / 2;
      node.style.left = Math.max(8, Math.min(x, innerWidth - node.offsetWidth - 8)) + 'px';
      const above = rect.top - node.offsetHeight - 12;
      node.style.top = (above > 68 ? above : Math.min(rect.bottom + 12, innerHeight - node.offsetHeight - 8)) + 'px';
    }
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') dismiss();
    }
    position();
    window.addEventListener('scroll', position, true);
    window.addEventListener('resize', position);
    document.addEventListener('keydown', escape);
    return () => {
      window.removeEventListener('scroll', position, true);
      window.removeEventListener('resize', position);
      document.removeEventListener('keydown', escape);
    };
  }, [dismiss]);
  return <div ref={ref} className={styles.palette} data-testid="highlight-palette" role="group"
    aria-label={translate({id:'highlight.title',message:'Resaltados'})}
    onPointerDown={event => event.preventDefault()}>
    {colors.map(color => <button key={color} type="button" className={styles[color]}
      aria-label={labels()[color]} title={labels()[color]} onClick={() => add(color)}>
      <span className={styles.swatch}/>
    </button>)}
    <button type="button" aria-label={translate({id:'reader.close',message:'Cerrar paleta'})} onClick={dismiss}>×</button>
    {error && <small role="alert">{error}</small>}
  </div>;
}
