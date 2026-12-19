import {translate} from '@docusaurus/Translate';
import React from 'react';
import {useStudy, type Kind} from './context';
import styles from './styles.module.css';
const fields: {key: Kind; label: string}[] = [
  {key: 'translation', label: translate({id:"study.hide.translation",message:"Ocultar traducciones"})},
  {key: 'pronunciation', label: translate({id:"study.hide.pronunciation",message:"Ocultar pronunciaciones"})},
  {key: 'example', label: translate({id:"study.hide.example",message:"Ocultar ejemplos"})},
  {key: 'answer', label: translate({id:"study.hide.answer",message:"Ocultar respuestas"})}
];
export default function Toolbar({action}: {action?: React.ReactNode}) {
  const {settings, update, reset, ready} = useStudy();
  return <section className={styles.toolbar} aria-label={translate({id:"study.title",message:"Modo de estudio"})}>
    <div className={styles.heading}><strong>{translate({id:"study.title",message:"Modo de estudio"})}</strong><div className={styles.headingActions}>{action}<button type="button" disabled={!ready} aria-pressed={settings.enabled} className="button button--outline button--primary button--sm" onClick={() => update({enabled: !settings.enabled})}>{settings.enabled ? translate({id:"study.read",message:"Volver a lectura"}) : translate({id:"study.enable",message:"Activar estudio"})}</button></div></div>
    {settings.enabled && <>
      <p>{translate({id:"study.help",message:"Elige qué información ocultar en las tablas compatibles. Pulsa Ver para revelar cada celda."})}</p>
      <div className={styles.options}>{fields.map(({key,label}) => <label key={key}><input type="checkbox" checked={settings[key]} onChange={event => update({[key]: event.target.checked})}/> {label}</label>)}</div>
      <button type="button" className="button button--secondary button--sm" onClick={reset}>{translate({id:"study.reset",message:"Ocultar de nuevo"})}</button>
    </>}
  </section>;
}
