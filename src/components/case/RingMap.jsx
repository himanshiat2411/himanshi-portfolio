import { useState } from 'react';

import { Name } from './parts';
import './RingMap.css';

// Everyone around a product, as four rings. Pointing at a person, a ring or a row under the drawing lights up
// that whole ring and fades the others.
// rings: from the centre outwards, [{ id, name, note, people: [{ name, x, y }] }], where x and y are the
// middle of the name, as a percentage of the drawing. centre: what is in the middle.

// Where the name of each ring stands, near its lowest point.
const NAMES = [66, 76.5, 86.5, 95.5];

export const RingMap = ({ rings, centre }) => {
  const [ring, setRing] = useState(null);
  const [person, setPerson] = useState(null);
  const point = (id, name = null) => ({
    onMouseEnter: () => {
      setRing(id);
      setPerson(name);
    },
    onMouseLeave: () => {
      setRing(null);
      setPerson(null);
    }
  });
  const lit = id => (ring === null ? undefined : ring === id ? 'on' : 'off');

  return (
    <div className="cs-figure cs-ringmap">
      <div className="cs-ringmap-drawing" aria-hidden="true">
        {/* The largest first, so the smaller ones lie on top and can be pointed at. */}
        {rings
          .map((r, i) => <i key={r.id} data-ring={i + 1} data-lit={lit(r.id)} {...point(r.id)} />)
          .reverse()}
        <div>{centre}</div>
        {rings.map((r, i) => (
          <b key={r.id} data-lit={lit(r.id)} style={{ top: `${NAMES[i]}%` }}>
            <span>{r.name}</span>
            <span>{i + 1}</span>
          </b>
        ))}
        {rings.flatMap((r, i) =>
          r.people.map(p => (
            <span
              key={p.name}
              className="cs-ringmap-name"
              data-ring={i + 1}
              data-lit={lit(r.id)}
              data-on={person === p.name ? '' : undefined}
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
              {...point(r.id, p.name)}
            >
              {p.name}
            </span>
          ))
        )}
      </div>
      <ol>
        {rings.map((r, i) => (
          <li key={r.id} data-ring={i + 1} data-lit={lit(r.id)} {...point(r.id)}>
            <span aria-hidden="true">{i + 1}</span>
            <div>
              <Name>{r.name}</Name>
              <p className="cs-small">{r.note}</p>
              <p className="cs-ringmap-people">{r.people.map(p => p.name).join(', ')}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
};
