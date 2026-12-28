import { useState } from 'react';

import { flag, Look, Mark, usePic } from './base';

// A whole screen, and under it the notes on it. Pointing at a note rings the part of the screen it is about.
// spots: that part for each note, [x, y, width, height] in the screen's own pixels.
export const Shown = ({ name, alt, notes, spots }) => {
  const [on, setOn] = useState(0);
  const { width, height } = usePic()(name);
  return (
    <div className="fin-shown">
      <div>
        <Look name={name} alt={alt} />
        <Mark spot={spots[on]} box={[0, 0, width, height]} />
      </div>
      <ul>
        {notes.map((n, i) => (
          <li key={n.text} data-on={flag(i === on)} onPointerEnter={() => setOn(i)}>
            <button type="button" aria-pressed={i === on} onClick={() => setOn(i)} onFocus={() => setOn(i)}>
              {n.text}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};
