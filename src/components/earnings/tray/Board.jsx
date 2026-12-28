import { useState } from 'react';

import { DESIGN } from '../../../content/earnings-desk';
import { Choice, flag, Part, Shown, Sub, Switch } from './base';

const { urgent } = DESIGN;
const { sort, score } = urgent;

const SPOTS = [
  [1812, 194, 148, 54],
  [350, 412, 480, 72],
  [1776, 420, 170, 60]
];

const byName = [...sort.rows].sort((a, b) => a.name.localeCompare(b.name)).map(r => r.name);
const loud = sort.rows.filter(r => r.priority);

// The same eight companies in two orders. Sorted by name, the one that matters is at the very bottom.
const Sorted = () => {
  const [ranked, setRanked] = useState(false);
  return (
    <div className="desk-sort" data-ranked={flag(ranked)}>
      <header>
        <h4>{sort.heading}</h4>
        <Switch label={sort.label} words={sort.ways} on={ranked} onChange={setRanked} />
      </header>
      <ol style={{ '--n': ranked ? loud.length + 1 : sort.rows.length }}>
        {sort.rows.map((r, i) => (
          <li
            key={r.name}
            style={{ '--at': ranked ? Math.min(i, loud.length) : byName.indexOf(r.name), order: ranked ? i : byName.indexOf(r.name) }}
            data-quiet={flag(!r.priority)}
            data-first={flag(i === 0)}
            aria-hidden={ranked && !r.priority}
          >
            <b>{r.name}</b>
            <span>{r.reason && ranked ? r.reason : ''}</span>
            <span>{r.surprise || sort.quiet}</span>
            <i style={{ '--to': (r.priority || 0) / sort.rows[0].priority }}>{r.priority?.toFixed(1)}</i>
          </li>
        ))}
        <li className="desk-sort-more" style={{ '--at': loud.length }} aria-hidden={!ranked}>
          {sort.more}
        </li>
      </ol>
    </div>
  );
};

// One bar, cut into the reasons for the score.
const Score = () => (
  <dl className="desk-score">
    {score.parts.map(p => (
      <div key={p.name} style={{ '--size': p.value }}>
        <dt>{p.name}</dt>
        <dd>{p.value}</dd>
      </div>
    ))}
  </dl>
);

const Board = () => (
  <Part id={urgent.id} data={urgent}>
    <Shown name="board" alt={urgent.alt} notes={urgent.notes} spots={SPOTS} />
    <Sorted />
    <Sub heading={score.heading}>
      <Score />
    </Sub>
    <Choice data={urgent.decision} />
  </Part>
);

export default Board;
