import { useState } from 'react';

import { DESIGN } from '../../../content/earnings-desk';
import { Choice, flag, Look, Part, Shown, within } from './base';

const { source, shortcuts } = DESIGN;
const { numbers, states, keys, missing, end } = shortcuts;

/* ---------- The screen the app is built around ---------- */

const SPOTS = [
  [396, 498, 874, 114],
  [396, 800, 874, 160],
  [1572, 900, 110, 64],
  [1320, 1180, 610, 70]
];
const BOXES = { correct: [396, 728, 874, 508], verified: [396, 742, 874, 508] };

const Source = () => (
  <Part id={source.id} data={source} look="desk-night">
    <Shown name="numbers" alt={source.alt} notes={source.notes} spots={SPOTS} />
    <div className="desk-pair">
      {source.pair.map(s => (
        <figure key={s.id}>
          <Look name={s.id} box={BOXES[s.id]} alt={s.name} />
          <figcaption>
            <b>{s.name}</b>
            {s.text}
          </figcaption>
        </figure>
      ))}
    </div>
    <Choice data={source.decision} />
  </Part>
);

/* ---------- Four numbers, four keys ---------- */

const LAST = numbers.length - 1;

// The reader checks the four numbers with the app's own keys. Pressing V over and over works too, and that is
// the point: at the end the page says what was missed.
const Keys = () => {
  const [at, setAt] = useState(0);
  const [done, setDone] = useState({});
  const [said, setSaid] = useState('');
  const all = Object.keys(done).length === numbers.length;
  const next = d => numbers.findIndex((_, i) => !d[i]);

  const press = key => {
    setSaid('');
    if (key === 'J') setAt(a => within(a + 1, LAST));
    if (key === 'K') setAt(a => within(a - 1, LAST));
    if (key === 'C' && !numbers[at].right) setSaid(shortcuts.fine);
    else if (key === 'V' || key === 'C') {
      const d = { ...done, [at]: key === 'V' ? 'verified' : 'corrected' };
      setDone(d);
      if (next(d) >= 0) setAt(next(d));
      else setSaid(d[0] === 'corrected' ? end.good : end.bad);
    }
  };
  const onKeyDown = e => {
    const key = e.key.toUpperCase();
    if (e.ctrlKey || e.metaKey || e.altKey || !keys.some(k => k.key === key)) return;
    e.preventDefault();
    press(key);
  };

  return (
    <Part id={shortcuts.id} data={shortcuts}>
      <p className="desk-hint">{shortcuts.hint}</p>
      <div className="desk-check" onKeyDown={onKeyDown}>
        <ol aria-label={shortcuts.label}>
          {numbers.map((n, i) => {
            const state = done[i] || (n.unsure ? 'unsure' : 'open');
            return (
              <li key={n.name} data-now={flag(i === at)} data-state={state}>
                <button type="button" aria-pressed={i === at} onClick={() => setAt(i)}>
                  <span>{n.name}</span>
                  <b>
                    <mark data-on={flag(done[i])}>{done[i] === 'corrected' ? n.right : n.value}</mark>
                  </b>
                  <span>{states[state]}</span>
                </button>
                <p aria-hidden={i !== at}>{n.source}</p>
              </li>
            );
          })}
        </ol>
        <ul>
          {keys.map(k => (
            <li key={k.key}>
              <button type="button" className="desk-key" onClick={() => press(k.key)}>
                <kbd>{k.key}</kbd>
                {k.name}
              </button>
            </li>
          ))}
          <li className="desk-key" data-missing="">
            <kbd>
              <s>{missing.name}</s>
            </kbd>
            {missing.text}
          </li>
        </ul>
        <p aria-live="polite">
          {said}
          {all && (
            <button
              type="button"
              onClick={() => {
                setDone({});
                setAt(0);
                setSaid('');
              }}
            >
              {shortcuts.again}
            </button>
          )}
        </p>
      </div>
      <Choice data={shortcuts.decision} />
    </Part>
  );
};

const Check = () => (
  <>
    <Source />
    <Keys />
  </>
);

export default Check;
