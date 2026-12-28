import { useEffect, useRef, useState } from 'react';

import { HERO } from '../../../content/earnings-desk';
import { Numbers, Title, Words } from '../../tray/Opening';
import { Drag, flag, Ruler, still, useShow } from './base';

const { mistake } = HERO;

// The margin, once `share` percent of the one-time cost is taken out again.
const margin = share => ((mistake.profit + (mistake.charge * share) / 100) / mistake.revenue) * 100;

// The scale under the number, from 10% to 13%, one tick for every tenth.
const SCALE = [10, 13];
const at = v => `${((v - SCALE[0]) / (SCALE[1] - SCALE[0])) * 100}%`;

// The company's own page, as the app shows it.
export const Paper = ({ children }) => (
  <div className="desk-paper">
    <p>
      <b>{mistake.paper.company}</b> {mistake.paper.kind}
    </p>
    <table>
      <thead>
        <tr>
          <th scope="col">{mistake.paper.title}</th>
          {mistake.paper.columns.map(c => (
            <th key={c} scope="col">
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {mistake.paper.rows.map(([name, ...values]) => (
          <tr key={name}>
            <th scope="row">{name}</th>
            {values.map(v => (
              <td key={v}>{v}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    {children}
  </div>
);

// One number of the AI's beside the page it came from. Highlighting the note it missed corrects it. The
// highlighter moves once by itself, and then it is the reader's.
const Mistake = () => {
  const box = useRef(null);
  const frame = useRef(0);
  const [share, setShare] = useState(() => (still() ? 100 : 0));
  const sweep = () => {
    const start = performance.now();
    const step = now => {
      const t = Math.min(1, (now - start) / 1600);
      setShare(100 * (1 - (1 - t) ** 3));
      if (t < 1) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  };
  const wait = useShow(box, 1, 900, sweep);
  const stop = () => {
    wait();
    cancelAnimationFrame(frame.current);
  };
  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const value = margin(share);
  const checked = share > 92;
  const state = checked ? mistake.checked : mistake.unchecked;
  return (
    <figure ref={box} className="desk-mistake" data-checked={flag(checked)}>
      <div className="desk-margin">
        <p>
          {mistake.label} <mark data-on={flag(checked)}>{state}</mark>
        </p>
        <strong>
          {value.toFixed(1)}
          <small>%</small>
        </strong>
        <code>
          {checked ? `(${mistake.profit} + ${mistake.charge})` : mistake.profit} ÷ {mistake.revenue.toLocaleString('en-IN')}
        </code>
        <div className="desk-scale" style={{ '--value': at(value), '--forecast': at(mistake.forecast) }}>
          <Ruler n={31} tall={i => i % 5 === 0} />
          <i />
          <span>
            {mistake.forecastLabel} {mistake.forecast}%
          </span>
        </div>
        <p>
          {(mistake.forecast - value).toFixed(1)} {mistake.gap}
        </p>
      </div>
      <Paper>
        <div className="desk-note" style={{ '--share': `${share}%` }}>
          <p>
            <span>{mistake.paper.note}</span>
          </p>
          <div>
            <i />
          </div>
          <Drag
            label={mistake.drag}
            min="0"
            max="100"
            value={share}
            said={`${value.toFixed(1)}%, ${state}`}
            onStart={stop}
            onChange={setShare}
          />
          <small aria-hidden="true">{mistake.hint}</small>
        </div>
      </Paper>
    </figure>
  );
};

// Under each number, how many circles there are, and how many of them are full.
const COUNTS = [
  [5, 1],
  [4, 4],
  [5, 5],
  [3, 3]
];

const Hero = () => (
  <header className="tr-hero">
    <Title data={HERO}>
      <span className="desk-logo">
        <svg viewBox="0 0 40 40" width="36" height="36" aria-hidden="true">
          <rect width="40" height="40" rx="13" />
          <path d="M12 11v16a1.5 1.5 0 0 0 1.5 1.5H29M18 13v3m0 6v3m-1.7-9h3.4v6h-3.4zM25 11v3m0 6v2.5m-1.7-8.5h3.4v6h-3.4z" />
        </svg>
        {HERO.title}
      </span>
    </Title>
    <Mistake />
    <Words data={HERO} />
    <Numbers items={HERO.numbers} counts={COUNTS} />
    <dl className="desk-story">
      {HERO.story.map(s => (
        <div key={s.label}>
          <dt>{s.label}</dt>
          <dd>{s.text}</dd>
        </div>
      ))}
    </dl>
  </header>
);

export default Hero;
