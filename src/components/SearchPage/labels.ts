import {translate} from '@docusaurus/Translate';

// Stable taxonomy keys; translate display labels without changing filters.
export function categoryLabel(key: string, fallback: string): string {
  switch (key) {
    case "fundamentals": return translate({id:"taxonomy.category.fundamentals",message:"Fundamentos"});
    case "present-communication": return translate({id:"taxonomy.category.present-communication",message:"Presente y comunicación"});
    case "pronunciation": return translate({id:"taxonomy.category.pronunciation",message:"Pronunciación"});
    case "verb-tenses": return translate({id:"taxonomy.category.verb-tenses",message:"Tiempos verbales"});
    case "grammar": return translate({id:"taxonomy.category.grammar",message:"Gramática y estructuras"});
    case "vocabulary": return translate({id:"taxonomy.category.vocabulary",message:"Vocabulario cotidiano"});
    case "professional-english": return translate({id:"taxonomy.category.professional-english",message:"Inglés profesional"});
    case "practice": return translate({id:"taxonomy.category.practice",message:"Práctica"});
    case "general": return translate({id:"taxonomy.category.general",message:"Información y guías"});
    default: return fallback;
  }
}

export function tagLabel(key: string, fallback: string): string {
  switch (key) {
    case "pronunciacion": return translate({id:"taxonomy.tag.pronunciacion",message:"Pronunciación"});
    case "fonetica": return translate({id:"taxonomy.tag.fonetica",message:"Fonética"});
    case "listening": return translate({id:"taxonomy.tag.listening",message:"Escucha"});
    case "linking": return translate({id:"taxonomy.tag.linking",message:"Linking"});
    case "vocales": return translate({id:"taxonomy.tag.vocales",message:"Vocales"});
    case "gramatica": return translate({id:"taxonomy.tag.gramatica",message:"Gramática"});
    case "vocabulario": return translate({id:"taxonomy.tag.vocabulario",message:"Vocabulario"});
    case "tiempos-verbales": return translate({id:"taxonomy.tag.tiempos-verbales",message:"Tiempos verbales"});
    case "conjugacion": return translate({id:"taxonomy.tag.conjugacion",message:"Conjugación"});
    case "comunicacion": return translate({id:"taxonomy.tag.comunicacion",message:"Comunicación"});
    case "fundamentos": return translate({id:"taxonomy.tag.fundamentos",message:"Fundamentos"});
    case "ingles-profesional": return translate({id:"taxonomy.tag.ingles-profesional",message:"Inglés profesional"});
    case "qa": return translate({id:"taxonomy.tag.qa",message:"QA"});
    case "practica": return translate({id:"taxonomy.tag.practica",message:"Práctica"});
    case "alfabeto": return translate({id:"taxonomy.tag.alfabeto",message:"Alfabeto"});
    case "numeros": return translate({id:"taxonomy.tag.numeros",message:"Números"});
    case "fechas-tiempo": return translate({id:"taxonomy.tag.fechas-tiempo",message:"Fechas y tiempo"});
    case "escritura": return translate({id:"taxonomy.tag.escritura",message:"Escritura"});
    case "pronombres": return translate({id:"taxonomy.tag.pronombres",message:"Pronombres"});
    case "estructura-oracion": return translate({id:"taxonomy.tag.estructura-oracion",message:"Estructura de oración"});
    case "familia": return translate({id:"taxonomy.tag.familia",message:"Familia"});
    case "sustantivos": return translate({id:"taxonomy.tag.sustantivos",message:"Sustantivos"});
    case "articulos": return translate({id:"taxonomy.tag.articulos",message:"Artículos"});
    case "posesivos": return translate({id:"taxonomy.tag.posesivos",message:"Posesivos"});
    case "cantidades": return translate({id:"taxonomy.tag.cantidades",message:"Cantidades"});
    case "adjetivos": return translate({id:"taxonomy.tag.adjetivos",message:"Adjetivos"});
    case "preguntas": return translate({id:"taxonomy.tag.preguntas",message:"Preguntas"});
    case "profesiones": return translate({id:"taxonomy.tag.profesiones",message:"Profesiones"});
    case "presente": return translate({id:"taxonomy.tag.presente",message:"Presente"});
    case "imperativo": return translate({id:"taxonomy.tag.imperativo",message:"Imperativo"});
    case "simple": return translate({id:"taxonomy.tag.simple",message:"Simple"});
    case "adverbios": return translate({id:"taxonomy.tag.adverbios",message:"Adverbios"});
    case "phrasal-verbs": return translate({id:"taxonomy.tag.phrasal-verbs",message:"Phrasal verbs"});
    case "continuo": return translate({id:"taxonomy.tag.continuo",message:"Continuo"});
    case "pasado": return translate({id:"taxonomy.tag.pasado",message:"Pasado"});
    case "verbos-irregulares": return translate({id:"taxonomy.tag.verbos-irregulares",message:"Verbos irregulares"});
    case "futuro": return translate({id:"taxonomy.tag.futuro",message:"Futuro"});
    case "preposiciones": return translate({id:"taxonomy.tag.preposiciones",message:"Preposiciones"});
    case "conectores": return translate({id:"taxonomy.tag.conectores",message:"Conectores"});
    case "modales": return translate({id:"taxonomy.tag.modales",message:"Modales"});
    case "formacion-palabras": return translate({id:"taxonomy.tag.formacion-palabras",message:"Formación de palabras"});
    case "ortografia": return translate({id:"taxonomy.tag.ortografia",message:"Ortografía"});
    case "comida": return translate({id:"taxonomy.tag.comida",message:"Comida"});
    case "compras": return translate({id:"taxonomy.tag.compras",message:"Compras"});
    case "ropa": return translate({id:"taxonomy.tag.ropa",message:"Ropa"});
    case "colores": return translate({id:"taxonomy.tag.colores",message:"Colores"});
    case "casa": return translate({id:"taxonomy.tag.casa",message:"Casa"});
    case "aula": return translate({id:"taxonomy.tag.aula",message:"Aula"});
    case "lugares": return translate({id:"taxonomy.tag.lugares",message:"Lugares"});
    case "perfecto": return translate({id:"taxonomy.tag.perfecto",message:"Perfecto"});
    case "infinitivo": return translate({id:"taxonomy.tag.infinitivo",message:"Infinitivo"});
    case "matematicas": return translate({id:"taxonomy.tag.matematicas",message:"Matemáticas"});
    case "dinero": return translate({id:"taxonomy.tag.dinero",message:"Dinero"});
    default: return fallback;
  }
}
