import {downloadBlob} from '../../utils/download';

export function downloadText(content: string, format: 'txt' | 'md', name: string) {
  const type = format === 'txt' ? 'text/plain' : 'text/markdown';
  downloadBlob(new Blob([content], {type: type + ';charset=utf-8'}), name + '.' + format);
}
