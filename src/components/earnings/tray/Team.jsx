import { useState } from 'react';

import { DESIGN } from '../../../content/earnings-desk';
import { Choice, Face, flag, Look, Part, Shown } from './base';

const { owner } = DESIGN;
const { give } = owner;

const SPOTS = [
  [404, 478, 372, 52],
  [796, 540, 372, 110],
  [1652, 128, 308, 56]
];
const BOXES = { assign: [1490, 0, 510, 340], locked: [860, 440, 680, 453] };

// Whoever the reader picks, the app has something to say about it.
const Give = () => {
  const [to, setTo] = useState(null);
  const picked = give.people.find(p => p.name === to);
  return (
    <div className="desk-give" data-best={flag(picked?.best)}>
      <h4>{give.heading}</h4>
      <ul role="group" aria-label={give.label}>
        {give.people.map(p => (
          <li key={p.name}>
            <button type="button" aria-pressed={p.name === to} onClick={() => setTo(p.name)}>
              <Face name={p.name} />
              <b>{p.name}</b>
              <span>{p.role}</span>
              <small>{p.state}</small>
              <span className="desk-load" aria-label={`${p.has} ${give.unit}`}>
                {Array.from({ length: p.has }, (_, i) => (
                  <i key={i} />
                ))}
                {p.name === to && p.best && <em>{give.company}</em>}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <p aria-live="polite">{picked?.says}</p>
    </div>
  );
};

const Team = () => (
  <Part id={owner.id} data={owner}>
    <Give />
    <Shown name="team" alt={owner.alt} notes={owner.notes} spots={SPOTS} look="side" />
    <div className="desk-pair">
      {owner.pair.map(s => (
        <figure key={s.id}>
          <Look name={s.id} box={BOXES[s.id]} alt={s.name} />
          <figcaption>
            <b>{s.name}</b>
            {s.text}
          </figcaption>
        </figure>
      ))}
    </div>
    <Choice data={owner.decision} />
  </Part>
);

export default Team;
