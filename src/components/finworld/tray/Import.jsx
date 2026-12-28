import { useState } from 'react';

import { DESIGN, FILE } from '../../../content/finworld';
import { Choice, flag, Look, Part, plain, Sub } from './base';

const { importing } = DESIGN;
const { match, screen, first } = importing;

// Every row of the file, added up.
const [revenue, cost] = [1, 2].map(n => FILE.rows.reduce((sum, row) => sum + row[n], 0));

// Which part of its screen each note is about.
const STEPS = [
  { name: 'screens/upload', box: [1284, 500, 430, 322] },
  { name: 'screens/preview', box: [404, 960, 340, 255] },
  { name: 'screens/map', box: [1182, 1194, 266, 62] }
];

// Two columns, and what three charts make of them when they are matched the wrong way round.
const Match = () => {
  const [wrong, setWrong] = useState(false);
  const [a, b] = wrong ? [cost, revenue] : [revenue, cost];
  const values = [a, b, a - b];
  return (
    <div className="fin-match" data-wrong={flag(wrong)}>
      <div className="fin-match-columns">
        <p>
          <span>{match.file}</span>
          <span>{match.fields}</span>
        </p>
        <ul>
          {match.columns.map(c => (
            <li key={c.name}>{c.name}</li>
          ))}
        </ul>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 22C50 22 50 22 100 22M0 78C50 78 50 78 100 78" />
          <path d="M0 22C50 22 50 78 100 78M0 78C50 78 50 22 100 22" />
        </svg>
        <ul>
          {match.columns.map(c => (
            <li key={c.field}>{c.field}</li>
          ))}
        </ul>
        <button type="button" className="tr-button" onClick={() => setWrong(w => !w)}>
          {wrong ? match.back : match.swap}
        </button>
      </div>
      <figure>
        <div className="fin-match-bars">
          {values.map((v, i) => (
            <span key={match.bars[i]} data-minus={flag(v < 0)} style={{ '--v': Math.abs(v) / revenue }}>
              <i />
              <b>{plain(v)}</b>
              <small>{match.bars[i]}</small>
            </span>
          ))}
        </div>
        <figcaption aria-live="polite">{wrong ? match.wrong : match.right}</figcaption>
      </figure>
    </div>
  );
};

const Import = () => (
  <Part id={importing.id} data={importing}>
    <Match />
    <div className="fin-screen">
      <Look name={`screens/${screen.id}`} box={[360, 190, 950, 660]} alt={`${screen.name}: ${screen.text}`} />
      <p>
        <b>{screen.name}</b> {screen.text}
      </p>
    </div>
    <Sub heading={first.heading}>
      <ul className="fin-steps">
        {first.items.map((s, i) => (
          <li key={s.name}>
            <Look {...STEPS[i]} alt={`${s.name}: ${s.text}`} />
            <p>
              <b>{s.name}</b> {s.text}
            </p>
          </li>
        ))}
      </ul>
    </Sub>
    <Choice data={importing.decision} />
  </Part>
);

export default Import;
