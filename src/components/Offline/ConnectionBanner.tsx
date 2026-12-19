import React from 'react';
import Link from '@docusaurus/Link';
import {translate} from '@docusaurus/Translate';
import {useConnection} from './useConnection';
import styles from './connection.module.css';

export default function ConnectionBanner(){
  const online=useConnection();
  if(online)return null;
  return <aside className={styles.banner} aria-label={translate({id:'connection.title',message:'Estado de conexión'})} data-testid="connection-banner">
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M3 3l18 18M2 8.8a16 16 0 0 1 3.2-2M8.5 4.8A16 16 0 0 1 22 8.8M5 12a11 11 0 0 1 4-2.1M14 10a11 11 0 0 1 5 2M8.5 15.5a5 5 0 0 1 7 0M12 19h.01"/></svg>
    <span role="status">{translate({id:'connection.offline',message:'Sin conexión. Puedes consultar el contenido disponible en este dispositivo.'})}</span>
    <Link to="/offline">{translate({id:'connection.manage',message:'Ver descargas'})}</Link>
  </aside>;
}
