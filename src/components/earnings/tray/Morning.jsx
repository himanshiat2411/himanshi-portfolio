import { useRef, useState } from 'react';

import { MORNING, PROBLEM } from '../../../content/earnings-desk';
import { Drag, Face, flag, Part, Ruler, Zoom } from './base';

const { facts, timeline } = MORNING;

/* ---------- The company ---------- */

const Facts = () => (
  <Part data={MORNING.first}>
    <ul className="desk-facts">
      {facts.map(f => (
        <li key={f.id}>
          <strong>{f.value}</strong>
          <p>{f.name}</p>
          {f.bars && (
            <dl>
              {f.bars.map((b, i) => (
                <div key={b.name} data-now={flag(i > 0)}>
                  <dt>{b.name}</dt>
                  <dd>{b.show}</dd>
                  <i style={{ '--to': b.value / f.bars[0].value }} aria-hidden="true" />
                </div>
              ))}
            </dl>
          )}
          {f.away && (
            <p className="desk-away">
              <i className="desk-face" data-empty="" />
              {f.away}
            </p>
          )}
        </li>
      ))}
    </ul>
  </Part>
);

/* ---------- The morning ---------- */

const minutes = time => {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
};
const START = minutes(PROBLEM.from.time);
export const ALL = minutes(PROBLEM.to.time) - START;
const EVENTS = timeline.events.map(e => ({ ...e, at: minutes(e.time) - START }));
const SIGNED = minutes(timeline.signed) - START;
const clock = at => `${String(Math.floor((START + at) / 60)).padStart(2, '0')}:${String((START + at) % 60).padStart(2, '0')}`;

// The part of the app each moment is about.
const VIEWS = {
  '05:58': { name: 'overview', view: [1300, 252, 690] },
  '06:00': { name: 'board', view: [340, 170, 860] },
  '06:05': { name: 'assign', view: [1490, 0, 510] },
  '06:10': { name: 'overview', view: [384, 268, 930] },
  '06:18': { name: 'correct', view: [384, 480, 900] },
  '06:30': { name: 'overview', view: [1300, 660, 690] },
  '07:00': { name: 'publish', view: [384, 330, 900] },
  '07:01': { name: 'views', view: [384, 200, 980] }
};

// The whole morning on one ruler, a tick for every minute. The clock can be dragged along it, or a moment picked.
const Clock = () => {
  const list = useRef(null);
  const [at, setAt] = useState(EVENTS.find(e => e.mark).at);
  const now = EVENTS.findLastIndex(e => e.at <= at);
  const event = EVENTS[now];
  return (
    <Part data={timeline}>
      <div className="desk-morning">
        <ol ref={list}>
          {EVENTS.map((e, i) => (
            <li key={e.time} data-now={flag(i === now)} data-past={flag(i < now)}>
              <button type="button" aria-pressed={i === now} onClick={() => setAt(e.at)}>
                <time>{e.time}</time>
                <Face name={e.who} />
                <span>
                  <b>{e.who}</b> {e.mark ? <mark data-on="">{e.text}</mark> : e.text}
                  <small>{e.full}</small>
                </span>
              </button>
            </li>
          ))}
        </ol>
        <Zoom key={event.time} {...VIEWS[event.time]} alt={`${event.who} ${event.text}`} ratio="1.18" />
      </div>
      <div className="desk-clock" style={{ '--at': at / ALL, '--signed': SIGNED / ALL }}>
        <output>{clock(at)}</output>
        <Ruler n={ALL + 1} tall={i => (START + i) % 60 === 0 || EVENTS.some(e => e.at === i)} lit={i => i <= at} />
        <i />
        <p>
          <span>
            {PROBLEM.from.time} {PROBLEM.from.name}
          </span>
          <b>{timeline.spare}</b>
          <span>
            {PROBLEM.to.time} {PROBLEM.to.name}
          </span>
        </p>
        <Drag label={timeline.label} min="0" max={ALL} value={at} said={`${clock(at)}, ${event.who} ${event.text}`} onChange={setAt} />
      </div>
    </Part>
  );
};

const Morning = () => (
  <>
    <Facts />
    <Clock />
  </>
);

export default Morning;
