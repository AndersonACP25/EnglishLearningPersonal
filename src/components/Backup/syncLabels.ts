import {translate} from '@docusaurus/Translate';

export const sync = {
  title: translate({id: 'sync.title', message: 'Sincronización manual y respaldos JSON'}),
  steps: translate({id: 'sync.steps', message: 'Comparte el respaldo con tu otro dispositivo. Allí, abre esta sección, selecciona el archivo y revisa los cambios antes de confirmar.'}),
  share: translate({id: 'sync.share', message: 'Compartir respaldo'}),
  unavailable: translate({id: 'sync.unavailable', message: 'No se pudo compartir el archivo. Descarga el respaldo y transfiérelo de forma privada.'}),
  local: translate({id: 'sync.local', message: 'Este dispositivo'}),
  file: translate({id: 'sync.file', message: 'Archivo recibido'}),
  active: translate({id: 'sync.active', message: 'En curso'}),
  done: translate({id: 'sync.done', message: 'Completada'}),
  unreadable: translate({id: 'sync.unreadable', message: 'Registro ilegible'}),
};
