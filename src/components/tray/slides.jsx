import { createContext, useContext } from 'react';

import { flag, usePic, useSeen } from './base';

// Every chapter opens on a slide. The same slides, small, are on the wheel that opens beside the chapter list
// (Wheel.jsx), so everything in them is sized by the slide's own width.

// Both by chapter id. art: a component that draws what is on the slide, if anything is. says: { heading, text }.
export const Slides = createContext({ art: {}, says: {} });

// A photo or a screen that fills the slide. focus: the part of it that stays in view.
export const Photo = ({ name, focus }) => (
  <img className="tr-slide-photo" src={usePic()(name).src} alt="" loading="lazy" draggable="false" style={{ objectPosition: focus }} />
);

// chapter: { id, label, title }. as: a real heading on the page, and plain text on the wheel.
export const Slide = ({ chapter, as: Heading = 'span', seen = true }) => {
  const { art, says } = useContext(Slides);
  const Art = art[chapter.id];
  return (
    <div className="tr-slide" data-slide={chapter.id} data-plain={flag(!Art)} data-seen={flag(seen)}>
      <div>
        {Art && <Art />}
        <Heading className="tr-slide-words" id={Heading === 'span' ? undefined : `${chapter.id}-heading`}>
          <span>{chapter.title || chapter.label}</span> {says[chapter.id].heading}
        </Heading>
      </div>
    </div>
  );
};

export const Chapter = ({ chapter, children }) => {
  const [ref, seen] = useSeen();
  const { says } = useContext(Slides);
  return (
    <section className="tr-chapter" id={chapter.id} aria-labelledby={`${chapter.id}-heading`}>
      <div ref={ref} className="tr-opener">
        <Slide chapter={chapter} as="h2" seen={seen} />
        {says[chapter.id].text?.map(t => (
          <p key={t}>{t}</p>
        ))}
      </div>
      {children}
    </section>
  );
};
