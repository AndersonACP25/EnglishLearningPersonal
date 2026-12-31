import {translate} from '@docusaurus/Translate';
import React, {Children, isValidElement, cloneElement, useState, useId, useRef, useEffect, type ReactNode, type ComponentPropsWithoutRef, type ReactElement} from 'react';
import {useStudy, type Kind} from './context';
import styles from './styles.module.css';

type NodeProps = {children?: ReactNode; colSpan?: number; rowSpan?: number};
function elements(nodes: ReactNode): ReactElement<NodeProps>[] {
  return Children.toArray(nodes).filter(isValidElement) as ReactElement<NodeProps>[];
}
function textOf(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (isValidElement<NodeProps>(node)) return textOf(node.props.children);
  return Children.toArray(node).map(child => isValidElement(child) ? textOf(child) : typeof child === 'string' || typeof child === 'number' ? String(child) : '').join(' ');
}
export function classifyHeader(label: string): Kind[] {
  const normalized = label.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
  const kinds: Kind[] = [];
  if (/\b(espanol|traduccion|significado|meaning|spanish|equivalente)\b/.test(normalized)) kinds.push('translation');
  if (/\b(pronunciacion|lectura aproximada|sonido aproximado|fonetica|pronunciation)\b/.test(normalized)) kinds.push('pronunciation');
  if (/\b(ejemplos?|examples?|oracion modelo|frase modelo)\b/.test(normalized)) kinds.push('example');
  if (/\b(respuestas?|soluciones?|answer|pasado v2|participio v3)\b/.test(normalized)) kinds.push('answer');
  return kinds;
}
function Reveal({children}: {children: ReactNode}) {
  const [shown, setShown] = useState(false);
  const id = useId();
  // Keep the same button mounted so keyboard focus survives reveal/hide.
  return <><span id={id} hidden={!shown}>{shown ? children : null}</span>{shown && ' '}<button type="button" className={styles.reveal} aria-expanded={shown} aria-controls={id} aria-label={shown ? undefined : translate({id:"study.revealLabel",message:"Revelar contenido oculto"})} onClick={() => setShown(value => !value)}>{shown ? translate({id:"study.hide",message:"Ocultar"}) : translate({id:"study.reveal",message:"Ver"})}</button></>;
}
export default function StudyTable({children, ...props}: ComponentPropsWithoutRef<'table'>) {
  const {settings, revision} = useStudy();
  const tableRef = useRef<HTMLTableElement>(null);
  const [scrollable, setScrollable] = useState(false);
  useEffect(() => {
    const table = tableRef.current;
    if (!table) return;
    const measure = () => setScrollable(table.scrollWidth > table.clientWidth + 1 || table.scrollHeight > table.clientHeight + 1);
    measure();
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    observer?.observe(table);
    for (const section of Array.from(table.children)) observer?.observe(section);
    window.addEventListener('resize', measure);
    return () => {observer?.disconnect(); window.removeEventListener('resize', measure);};
  }, [children, settings.enabled, revision]);
  const tableProps = {...props, ref: tableRef, tabIndex: props.tabIndex ?? (scrollable ? 0 : undefined)};
  if (!settings.enabled) return <table {...tableProps}>{children}</table>;
  const sections = elements(children);
  const head = sections.find(section => section.type === 'thead' || elements(section.props.children).some(row => elements(row.props.children).some(cell => cell.type === 'th')));
  const headerRows = head ? elements(head.props.children) : [];
  if (headerRows.length !== 1) return <table {...tableProps}>{children}</table>;
  const headers = elements(headerRows[0].props.children);
  if (!headers.length || headers.some(cell => (cell.props.colSpan || 1) !== 1 || (cell.props.rowSpan || 1) !== 1)) return <table {...tableProps}>{children}</table>;
  const columns = headers.map(cell => classifyHeader(textOf(cell.props.children)));
  if (!columns.some(kinds => kinds.some(kind => settings[kind]))) return <table {...tableProps}>{children}</table>;
  return <table {...tableProps}>{Children.map(children, section => {
    if (!isValidElement<NodeProps>(section) || section === head || section.type === 'thead') return section;
    const rows = elements(section.props.children);
    if (!rows.length || rows.some(row => elements(row.props.children).length !== columns.length || elements(row.props.children).some(cell => (cell.props.colSpan || 1) !== 1 || (cell.props.rowSpan || 1) !== 1))) return section;
    return cloneElement(section, {}, Children.map(section.props.children, (row, rowIndex) => {
      if (!isValidElement<NodeProps>(row)) return row;
      return cloneElement(row, {}, Children.map(row.props.children, (cell, index) => {
        if (!isValidElement<NodeProps>(cell) || !columns[index]?.some(kind => settings[kind])) return cell;
        return cloneElement(cell, {}, <Reveal key={revision + ':' + rowIndex + ':' + index}>{cell.props.children}</Reveal>);
      }));
    }));
  })}</table>;
}
