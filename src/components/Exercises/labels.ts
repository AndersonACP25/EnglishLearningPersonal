import {translate} from '@docusaurus/Translate';

export function categoryLabel(value: string): string {
  switch(value) {
    case "Gramática": return translate({id:"exercises.category.grammar",message:"Gramática"});
    case "Vocabulario": return translate({id:"exercises.category.vocabulary",message:"Vocabulario"});
    case "Traducción": return translate({id:"exercises.category.translation",message:"Traducción"});
    default: return value;
  }
}

