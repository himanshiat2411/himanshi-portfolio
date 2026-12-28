import { useEffect, useRef } from 'react';

import BackToTop from '../BackToTop';
import { ChapterBar, MoreProjects } from '../case/parts';
import { ViewerProvider } from '../case/Shot';
import { Project } from './base';
import { press } from './press';
import { reveal } from './reveal';
import { Chapter, Slides } from './slides';
import Wheel from './Wheel';

// A whole case study: the opening film, the hero, the chapter list with its wheel of slides, and the chapters.
//   project: its id in src/content/projects.js.
//   folder: the name of its folder in src/assets/, if that is another one.
//   look: the class its colours and type hang on.
//   intro: the film it opens with, if it has one.
//   chapters: [{ id, label }], in page order. art, says: see slides.jsx.
//   rises: its slides and figures rise into place as the reader gets to them, see reveal.js.
//   parts: what comes under each slide, a component by chapter id.
const Tray = ({ project, folder = project, look, title, intro, hero, chapters, art, says, parts, rises, style }) => {
  useEffect(() => {
    const previous = document.title;
    document.title = `${title} | Himanshi`;
    return () => {
      document.title = previous;
    };
  }, [title]);

  const page = useRef(null);
  useEffect(() => (rises ? reveal(page.current) : undefined), [rises]);

  return (
    <Project value={folder}>
      <Slides value={{ art, says }}>
        <ViewerProvider>
          {intro}
          <article ref={page} className={`cs-page tr ${look}`} data-project={project} style={style} onPointerDown={press}>
            {hero}
            <ChapterBar chapters={chapters} wheel={Wheel} />
            {chapters.map(c => {
              const Parts = parts[c.id];
              return (
                <Chapter key={c.id} chapter={c}>
                  <Parts />
                </Chapter>
              );
            })}
            <MoreProjects project={project} />
            <BackToTop />
          </article>
        </ViewerProvider>
      </Slides>
    </Project>
  );
};

export default Tray;
