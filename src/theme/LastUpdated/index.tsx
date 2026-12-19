import React, {type ComponentProps} from 'react';
import Original from '@theme-original/LastUpdated';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {translate} from '@docusaurus/Translate';

// Development uses a fixed preview date rather than Docusaurus' simulated date.
// Production continues to display real Git file history.
const releaseDate='2026-12-19';
export default function LastUpdated(props:ComponentProps<typeof Original>){
  const {i18n:{currentLocale}}=useDocusaurusContext();
  if(process.env.NODE_ENV!=='development')return <Original {...props}/>;
  const date=new Intl.DateTimeFormat(currentLocale,{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(releaseDate+'T00:00:00Z'));
  return <span className="theme-last-updated">{translate({id:'elp.lastUpdated',message:'Última actualización'})}: <time dateTime={releaseDate}>{date}</time></span>;
}
