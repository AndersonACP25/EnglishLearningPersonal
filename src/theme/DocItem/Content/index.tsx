import {translate} from '@docusaurus/Translate';
import {useLocation} from '@docusaurus/router';
import LessonExport from '@site/src/components/Notebook/LessonExport';
import LessonNotes from '@site/src/components/Notebook/LessonNotes';
import LessonProgress from '@site/src/components/Progress/LessonProgress';
import Highlights from '@site/src/components/Highlights';
import React, {type ComponentProps} from 'react';
import Content from '@theme-original/DocItem/Content';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import FavoriteButton from '@site/src/components/Favorites/FavoriteButton';
import {lessonFavorite} from '@site/src/components/Favorites/store';

import {StudyProvider} from '@site/src/components/StudyMode/context';
import Toolbar from '@site/src/components/StudyMode/Toolbar';

export default function ContentWrapper(props: ComponentProps<typeof Content>) {
  const {metadata} = useDoc();
  const {hash} = useLocation();
  // Keep the server-rendered toggle inactive until the route's initial state is applied.
  const [panel, setPanel] = React.useState<{route: string; open: boolean} | null>(null);
  const route = metadata.permalink + hash;
  const ready = panel?.route === route;
  const expanded = ready && panel?.open === true;
  React.useEffect(() => {
    setPanel({route, open: hash === '#mis-notas'});
  }, [route, hash]);
  React.useEffect(() => {
    if (expanded && hash === '#mis-notas') document.getElementById('mis-notas')?.scrollIntoView({block: 'start'});
  }, [expanded, hash]);
  const source = React.useRef<HTMLDivElement>(null);
  const item = lessonFavorite(metadata.title, metadata.permalink);
  return <StudyProvider>
    <Toolbar action={<>
      <LessonProgress permalink={metadata.permalink}/>
      <FavoriteButton item={item}/>
      <button type="button" className="button button--secondary button--sm" data-testid="lesson-tools"
        disabled={!ready} aria-controls="lesson-options" aria-expanded={expanded}
        onClick={() => setPanel({route, open: !expanded})}>
        {translate({id: 'reader.more', message: 'Más herramientas'})} <span aria-hidden="true">{expanded ? '−' : '+'}</span>
      </button>
    </>}/>
    <Highlights key={metadata.permalink} lessonKey={metadata.permalink} expanded={expanded} tools={<>
      <LessonNotes route={item.route}/>
      <LessonExport route={item.route} source={source}/>
    </>}>
      <div ref={source}><Content {...props}/></div>
    </Highlights>
  </StudyProvider>;
}
