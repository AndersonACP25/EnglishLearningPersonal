import React,{type ReactNode} from 'react';
import {useHighlights} from './useHighlights';
import Palette from './Palette';
import HighlightsPanel from './HighlightsPanel';

export default function Highlights({lessonKey,children,tools,expanded}:{lessonKey:string;children:ReactNode;tools?:ReactNode;expanded?:boolean}){
  const {root,items,selection,setSelection,ready,supported,error,missing,save,add}=useHighlights(lessonKey);
  return <>
    {ready && supported && selection && <Palette add={add} error={error} dismiss={() => setSelection(null)}/>}
    <div id="lesson-options" hidden={expanded === false}>
    {tools}
    <HighlightsPanel items={items} ready={ready} supported={supported} hasSelection={Boolean(selection)} missing={missing} error={error} save={save} add={add}/>
    </div>
    <div ref={root}>{children}</div>
  </>;
}
