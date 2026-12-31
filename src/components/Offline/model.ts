export const groups=['fundamentals','present-communication','pronunciation','verb-tenses','grammar','vocabulary','professional-english','tools'] as const;
export type Group=typeof groups[number];
export type Language='es'|'en';
export type Selection={languages:Language[];groups:Group[]};
export type Estimate={version:string;resources:number;bytes:number};
export type Pack=Estimate&{selection:Selection;count:number;name:string;downloadedAt?:string};
export type Progress={done:number;total:number;bytes:number;totalBytes:number};
export function completeSelection(languages:Language[]):Selection{return {languages:[...languages],groups:[...groups]};}
export function toggle<T>(values:readonly T[],value:T,checked:boolean):T[]{return checked?Array.from(new Set([...values,value])):values.filter(x=>x!==value);}
export function validSelection(value:Selection){return value.languages.length>0&&value.groups.length>0&&value.languages.every(x=>x==='es'||x==='en')&&value.groups.every(x=>groups.includes(x));}
export function percentage(p:Progress){return p.total>0?Math.min(100,Math.max(0,Math.round(p.done/p.total*100))):0;}
export function formatSize(bytes:number,locale:string){return new Intl.NumberFormat(locale,{maximumFractionDigits:2}).format(bytes/1000000)+' MB';}

// Version comparison uses the emitted content digest, not dates or semantic version.
export function updateAvailable(pack:Pack|null,estimate:Estimate|null){return !!pack&&!!estimate&&pack.version!==estimate.version;}
export function sameSelection(a:Selection,b:Selection){return Array.from(new Set(a.languages)).sort().join(',')===Array.from(new Set(b.languages)).sort().join(',')&&Array.from(new Set(a.groups)).sort().join(',')===Array.from(new Set(b.groups)).sort().join(',');}
export function availableBytes(usage?:number,quota?:number){return typeof usage==='number'&&typeof quota==='number'&&Number.isFinite(usage)&&Number.isFinite(quota)?Math.max(0,quota-usage):null;}
