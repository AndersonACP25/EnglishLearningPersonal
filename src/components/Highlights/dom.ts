import {locate, type Highlight} from './model';
// Only static lesson paragraphs and list items, not controls, tables, code or hidden answers.
const selector = 'p, li';
const excluded = 'button, input, select, textarea, table, pre, code, details, [role="tablist"], [role="tabpanel"], [contenteditable], [data-highlight-ui]';
export function textNodes(root:HTMLElement): Text[] {
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  const nodes:Text[]=[];
  while(walker.nextNode()){
    const node=walker.currentNode as Text;
    const parent=node.parentElement;
    if(parent?.closest(selector) && !parent.closest(excluded) && node.data.length) nodes.push(node);
  }
  return nodes;
}
export function capture(root:HTMLElement, selection:Selection|null) {
  if(!selection || selection.rangeCount!==1 || selection.isCollapsed) return null;
  const range=selection.getRangeAt(0);
  if(!root.contains(range.startContainer)||!root.contains(range.endContainer)) return null;
  const nodes=textNodes(root);
  const first=nodes.indexOf(range.startContainer as Text), last=nodes.indexOf(range.endContainer as Text);
  if(first<0||last<first) return null;
  const block=nodes[first].parentElement?.closest(selector);
  if(!block || nodes[last].parentElement?.closest(selector)!==block) return null;
  if(Array.from(block.querySelectorAll(excluded)).some(el=>range.intersectsNode(el))) return null;
  const start=nodes.slice(0,first).reduce((n,node)=>n+node.length,0)+range.startOffset;
  const end=nodes.slice(0,last).reduce((n,node)=>n+node.length,0)+range.endOffset;
  const quote=nodes.map(n=>n.data).join('').slice(start,end);
  if(!quote.trim()||quote.length>2000||quote!==range.toString()) return null;
  return {start,end,quote};
}
export function restore(root:HTMLElement, item:Highlight): Range|null {
  const nodes=textNodes(root);
  const pos=locate(nodes.map(n=>n.data).join(''),item);
  if(!pos)return null;
  const range=document.createRange();
  let offset=0, started=false;
  for(const node of nodes){
    const next=offset+node.length;
    if(!started && pos.start<next){range.setStart(node,pos.start-offset);started=true;}
    if(started && pos.end<=next){range.setEnd(node,pos.end-offset);return range;}
    offset=next;
  }
  return null;
}
