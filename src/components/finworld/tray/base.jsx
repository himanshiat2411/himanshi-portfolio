import { useEffect, useState } from 'react';

import { DESIGN } from '../../../content/finworld';
import { flag } from '../../tray/base';
import './finworld.css';

export * from '../../tray/base';

const rupees = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });
export const plain = n => rupees.format(n);
export const money = n => `₹${rupees.format(n)}`;

// What the live app works out from its inputs.
export const model = ({ price, units, variable, fixed, tax }) => {
  const revenue = price * units;
  const ebitda = revenue - variable * units - fixed;
  const taxes = Math.max(0, (ebitda * tax) / 100);
  return { revenue, margin: ((price - variable) / price) * 100, ebitda, costs: variable * units + fixed + taxes, net: ebitda - taxes };
};

const { inputs, advanced } = DESIGN.dashboard.play;
export const INPUTS = Object.fromEntries([...inputs, ...advanced].map(i => [i.id, i.value]));

// Which way a number should go.
const WAYS = { up: 'M8 13V3M3.5 7.5L8 3l4.5 4.5', down: 'M8 3v10M3.5 8.5L8 13l4.5-4.5' };
export const Way = ({ to }) => (
  <svg className="fin-way" viewBox="0 0 16 16" width="32" height="32" role="img" aria-label={to}>
    <path d={WAYS[to]} />
  </svg>
);

// The choice behind a part: what tools usually do, what this one does, why, and what it costs.
export const Choice = ({ data }) => (
  <dl className="fin-choice">
    {Object.entries(DESIGN.sides)
      .filter(([side]) => data[side])
      .map(([side, name]) => (
        <div key={side} data-now={flag(side === 'now')}>
          <dt>{name}</dt>
          <dd>{data[side]}</dd>
        </div>
      ))}
  </dl>
);

// Arrows from the cells a number comes from to that number, the way a spreadsheet traces it. Every cell in `box`
// has a data-cell. pairs: [from, to]. on: whether a pair is meant now.
export const Traces = ({ box, pairs, on }) => {
  const [lines, setLines] = useState([]);
  useEffect(() => {
    const el = box.current;
    const draw = () => {
      const { left, top } = el.getBoundingClientRect();
      const at = id => el.querySelector(`[data-cell="${id}"]`).getBoundingClientRect();
      setLines(
        pairs.map(([from, to]) => {
          const a = at(from);
          const b = at(to);
          // Cells under each other are joined from below, the others from the side.
          const below = b.top >= a.bottom && b.left < a.right;
          const x1 = (below ? a.left + a.width / 2 : a.right) - left;
          const y1 = (below ? a.bottom : a.top + a.height / 2) - top;
          const x2 = (below ? b.left + b.width / 2 : b.left) - left;
          const y2 = (below ? b.top : b.top + b.height / 2) - top;
          const mid = below ? (y1 + y2) / 2 : (x1 + x2) / 2;
          const d = below ? `M${x1} ${y1}C${x1} ${mid} ${x2} ${mid} ${x2} ${y2}` : `M${x1} ${y1}C${mid} ${y1} ${mid} ${y2} ${x2} ${y2}`;
          return { id: `${from}-${to}`, d, x: x1, y: y1, tip: below ? `M${x2 - 4} ${y2 - 7}L${x2} ${y2 - 1}L${x2 + 4} ${y2 - 7}` : `M${x2 - 7} ${y2 - 4}L${x2 - 1} ${y2}L${x2 - 7} ${y2 + 4}` };
        })
      );
    };
    const observer = new ResizeObserver(draw);
    observer.observe(el);
    return () => observer.disconnect();
  }, [box, pairs]);
  return (
    <svg className="fin-traces" aria-hidden="true">
      {lines.map((l, i) => (
        <g key={l.id} data-on={flag(on(...pairs[i]))}>
          <path d={l.d} pathLength="1" />
          <circle cx={l.x} cy={l.y} r="3" />
          <path d={l.tip} />
        </g>
      ))}
    </svg>
  );
};
