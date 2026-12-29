import {translate} from '@docusaurus/Translate';

export const labels = {
  title: translate({id: 'progress.title', message: 'Mi progreso'}),
  pending: translate({id: 'progress.pending', message: 'Pendiente'}),
  active: translate({id: 'progress.active', message: 'En curso'}),
  done: translate({id: 'progress.done', message: 'Completada'}),
  status: translate({id: 'progress.status', message: 'Estado de la lección'}),
  warning: translate({id: 'progress.warning', message: 'No se pudo leer o guardar parte del progreso en este navegador.'}),
  info: translate({id: 'progress.info', message: 'Tu avance se guarda solo en este navegador. Si borras sus datos, perderás el progreso.'}),
  resume: translate({id: 'progress.resume', message: 'Retomar'}),
  start: translate({id: 'progress.start', message: 'Empezar'}),
  next: translate({id: 'progress.next', message: 'Siguiente pendiente'}),
  all: translate({id: 'progress.all', message: 'Todas'}),
  filter: translate({id: 'progress.filter', message: 'Filtrar por estado'}),
  complete: translate({id: 'progress.complete', message: '¡Completaste todas las lecciones!'}),
  empty: translate({id: 'progress.empty', message: 'No hay lecciones con este estado.'}),
  help: translate({id: 'progress.help', message: 'Cambia el estado en cada lección. Solo las completadas cuentan para el porcentaje.'}),
  loading: translate({id: 'progress.loading', message: 'Cargando progreso…'}),
  overview: translate({id: 'progress.overview', message: 'Avance general'}),
};
