import {translate as t} from '@docusaurus/Translate';

export function localizedError(error: unknown): string {
  const message = error instanceof Error ? error.message : '';
  switch (message) {
    case "Escribe entre 1 y 500 bytes de texto.": return t({id:"translator.invalid",message:"Escribe entre 1 y 500 bytes de texto."});
    case "El servicio de traducción no está disponible.": return t({id:"translator.unavailable",message:"El servicio de traducción no está disponible."});
    case "No se pudo traducir. Es posible que se haya alcanzado el límite del servicio.": return t({id:"translator.quota",message:"No se pudo traducir. Es posible que se haya alcanzado el límite del servicio."});
    default: return t({id:"translator.connection",message:"No se pudo conectar."});
  }
}
