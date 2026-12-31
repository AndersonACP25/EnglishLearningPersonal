import {translate as t} from '@docusaurus/Translate';

export function localizedNote(base: string, fallback: string): string {
  switch (base) {
    case 'be': return t({id:"conjugation.note.be",message:"Las formas continuas de be suelen describir conducta temporal. Se usa careful como complemento."});
    case 'have': return t({id:"conjugation.note.have",message:"El continuo es natural con actividades como have lunch, no normalmente con posesión. Se usa lunch como complemento."});
    case 'know': return t({id:"conjugation.note.know",message:"Know suele evitar formas continuas cuando expresa conocimiento."});
    case 'cost': return t({id:"conjugation.note.cost",message:"Cost en el sentido de tener un precio normalmente no se usa en continuo."});
    case 'mean': return t({id:"conjugation.note.mean",message:"Mean normalmente evita el continuo en el sentido de significar."});
    case 'understand': return t({id:"conjugation.note.understand",message:"Understand suele preferir formas simples en su sentido de estado mental."});
    default: return fallback;
  }
}

