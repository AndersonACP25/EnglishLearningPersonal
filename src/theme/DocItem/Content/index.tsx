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
  const item = lessonFavorite(metadata.title, metadata.permalink);
  return <StudyProvider>
    <Toolbar action={<>
      <LessonProgress permalink={metadata.permalink}/>
      <FavoriteButton item={item}/>
    </>}/>
    <LessonNotes key={item.route} route={item.route}/>
    <Highlights key={metadata.permalink} lessonKey={metadata.permalink}>
      <Content {...props}/>
    </Highlights>
  </StudyProvider>;
}
