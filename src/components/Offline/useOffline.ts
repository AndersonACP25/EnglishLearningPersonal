import {useCallback,useEffect,useState} from 'react';
import {request,supported} from './client';
import {completeSelection,validSelection,type Language,type Selection,type Estimate,type Pack,type Progress} from './model';

export function useOffline(locale:Language){
  const [selection,setSelection]=useState<Selection>(()=>completeSelection([locale]));
  const [pack,setPack]=useState<Pack|null>(null);
  const [estimate,setEstimate]=useState<Estimate|null>(null);
  const [progress,setProgress]=useState<Progress|null>(null);
  const [online,setOnline]=useState(true);
  const [available,setAvailable]=useState(false);
  const [loading,setLoading]=useState(true);
  const [estimating,setEstimating]=useState(false);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState(false);
  const [notice,setNotice]=useState<'done'|'removed'|null>(null);
  const refresh=useCallback(async()=>{
    setLoading(true);setError(false);
    const enabled=supported();setAvailable(enabled);
    try{if(enabled)setPack(await request('ELP_OFFLINE_STATUS'));}
    catch{setError(true);}
    finally{setLoading(false);}
  },[]);
  useEffect(()=>{
    const change=()=>setOnline(navigator.onLine);
    change();window.addEventListener('online',change);window.addEventListener('offline',change);
    void refresh();
    return ()=>{window.removeEventListener('online',change);window.removeEventListener('offline',change);};
  },[refresh]);
  useEffect(()=>{
    let active=true;
    setEstimate(null);setEstimating(false);
    if(!available||loading||!online||busy||!validSelection(selection))return;
    setEstimating(true);
    request('ELP_OFFLINE_ESTIMATE',selection).then(value=>{if(active)setEstimate(value);},()=>{if(active)setError(true);}).finally(()=>{if(active)setEstimating(false);});
    return ()=>{active=false;};
  },[available,loading,online,busy,selection]);
  async function download(){
    if(busy||!estimate||!online||!validSelection(selection))return;
    setBusy(true);setError(false);setNotice(null);setProgress(null);
    try{setPack(await request('ELP_OFFLINE_DOWNLOAD',selection,setProgress));setNotice('done');}
    catch{setError(true);try{setPack(await request('ELP_OFFLINE_STATUS'));}catch{/* keep last known package */}}
    finally{setBusy(false);setProgress(null);}
  }
  async function remove(){
    if(busy||!pack)return;
    setBusy(true);setError(false);setNotice(null);
    try{await request('ELP_OFFLINE_REMOVE');setPack(null);setNotice('removed');}
    catch{setError(true);}
    finally{setBusy(false);}
  }
  return {selection,setSelection,pack,estimate,progress,online,available,loading,estimating,busy,error,notice,refresh,download,remove};
}
