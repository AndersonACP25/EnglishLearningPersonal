import {useEffect, useMemo, useState} from 'react';
import {useAllDocsData} from '@docusaurus/plugin-content-docs/client';
import {readSearchIndex, resolveDocuments, prepareDocuments} from './search';

export function useSearchIndex(indexData?: unknown) {
  const docsData = useAllDocsData();
  const [loaded, setLoaded] = useState<unknown>(indexData);
  const [loadError, setLoadError] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let active = true;
    setReady(true);
    setLoaded(indexData);
    setLoadError(false);
    if (indexData && typeof (indexData as PromiseLike<unknown>).then === 'function') {
      Promise.resolve(indexData).then(value => {if (active) setLoaded(value);}, () => {if (active) {setLoaded(null); setLoadError(true);}});
    }
    return () => {active = false;};
  }, [indexData]);
  const documents = useMemo(() => resolveDocuments(prepareDocuments(readSearchIndex(loaded)), docsData), [loaded, docsData]);
  const waiting = Boolean(loaded && typeof (loaded as PromiseLike<unknown>).then === 'function');
  return {documents, loadError, ready, waiting};
}
