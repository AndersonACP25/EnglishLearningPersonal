import React from 'react';
import {useStudy, type Kind} from './context';
import styles from './styles.module.css';
const fields: {key: Kind; label: string}[] = [
  {key: 'translation', label: 'Traducciones'},
  {key: 'pronunciation', label: 'Pronunciaciones'},
  {key: 'example', label: 'Ejemplos'},
  {key: 'answer', label: 'Respuestas'}
];
export default function Toolbar({action}: {action?: React.ReactNode}) {
  const {settings, update, reset, ready} = useStudy();
  return <section className={styles.toolbar} aria-label="Modo de estudio">
    <div className={styles.heading}><strong>Modo de estudio</strong><div className={styles.headingActions}>{action}<button type="button" disabled={!ready} aria-pressed={settings.enabled} className="button button--outline button--primary button--sm" onClick={() => update({enabled: !settings.enabled})}>{settings.enabled ? 'Volver a lectura' : 'Activar estudio'}</button></div></div>
    {settings.enabled && <>
      <p>Elige qué información ocultar en las tablas compatibles. Pulsa Ver para revelar cada celda.</p>
      <div className={styles.options}>{fields.map(({key,label}) => <label key={key}><input type="checkbox" checked={settings[key]} onChange={event => update({[key]: event.target.checked})}/> Ocultar {label.toLowerCase()}</label>)}</div>
      <button type="button" className="button button--secondary button--sm" onClick={reset}>Ocultar de nuevo</button>
    </>}
  </section>;
}
