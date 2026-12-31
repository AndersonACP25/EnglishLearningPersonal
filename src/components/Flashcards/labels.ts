import {translate} from '@docusaurus/Translate';

export function categoryLabel(value: string): string {
  switch(value) {
    case "Personas y relaciones": return translate({id:"flashcards.category.0",message:"Personas y relaciones"});
    case "Trabajo y organización": return translate({id:"flashcards.category.1",message:"Trabajo y organización"});
    case "Aprendizaje y comunicación": return translate({id:"flashcards.category.2",message:"Aprendizaje y comunicación"});
    case "Tiempo y frecuencia": return translate({id:"flashcards.category.3",message:"Tiempo y frecuencia"});
    case "Viajes y transporte": return translate({id:"flashcards.category.4",message:"Viajes y transporte"});
    case "Compras y dinero": return translate({id:"flashcards.category.5",message:"Compras y dinero"});
    case "Entorno y clima": return translate({id:"flashcards.category.6",message:"Entorno y clima"});
    case "Bienestar y sensaciones": return translate({id:"flashcards.category.7",message:"Bienestar y sensaciones"});
    case "Cualidades y emociones": return translate({id:"flashcards.category.8",message:"Cualidades y emociones"});
    case "Acciones útiles": return translate({id:"flashcards.category.9",message:"Acciones útiles"});
    case "Verbos irregulares": return translate({id:"flashcards.category.10",message:"Verbos irregulares"});
    default: return value;
  }
}

