import type {Selection,Estimate,Pack,Progress} from './model';
type Operations={
  ELP_OFFLINE_STATUS:Pack|null;
  ELP_OFFLINE_ESTIMATE:Estimate;
  ELP_OFFLINE_DOWNLOAD:Pack;
  ELP_OFFLINE_REMOVE:null;
  ELP_OFFLINE_CANCEL:boolean;
};
export function supported(){return typeof window!=='undefined'&&window.isSecureContext&&'serviceWorker' in navigator&&'caches' in window&&typeof MessageChannel!=='undefined';}
async function controller():Promise<ServiceWorker>{
  if(!supported())throw Error('Offline storage unavailable');
  if(navigator.serviceWorker.controller)return navigator.serviceWorker.controller;
  // Wait for initial installation/claim, but fail explicitly in dev or blocked environments.
  return new Promise((resolve,reject)=>{
    const service=navigator.serviceWorker;
    const finish=()=>{clearTimeout(timer);service.removeEventListener('controllerchange',change);};
    const change=()=>{if(service.controller){finish();resolve(service.controller);}};
    const timer=window.setTimeout(()=>{finish();reject(Error('Service worker not controlling this page'));},15000);
    service.addEventListener('controllerchange',change);
    change();
  });
}
export async function request<K extends keyof Operations>(type:K,selection?:Selection,onProgress?:(value:Progress)=>void,options?:{id?:string;expectedVersion?:string}):Promise<Operations[K]>{
  const sw=await controller();
  return new Promise((resolve,reject)=>{
    const channel=new MessageChannel();
    let timer:number;
    const close=()=>{clearTimeout(timer);channel.port1.close();};
    const reset=()=>{clearTimeout(timer);timer=window.setTimeout(()=>{close();reject(Error('Offline operation timed out'));},type==='ELP_OFFLINE_DOWNLOAD'?120000:30000);};
    channel.port1.onmessage=event=>{
      const message=event.data;
      if(message?.type==='progress'){reset();onProgress?.(message);return;}
      close();
      if(message?.type==='complete')resolve(message.data);
      else reject(Error(message?.message||'Offline operation failed'));
    };
    channel.port1.onmessageerror=()=>{close();reject(Error('Invalid offline response'));};
    reset();
    try{sw.postMessage({type,selection,...options},[channel.port2]);}catch(error){close();reject(error);}
  });
}
