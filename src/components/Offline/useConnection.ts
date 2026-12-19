import {useEffect,useState} from 'react';

export function useConnection(){
  const [online,setOnline]=useState(true);
  useEffect(()=>{
    const change=()=>setOnline(navigator.onLine);
    change();
    window.addEventListener('online',change);
    window.addEventListener('offline',change);
    return ()=>{window.removeEventListener('online',change);window.removeEventListener('offline',change);};
  },[]);
  return online;
}
