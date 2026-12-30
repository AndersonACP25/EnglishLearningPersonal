import {translate} from '@docusaurus/Translate';

export const labels = {
  title: translate({id: 'noteExport.title', message: 'Exportar notas visibles'}),
  help: translate({id: 'noteExport.help', message: 'Se incluyen solo las notas que coinciden con la búsqueda. Para PDF, elige «Guardar como PDF» al imprimir.'}),
  txt: translate({id: 'noteExport.txt', message: 'Texto plano (.txt)'}),
  md: translate({id: 'noteExport.md', message: 'Markdown (.md)'}),
  pdf: translate({id: 'noteExport.pdf', message: 'Imprimir / PDF'}),
  error: translate({id: 'noteExport.error', message: 'No se pudo iniciar la exportación.'}),
};
