import { useState } from 'react';

import { Score } from './figures';
import './ThreatMap.css';

// The competitors on a map: the closer to the centre, the bigger the threat. Pointing at one grows its
// circle, draws its line and fades the others.
// Places in the drawing: `at` is the middle of its circle, `note` where its words start, `line` joins them.
const SPOTS = {
  arcade: { at: [849, 608], note: [148, 118], line: 'M330 245Q720 250 826 556' },
  clarity: { at: [1027, 449], note: [1150, 178], line: 'M1230 306Q1200 400 1076 424' },
  brilliant: { at: [614, 572], note: [30, 498], line: 'M200 632Q420 640 560 590' },
  etsy: { at: [737, 732], note: [40, 866], line: 'M250 868Q560 872 690 760' },
  depop: { at: [959, 806], note: [1236, 916], line: 'M1014 826Q1170 834 1226 900' },
  stockx: { at: [584, 917], note: [90, 1150], line: 'M541 972Q500 1132 224 1140' }
};
const LAYERS = [
  { side: 704, r: 70 },
  { side: 477, r: 56 },
  { side: 266, r: 40 }
];
const [X, Y] = [800, 677];

// items: [{ id, name, circle, threat, note }], the biggest threat first. circle: the name in one or two lines.
// note: the lines of its words.
export const ThreatMap = ({ items, caption }) => {
  const [active, setActive] = useState(null);
  const point = id => ({
    'data-lit': active === null ? undefined : active === id ? 'on' : 'off',
    onMouseEnter: () => setActive(id),
    onMouseLeave: () => setActive(null)
  });

  return (
    <div className="cs-figure tl-threats">
      <div>
        <svg viewBox="10 70 1610 1200" aria-hidden="true">
          {LAYERS.map(({ side, r }) => (
            <rect key={side} x={X - side / 2} y={Y - side / 2} width={side} height={side} rx={r} transform={`rotate(45 ${X} ${Y})`} />
          ))}
          {items.map(c => {
            const { at, note, line } = SPOTS[c.id];
            return (
              <g key={c.id} {...point(c.id)}>
                {/* Larger than what is drawn, so it is easy to point at. */}
                <rect className="tl-threat-area" x={note[0] - 16} y={note[1] - 34} width="390" height="160" />
                <circle className="tl-threat-area" cx={at[0]} cy={at[1]} r="84" />
                <path d={line} pathLength="1" />
                <text x={note[0]} y={note[1]}>
                  <tspan>Threat {c.threat}/5</tspan>
                  {c.note.map((words, i) => (
                    <tspan key={words} x={note[0]} dy={i ? 33 : 38}>
                      {words}
                    </tspan>
                  ))}
                </text>
                <g transform={`translate(${at[0]} ${at[1]})`}>
                  <g className="tl-threat-name">
                    <circle r="58" />
                    <text y={c.circle.length > 1 ? -5 : 8}>
                      {c.circle.map((words, i) => (
                        <tspan key={words} x="0" dy={i ? 26 : 0}>
                          {words}
                        </tspan>
                      ))}
                    </text>
                  </g>
                </g>
              </g>
            );
          })}
        </svg>
      </div>
      <p className="cs-small">{caption}</p>
      {/* Read out everywhere, and shown where the words in the drawing would be too small. */}
      <ol>
        {items.map(c => (
          <li key={c.id} {...point(c.id)}>
            <h4>{c.name}</h4>
            <Score value={c.threat} />
            <p className="cs-small">{c.note.join(' ')}</p>
          </li>
        ))}
      </ol>
    </div>
  );
};
