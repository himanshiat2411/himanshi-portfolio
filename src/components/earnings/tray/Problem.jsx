import { useState } from 'react';

import { PROBLEM } from '../../../content/earnings-desk';
import { Drag, Face, flag, Look, Part, Sub, Switch, Ticks, View } from './base';
import { Paper } from './Hero';

const { scattered, missed, unchecked, numbers, stakeholders, people } = PROBLEM;

/* ---------- What goes wrong ---------- */

const Cells = ({ rows }) => (
  <table>
    <tbody>
      {rows.map(r => (
        <tr key={r.join()}>
          {r.map(v => (
            <td key={v}>{v}</td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
);

const INSIDE = {
  pdf: () => (
    <div className="desk-tiny">
      <Paper />
    </div>
  ),
  chat: ({ rows }) => rows.map(r => <p key={r}>{r}</p>)
};

// The five places an analyst opens today, and the one page that takes them all in.
const Scattered = () => {
  const [one, setOne] = useState(false);
  return (
    <section className="desk-scattered" data-one={flag(one)}>
      <header>
        <h4>{one ? scattered.one.name : scattered.name}</h4>
        <p>{one ? scattered.one.text : scattered.text}</p>
        <Switch label={scattered.label} words={scattered.ways} on={one} onChange={setOne} />
      </header>
      <ul aria-hidden={one}>
        {scattered.places.map(p => {
          const Inside = INSIDE[p.id] || Cells;
          return (
            <li key={p.id} data-place={p.id}>
              <p>
                <b>{p.name}</b> {p.text}
              </p>
              <div aria-hidden="true">
                <Inside rows={p.rows} />
              </div>
            </li>
          );
        })}
      </ul>
      <View className="desk-one" name="overview" aria-hidden={!one} alt={scattered.one.name} />
    </section>
  );
};

const Wrong = () => (
  <Part data={PROBLEM.first}>
    <div className="desk-wrongs">
      <Scattered />
      <section>
        <h4>{missed.name}</h4>
        <p>{missed.text}</p>
        <ul className="desk-missed">
          {missed.companies.map(c => (
            <li key={c.name}>
              <b>{c.name}</b>
              {c.people.map(p => (
                <Face key={p} name={p} />
              ))}
              {!c.people.length && <i className="desk-face" data-empty="" />}
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h4>{unchecked.name}</h4>
        <p>{unchecked.text}</p>
        <ul className="desk-unchecked">
          {unchecked.values.map(v => (
            <li key={v}>
              <b>{v}</b>
              <span>{unchecked.by}</span>
              <i />
            </li>
          ))}
        </ul>
      </section>
    </div>
  </Part>
);

/* ---------- How a price moves ---------- */

const FORECAST = 100;
const FULL = 125;

// Five steps, from the brokers to the price. The real result can be dragged, and what follows from it changes.
const Surprise = () => {
  const [result, setResult] = useState(92);
  const gap = result - FORECAST;
  const way = gap < 0 ? 'down' : gap > 0 ? 'up' : 'same';
  const show = {
    brokers: <Ticks n={12} />,
    average: (
      <span className="desk-bar" style={{ '--to': FORECAST / FULL }}>
        <i />
        <b>{FORECAST}</b>
      </span>
    ),
    result: (
      <>
        <span className="desk-bar" data-kind="result" style={{ '--to': result / FULL }}>
          <i />
          <b>{result}</b>
        </span>
        <Drag label={numbers.label} min="75" max={FULL} value={result} said={`${result}, ${numbers.says[way]}`} onChange={setResult} />
      </>
    ),
    gap: (
      <span className="desk-bar" data-kind="gap" style={{ '--from': Math.min(result, FORECAST) / FULL, '--to': Math.max(result, FORECAST) / FULL }}>
        <i />
        <b>
          {gap > 0 && '+'}
          {String(gap).replace('-', '−')}%
        </b>
      </span>
    ),
    price: (
      <span className="desk-price" data-way={way}>
        <svg viewBox="0 0 16 16" width="28" height="28" aria-hidden="true">
          <path d={{ down: 'M8 3v10M3.5 8.5L8 13l4.5-4.5', up: 'M8 13V3M3.5 7.5L8 3l4.5 4.5', same: 'M3 8h10' }[way]} />
        </svg>
        {numbers.says[way]}
      </span>
    )
  };
  return (
    <Part data={numbers}>
      <p className="desk-hint">{numbers.hint}</p>
      <ol className="desk-travel" style={{ '--line': FORECAST / FULL }}>
        {numbers.steps.map(s => (
          <li key={s.id} data-step={s.id}>
            <h4>{s.name}</h4>
            <p>{s.text}</p>
            <div>{show[s.id]}</div>
          </li>
        ))}
      </ol>
      <Sub heading={numbers.wordsHeading}>
        <dl className="desk-words">
          {numbers.words.map(w => (
            <div key={w.id}>
              <dt>{w.name}</dt>
              <dd>{w.text}</dd>
            </div>
          ))}
        </dl>
      </Sub>
    </Part>
  );
};

/* ---------- Who gets how much of the app ---------- */

const WINDOWS = {
  team: { name: 'board', box: [0, 0, 2000, 1250], alt: 'The earnings board' },
  next: { name: 'views', box: [396, 210, 940, 620], alt: 'The signed summary of VoltTech' },
  firm: { name: 'views', box: [396, 846, 700, 404], alt: 'The record of the morning, with times and names' }
};

const Rings = () => (
  <Part data={stakeholders}>
    <ol className="desk-rings">
      {stakeholders.rings.map(r => (
        <li key={r.id} data-ring={r.id}>
          <div>{WINDOWS[r.id] ? <Look {...WINDOWS[r.id]} /> : <i />}</div>
          <h4>{r.name}</h4>
          <p>
            <b>{r.note}</b>
          </p>
          <ul>
            {r.people.map(p => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  </Part>
);

const People = () => (
  <Part data={people}>
    <ul className="desk-people">
      {people.items.map(p => (
        <li key={p.name}>
          <p>{p.text}</p>
          <div>
            <Face name={p.name} />
            <span>
              <b>{p.name}</b>
              {p.role}
            </span>
          </div>
        </li>
      ))}
    </ul>
  </Part>
);

const Problem = () => (
  <>
    <Wrong />
    <Surprise />
    <Rings />
    <People />
  </>
);

export default Problem;
