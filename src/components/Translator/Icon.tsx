import React from 'react';

type IconName = 'swap' | 'clear' | 'audio' | 'copy' | 'stop';
export default function Icon({name}: {name: IconName}) {
  const paths: Record<IconName, string> = {swap:'M4 7h15m-4-4 4 4-4 4M20 17H5m4-4-4 4 4 4',clear:'M6 6l12 12M18 6 6 18',audio:'M3 9h4l5-4v14l-5-4H3z M16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14',copy:'M9 9h11v12H9z M5 15H4V3h12v2',stop:'M6 6h12v12H6z'};
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg>;
}
