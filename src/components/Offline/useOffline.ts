import {useCallback,useEffect,useRef,useState} from 'react';
import {request,supported} from './client';
import {storageInfo,persistStorage,type StorageInfo} from './storage';
import {useConnection} from './useConnection';
import {completeSelection,validSelection,type Language,type Selection,type Estimate,type Pack,type Progress} from './model';

export function useOffline(locale:Language){
  const [selection,setSelection]=useState<Selection>(()=>completeSelection([locale]));
  const [pack,setPack]=useState<Pack|null>(null);
  const [estimate,setEstimate]=useState<Estimate|null>(null);
  const [progress,setProgress]=useState<Progress|null>(null);
  const online=useConnection();
  const [available,setAvailable]=useState(false);
  const [loading,setLoading]=useState(true);
  const [estimating,setEstimating]=useState(false);
  const [busy,setBusy]=useState(false);
  const [cancelling,setCancelling]=useState(false);
  const [storage,setStorage]=useState<StorageInfo|null>(null);
  const downloadId=useRef<string|null>(null);
  const lock=useRef(false);
  const refreshStorage=useCallback(async()=>setStorage(await storageInfo()),[]);
  const [error,setError]=useState(false);
  const [notice,setNotice]=useState<'done'|'removed'|'cancelled'|'persisted'|'notPersisted'|null>(null);
  const refresh=useCallback(async()=>{
    setLoading(true);setError(false);
    const enabled=supported();setAvailable(enabled);
    try{if(enabled){setPack(await request('ELP_OFFLINE_STATUS'));await refreshStorage();}}
    catch{setError(true);}
    finally{setLoading(false);}
  },[refreshStorage]);
  useEffect(()=>{
    void refresh();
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
    if(lock.current||busy||!estimate||!online||!validSelection(selection))return;
    lock.current=true;
    const id=crypto.randomUUID();downloadId.current=id;
    setBusy(true);setError(false);setNotice(null);setProgress(null);setCancelling(false);
    try{setPack(await request('ELP_OFFLINE_DOWNLOAD',selection,setProgress,{id,expectedVersion:estimate.version}));setNotice('done');}
    catch(error){if(error instanceof Error&&error.message==='ELP_CANCELLED')setNotice('cancelled');else setError(true);try{setPack(await request('ELP_OFFLINE_STATUS'));}catch{/* keep last known package */}}
    finally{downloadId.current=null;lock.current=false;setBusy(false);setProgress(null);setCancelling(false);void refreshStorage();}
  }
  async function cancel(){
    if(!downloadId.current||cancelling)return;
    setCancelling(true);
    try{const accepted=await request('ELP_OFFLINE_CANCEL',undefined,undefined,{id:downloadId.current});if(!accepted)setCancelling(false);}
    catch{setError(true);setCancelling(false);}
  }
  async function persist(){
    const granted=await persistStorage();setNotice(granted?'persisted':'notPersisted');await refreshStorage();
  }
  async function remove(){
    if(lock.current||busy||!pack)return;
    lock.current=true;setBusy(true);setError(false);setNotice(null);
    try{await request('ELP_OFFLINE_REMOVE');setPack(null);setNotice('removed');}
    catch{setError(true);}
    finally{lock.current=false;setBusy(false);void refreshStorage();}
  }
  return {selection,setSelection,pack,estimate,progress,online,available,loading,estimating,busy,error,notice,refresh,download,remove,cancel,cancelling,storage,persist};
}
