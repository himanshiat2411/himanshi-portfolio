import { useLayoutEffect, useRef, useState } from 'react';

import { BRANDS, DESIGN } from '../../../content/sylus';
import { Aside, Client, flag, fly, Look, Part, Sub, Switch, Tabs, Panel, useTurned, View } from './base';

const { agency } = DESIGN;
const { approvals, roles, screens, tasks } = agency;
const nameOf = id => BRANDS.find(b => b.id === id).name;

const Tick = () => (
  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
    <path d="m3 8.5 3.2 3.2L13 4.8" />
  </svg>
);

// Posts from different clients in one list. The number on top is how many still wait.
const Approvals = () => {
  const [done, turn, clear] = useTurned();
  const left = approvals.items.length - done.length;
  return (
    <section className="syl-waiting">
      <h4>{approvals.heading}</h4>
      <p aria-live="polite">
        <strong key={left}>{left}</strong> {approvals.name}
      </p>
      <ul>
        {approvals.items.map((a, i) => {
          const ok = done.includes(i);
          return (
            <li key={a.title} data-done={flag(ok)}>
              <Client id={a.brand} />
              <span>{a.title}</span>
              <button type="button" onClick={() => turn(i)} disabled={ok} aria-label={`${ok ? approvals.done : approvals.approve}: ${a.title}`}>
                <Tick />
                {ok ? approvals.done : approvals.approve}
              </button>
            </li>
          );
        })}
      </ul>
      <button type="button" className="syl-again" onClick={clear} data-on={flag(left === 0)} disabled={left > 0}>
        {approvals.again}
      </button>
    </section>
  );
};

// The same six clients, seen by two people. What someone doesn't work on stays shut.
const Roles = () => {
  const [at, setAt] = useState(0);
  const { can } = roles.people[at];
  return (
    <section className="syl-roles">
      <h4>{roles.heading}</h4>
      <Tabs id="who" label={roles.label} items={roles.people} at={at} onPick={setAt}>
        {p => (
          <>
            <View name="team-roles" box={p.face} />
            <b>{p.name}</b> <span>{p.role}</span>
          </>
        )}
      </Tabs>
      <Panel id="who" at={at}>
        <ul>
          {BRANDS.map(b => (
            <li key={b.id} data-open={flag(can[b.id])}>
              <Client id={b.id} />
              <span>
                <b>{b.name}</b> {can[b.id] || roles.locked}
              </span>
            </li>
          ))}
        </ul>
      </Panel>
    </section>
  );
};

// Three tasks that are on the real board and in the real calendar. The switch moves them from one to the other.
const Tasks = () => {
  const box = useRef(null);
  const before = useRef(null);
  const [dates, setDates] = useState(false);
  const heads = dates ? tasks.calendar : tasks.board;
  const change = to => {
    before.current = [...box.current.querySelectorAll('[data-task]')].map(t => t.getBoundingClientRect());
    setDates(to);
  };
  useLayoutEffect(() => {
    if (before.current) box.current.querySelectorAll('[data-task]').forEach((t, i) => fly(t, before.current[i], i * 60));
  }, [dates]);
  return (
    <section className="syl-tasks">
      <header>
        <h4>{tasks.heading}</h4>
        <Switch label={tasks.label} on={dates} onChange={change} words={tasks.words} />
      </header>
      <div ref={box} data-dates={flag(dates)}>
        {heads.map((h, i) => (
          <p key={h} style={{ '--col': i + 1 }}>
            {h}
          </p>
        ))}
        {tasks.items.map(t => (
          <div key={t.title} data-task="" style={{ '--col': t.at[Number(dates)] + 1 }}>
            <Client id={t.brand} />
            <b>{t.title}</b>
            <span>
              {nameOf(t.brand)}
              <em data-level={t.level}>{t.level}</em>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

// The part of each screen that shows on its small picture.
const BOX = [0, 0, 1440, 960];

const Agency = () => (
  <Part id={agency.id} data={agency}>
    <Aside>{agency.why}</Aside>
    <div className="syl-agency">
      <Approvals />
      <Roles />
      <Tasks />
    </div>
    <Sub heading={agency.screensHeading}>
      <ul className="syl-screens">
        {screens.map(s => (
          <li key={s.id}>
            <Look name={s.id} box={BOX} alt={`${s.name}: ${s.text}`} />
            <p>
              <b>{s.name}</b> {s.text}
            </p>
          </li>
        ))}
      </ul>
    </Sub>
  </Part>
);

export default Agency;
