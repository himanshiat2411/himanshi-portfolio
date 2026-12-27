import { useLayoutEffect, useRef, useState } from 'react';

import { RESEARCH } from '../../../content/takshila';
import Sign from '../../case/Sign';
import { Drag, flag, fly, Look, Panel, Part, Plus, still, Sub, Switch, Tabs, Ticks, useShow, useTurned, Zoom } from './base';
import './research.css';

/* ---------- Questions and methods ---------- */

// Three cards with a question on each. Press one, and it says why we asked.
const Questions = ({ items, why }) => {
  const [turned, turn] = useTurned();
  return (
    <ul className="tak-asked">
      {items.map((q, i) => {
        const [before, after] = q.name.split(q.key);
        return (
          <li key={q.name} style={{ '--i': i }}>
            <button type="button" aria-expanded={turned.includes(i)} onClick={() => turn(i)}>
              <span>
                {before}
                <b>{q.key}</b>
                {after}
              </span>
              <span>{q.back}</span>
              <span>
                <Plus /> {why}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
};

// One ruler for everything we read and everyone we met. Each tick is one of them.
const Ruler = ({ items }) => (
  <ul className="tak-ruler">
    {items.map(m => (
      <li key={m.id} style={{ '--n': m.n }}>
        <strong>{m.n}</strong> <span>{m.name}</span>
        <Ticks n={m.n} tall={0} />
      </li>
    ))}
  </ul>
);

/* ---------- Participants ---------- */

const Person = ({ on }) => (
  <svg className="tak-person" data-on={flag(on)} viewBox="0 0 16 24" aria-hidden="true">
    <circle cx="8" cy="5" r="4" />
    <path d="M1 23v-5a7 7 0 0 1 14 0v5z" />
  </svg>
);

// A crowd of 40. These 15 pass the checks.
const CROWD = Array.from({ length: 40 }, (_, i) => (i * 7) % 40 < 15);

// The checks are ticked one after the other, and then the people who fit leave the crowd for their groups.
const Screener = ({ data }) => {
  const ref = useRef(null);
  const end = data.checks.length + 1;
  const [step, setStep] = useState(() => (still() ? end : 0));
  useShow(ref, end, 340, setStep);

  useLayoutEffect(() => {
    if (step !== end) return;
    const crowd = ref.current.querySelectorAll('[data-fits] svg');
    ref.current.querySelectorAll('.tak-screen-groups svg').forEach((p, i) => fly(p, crowd[i].getBoundingClientRect(), i * 40));
  }, [step, end]);

  return (
    <div ref={ref} className="tak-screen" data-checked={flag(step >= end - 1)} data-done={flag(step === end)}>
      <div>
        <h4>{data.everyone}</h4>
        <ul className="tak-crowd" aria-hidden="true">
          {CROWD.map((fits, i) => (
            <li key={i} data-fits={flag(fits)}>
              <Person />
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h4>{data.checksHeading}</h4>
        <ul className="tak-checks">
          {data.checks.map((c, i) => (
            <li key={c} data-on={flag(i < step)}>
              <Sign name="tick" />
              {c}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h4>{data.peopleHeading}</h4>
        <ul className="tak-screen-groups">
          {data.people.map(g => (
            <li key={g.name}>
              <strong>{g.n}</strong> <span>{g.name}</span>
              <span aria-hidden="true">
                {Array.from({ length: g.n }, (_, i) => (
                  <Person key={i} on />
                ))}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

// Household income, in thousands of dollars.
const INCOME = { from: 50, to: 300, step: 10, start: 130, ticks: [100, 150, 200, 250] };
const onScale = v => `${((v - INCOME.from) / (INCOME.to - INCOME.from)) * 100}%`;

// Five buyers as five bars along their income. Drag the line, and whoever earns that much lights up.
const Income = ({ profiles, label }) => {
  const [income, setIncome] = useState(INCOME.start);
  const fits = p => income >= p.from && (!p.to || income <= p.to);
  const name = `$${income}K`;
  return (
    <div className="tak-income" style={{ '--at': onScale(income) }}>
      <ul>
        {profiles.map(p => (
          <li key={p.name} data-on={flag(fits(p))} style={{ '--from': onScale(p.from), '--to': p.to ? onScale(p.to) : '100%' }}>
            <span>
              <b>{p.name}</b> <span>{p.income}</span>
            </span>
            <span>{p.text}</span>
          </li>
        ))}
      </ul>
      <p aria-hidden="true">
        {INCOME.ticks.map(t => (
          <span key={t} style={{ left: onScale(t) }}>
            ${t}K
          </span>
        ))}
      </p>
      <i className="tak-income-line" aria-hidden="true">
        <span>{name}</span>
      </i>
      <Drag
        label={label}
        min={INCOME.from}
        max={INCOME.to}
        step={INCOME.step}
        value={income}
        said={[name, ...profiles.filter(fits).map(p => p.name)].join(', ')}
        onChange={setIncome}
      />
    </div>
  );
};

/* ---------- Interviews ---------- */

// The part of each call to show. The first call is the large one, and it is shown whole.
const CALLS = { jessica: [0, 0, 1167, 562], amanda: [0, 0, 1146, 552] };

const Interviews = ({ data }) => (
  <>
    <div className="tak-reask">
      <p>
        <s>{data.no}</s>
      </p>
      <p>{data.yes}</p>
    </div>
    <div className="tak-calls">
      {data.calls.map(c => (
        <Look key={c.id} name={`interview-${c.id}`} box={CALLS[c.id]} alt={c.alt} />
      ))}
    </div>
    <p className="tak-calls-note">
      <Ticks n={data.led.of} lit={data.led.n} />
      <span>{data.led.text}</span>
      <span>{data.note}</span>
    </p>
  </>
);

/* ---------- One board ---------- */

// Where the whole board and its two lines are, in the picture's own pixels.
const BOARD = [{ view: [90, 60, 2220] }, { view: [700, 740, 1000], spot: [953, 924, 501, 153] }, { view: [1230, 740, 1000], spot: [1490, 924, 501, 153] }];

const Board = ({ data }) => {
  const [at, setAt] = useState(0);
  return (
    <div className="tak-board">
      <Tabs id="board" className="tak-lines" label={data.heading} items={data.items} at={at} onPick={setAt} upright>
        {q => (
          <span>
            {q.name} {q.text && <small>{q.text}</small>}
          </span>
        )}
      </Tabs>
      <Panel id="board" at={at}>
        <Zoom name="research/interview-board" alt={data.alt} ratio={1.62} {...BOARD[at]} />
      </Panel>
    </div>
  );
};

/* ---------- Themes ---------- */

// Where the notes lay before we grouped them, from 0 to 1 across and down the wall. Always the same. The
// colour is who said it, as on the real boards.
const WALL = (() => {
  let seed = 11;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  return Array.from({ length: 9 }, () =>
    Array.from({ length: 5 }, (_, k) => ({
      '--k': k,
      '--x': random().toFixed(3),
      '--y': random().toFixed(3),
      '--turn': `${(random() * 20 - 10).toFixed(1)}deg`,
      '--colour': `var(--note-${Math.floor(random() * 6)})`
    }))
  );
})();

// Notes all over a wall, which gather under a theme each.
const Wall = ({ items, label, words }) => {
  const ref = useRef(null);
  const [grouped, setGrouped] = useState(still);
  const stop = useShow(ref, 1, 900, () => setGrouped(true));
  return (
    <div className="tak-wall">
      <ul ref={ref} data-grouped={flag(grouped)}>
        {items.map((name, i) => (
          <li key={name} style={{ '--i': i }}>
            {WALL[i].map(place => (
              <i key={place['--k']} style={place} />
            ))}
            <span>{name}</span>
          </li>
        ))}
      </ul>
      <Switch
        label={label}
        words={words}
        on={grouped}
        onChange={on => {
          stop();
          setGrouped(on);
        }}
      />
    </div>
  );
};

/* ---------- Jobs ---------- */

// Three jobs as cards on top of each other, over the map of all 29. Press one behind, and it comes to the front.
const Jobs = ({ data }) => {
  const [at, setAt] = useState(0);
  const n = data.items.length;
  return (
    <div className="tak-jobs">
      <ul>
        {data.items.map((job, i) => (
          <li key={job.name} data-place={(i - at + n) % n}>
            <button type="button" aria-pressed={i === at} onClick={() => setAt(i === at ? (at + 1) % n : i)}>
              <b>{job.name}</b>
              {data.head.map((h, k) => (
                <span key={h}>
                  <span>{h}</span> {job.parts[k]}
                </span>
              ))}
            </button>
          </li>
        ))}
      </ul>
      <svg viewBox="0 0 16 88" width="16" height="88" aria-hidden="true">
        <path d="M8 86V4" />
        <path d="M3 9l5-6 5 6" />
      </svg>
      <figure>
        <Look name="research/jtbd-map" alt={data.mapAlt} />
        <figcaption>{data.mapCaption}</figcaption>
      </figure>
    </div>
  );
};

const Research = () => {
  const { first, questions, why, methods, who, interviews, board, themes, jobs } = RESEARCH;
  return (
    <>
      <Part id="research-1" data={first}>
        <Questions items={questions} why={why} />
        <Ruler items={methods} />
      </Part>
      <Part id="research-2" data={who}>
        <Screener data={who} />
        <Sub heading={who.profilesHeading}>
          <Income profiles={who.profiles} label={who.income} />
        </Sub>
      </Part>
      <Part id="research-3" data={interviews}>
        <Interviews data={interviews} />
      </Part>
      <Part id="research-4" data={board}>
        <Board data={board} />
      </Part>
      <Part id="research-5" data={themes}>
        <Wall items={themes.notes} label={themes.switch.label} words={themes.switch.words} />
        <div className="tak-pair">
          {themes.clusters.map(c => (
            <figure key={c.id}>
              <Look name={`research/affinity-${c.id}`} box={c.id === 'trust' ? [0, 0, 1808, 1104] : [20, 60, 1459, 891]} alt={c.alt} />
              <figcaption>{c.caption}</figcaption>
            </figure>
          ))}
        </div>
      </Part>
      <Part id="research-6" data={jobs}>
        <Jobs data={jobs} />
      </Part>
    </>
  );
};

export default Research;
