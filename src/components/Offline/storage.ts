import {availableBytes} from './model';
export type StorageInfo={usage:number|null;free:number|null;persistent:boolean|null};
export async function storageInfo():Promise<StorageInfo>{
  const storage=navigator.storage;
  let usage:number|null=null,free:number|null=null,persistent:boolean|null=null;
  try{if(storage?.estimate){const estimate=await storage.estimate();usage=estimate.usage??null;free=availableBytes(estimate.usage,estimate.quota);}}catch{}
  try{if(storage?.persisted)persistent=await storage.persisted();}catch{}
  return {usage,free,persistent};
}
export async function persistStorage(){try{return !!navigator.storage?.persist&&await navigator.storage.persist();}catch{return false;}}
