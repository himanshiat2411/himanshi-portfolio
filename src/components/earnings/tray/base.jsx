import { useRef, useState } from 'react';

import { DESIGN } from '../../../content/earnings-desk';
import { ringed } from '../../case/images';
import { flag, Look, usePic } from '../../tray/base';
import './desk.css';

export * from '../../tray/base';

// Everyone in the app who has a photo there. The others show their initials, as they do in the app.
const PHOTOS = ['Priya', 'Karan', 'Anita', 'David'];
const INITIALS = { Meera: 'MN', Rahul: 'RI', VoltTech: 'V' };

export const Face = ({ name }) => {
  const pic = usePic();
  return PHOTOS.includes(name) ? (
    <img className="desk-face" src={pic(`people/${name.toLowerCase()}`).src} width="40" height="40" alt="" loading="lazy" />
  ) : (
    <i className="desk-face" aria-hidden="true">
      {INITIALS[name]}
    </i>
  );
};

// A ruler with one tick for each real thing. tall and lit: whether tick i is.
export const Ruler = ({ n, tall, lit }) => (
  <span className="desk-ruler" aria-hidden="true">
    {Array.from({ length: n }, (_, i) => (
      <i key={i} data-tall={flag(tall?.(i))} data-lit={flag(lit?.(i))} />
    ))}
  </span>
);

// The choice behind a part: what it replaces, what it does now, why, and what it costs.
export const Choice = ({ data }) => (
  <dl className="desk-choice">
    {Object.entries(DESIGN.sides)
      .filter(([side]) => data[side])
      .map(([side, name]) => (
        <div key={side} data-side={side}>
          <dt>{name}</dt>
          <dd>{data[side]}</dd>
        </div>
      ))}
  </dl>
);

// A whole screen and the notes on it, numbered. Pointing at a note leaves only what it is about in full light.
//   spots: that part of the screen for each note, [x, y, width, height] in the screen's own pixels.
//   look: 'side' puts the notes beside the screen.
export const Shown = ({ name, alt, notes, spots, look }) => {
  const [on, setOn] = useState(-1);
  const mouse = useRef(false);
  const { width, height } = usePic()(name);
  const box = [0, 0, width, height];
  const [x, y, w, h] = spots[Math.max(on, 0)];
  const near = { '--x': (x + w / 2) / width, '--y': (y + h / 2) / height, '--near': Math.min(2.6, (width * 0.86) / w) };
  return (
    <div className="desk-shown" data-look={look} onPointerLeave={e => e.pointerType === 'mouse' && setOn(-1)}>
      <div data-near={flag(on >= 0)} style={near}>
        <Look name={name} alt={alt} />
        <i className="desk-spot" style={ringed(spots[Math.max(on, 0)], box)} data-on={flag(on >= 0)} />
        {spots.map((s, i) => (
          <b key={notes[i]} className="desk-pin" style={{ left: `${(s[0] / width) * 100}%`, top: `${(s[1] / height) * 100}%` }} data-on={flag(i === on)} aria-hidden="true">
            {i + 1}
          </b>
        ))}
      </div>
      <ol>
        {notes.map((n, i) => (
          <li key={n} onPointerEnter={e => (mouse.current = e.pointerType === 'mouse') && setOn(i)}>
            <button type="button" aria-pressed={i === on} onClick={() => setOn(o => (o === i && !mouse.current ? -1 : i))} onFocus={e => e.target.matches(':focus-visible') && setOn(i)}>
              {n}
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
};
