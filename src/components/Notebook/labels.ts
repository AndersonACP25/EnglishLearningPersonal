import {translate} from '@docusaurus/Translate';

export const labels = {
  title: translate({id: 'notebook.title', message: 'Mi cuaderno'}),
  notes: translate({id: 'notebook.notes', message: 'Mis notas'}),
  prompt: translate({id: 'notebook.prompt', message: 'Escribe tus apuntes, dudas o ejemplos…'}),
  local: translate({id: 'notebook.local', message: 'Guardado automático solo en este navegador. Borrar los datos del sitio elimina tus notas.'}),
  updated: translate({id: 'notebook.updated', message: 'Última edición'}),
  saved: translate({id: 'notebook.saved', message: 'Guardado'}),
  error: translate({id: 'notebook.error', message: 'No se pudo leer o guardar la nota. Copia tu texto antes de salir.'}),
  readError: translate({id: 'notebook.readError', message: 'No se pudieron cargar todas las notas.'}),
  conflict: translate({id: 'notebook.conflict', message: 'La nota cambió en otra pestaña. Copia tu borrador antes de recargar.'}),
  remove: translate({id: 'notebook.remove', message: 'Eliminar nota'}),
  confirm: translate({id: 'notebook.confirm', message: '¿Eliminar esta nota de ambos idiomas?'}),
  search: translate({id: 'notebook.search', message: 'Buscar por lección o contenido'}),
  empty: translate({id: 'notebook.empty', message: 'Abre una lección y usa «Mis notas» para escribir tu primer apunte.'}),
  nothing: translate({id: 'notebook.nothing', message: 'No hay notas que coincidan con esta búsqueda.'}),
  explore: translate({id: 'notebook.explore', message: 'Ver mis lecciones'}),
  edit: translate({id: 'notebook.edit', message: 'Editar en la lección'}),
  loading: translate({id: 'notebook.loading', message: 'Cargando notas…'}),
  draft: translate({id: 'notebook.draft', message: 'Borrador vacío. La nota anterior sigue guardada hasta que pulses Eliminar nota.'}),
  deleted: translate({id: 'notebook.deleted', message: 'Nota eliminada'}),
};
