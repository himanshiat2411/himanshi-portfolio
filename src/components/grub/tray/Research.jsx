import { useRef, useState } from 'react';

import logo from '../../../assets/grub-n-grab/logo-light.svg';
import { RESEARCH } from '../../../content/grubngrab';
import { flag, Heads, Look, Panel, Part, Photo, Switch, Tabs, Tag, useShow, useTurned, View, Zoom } from './base';

const { interviews, themes, board, others, people } = RESEARCH;

/* ---------- The sheet ---------- */

// Where each quote stands on the sheet, [x, y, width, height] in its own pixels.
const QUOTES = [
  [8, 868, 508, 84],
  [544, 500, 540, 140],
  [1096, 346, 516, 104],
  [1644, 392, 520, 88],
  [2184, 780, 612, 176],
  [16, 1224, 500, 120],
  [566, 1870, 546, 114],
  [1108, 1260, 520, 142],
  [1660, 1840, 540, 144],
  [2196, 1346, 520, 90]
];

const SHEET = [2800, 1986];
const CLOSE = 660;

// The part of the sheet around a quote, kept on the paper.
const near = ([x, y, w, h]) => {
  const tall = (CLOSE * SHEET[1]) / SHEET[0];
  return [Math.max(0, Math.min(x + w / 2 - CLOSE / 2, SHEET[0] - CLOSE)), Math.max(0, Math.min(y + h / 2 - tall / 2, SHEET[1] - tall)), CLOSE];
};

// All ten interviews on one sheet. Picking a person moves the sheet to what they said.
const Sheet = () => {
  const box = useRef(null);
  const [at, setAt] = useState(0);
  const stop = useShow(box, 1, 1200, () => setAt(5));
  const person = interviews.people[at - 1];
  const spot = QUOTES[at - 1];
  return (
    <Part data={interviews}>
      <div ref={box} className="grub-sheet">
        <Panel id="sheet" at={at} data-close={flag(person)}>
          <Zoom name="research/sheet" alt={interviews.alt} view={spot ? near(spot) : [0, 0, SHEET[0]]} ratio={SHEET.join(' / ')} spot={spot} />
        </Panel>
        <div>
          <Tabs
            id="sheet"
            label={interviews.label}
            items={[{ name: interviews.all }, ...interviews.people.map((_, i) => ({ name: String(i + 1) }))]}
            at={at}
            onPick={i => {
              stop();
              setAt(i);
            }}
          >
            {p => p.name}
          </Tabs>
          {person && (
            <blockquote key={at}>
              <p>“{person.quote}”</p>
              <cite>{person.who}</cite>
            </blockquote>
          )}
        </div>
      </div>
    </Part>
  );
};

/* ---------- The four themes ---------- */

// The part of the app each theme became.
const BECAME = {
  access: { name: 'screens/swaps', box: [30, 480, 920, 500], alt: 'Items on the swap feed' },
  trust: { name: 'screens/product', box: [40, 1356, 920, 308], alt: 'A verified seller, with a rating of 4.5 and 120 swaps' },
  waste: { name: 'screens/sell', box: [30, 440, 915, 500], alt: 'The form to list an item' },
  money: { name: 'screens/swap-item', box: [30, 236, 915, 160], alt: 'The switch between selling and swapping' }
};

// Four sticky notes in a pile. The one that was on top goes to the back.
const Themes = () => {
  const [at, setAt] = useState(0);
  const [left, setLeft] = useState(-1);
  const n = themes.items.length;
  const theme = themes.items[at];
  const pick = i => {
    if (i === at) return;
    setLeft(at);
    setAt(i);
  };
  return (
    <Part data={themes}>
      <div className="grub-themes">
        <button type="button" className="grub-pile" onClick={() => pick((at + 1) % n)} aria-label={themes.next}>
          {themes.items.map((t, i) => (
            <span key={t.id} data-note={t.id} data-left={flag(i === left)} style={{ '--back': (i - at + n) % n }}>
              “{t.text}”
            </span>
          ))}
        </button>
        <div>
          <Tabs id="theme" label={themes.label} items={themes.items} at={at} onPick={pick}>
            {t => t.name}
          </Tabs>
          <Panel id="theme" at={at}>
            <p className="grub-said">
              <strong>
                {theme.said} <small>of {themes.of}</small>
              </strong>
              <Heads n={theme.said} of={themes.of} />
            </p>
            <p className="grub-so">{theme.so}</p>
            <View key={theme.id} {...BECAME[theme.id]} />
          </Panel>
        </div>
      </div>
    </Part>
  );
};

/* ---------- The board ---------- */

const Board = () => (
  <Part data={board}>
    <div className="grub-board">
      <Look name="research/affinity" box={[60, 30, 2230, 1660]} alt={board.alt} />
      <ul>
        {board.said.map(s => (
          <li key={s.n}>
            <b>
              {s.n} <small>of 10</small>
            </b>
            <Heads n={s.n} of={10} />
            <span>{s.text}</span>
          </li>
        ))}
      </ul>
    </div>
  </Part>
);

/* ---------- Guess who ---------- */

// Five tiles, like in the game. The ones that lack what the reader picked fall over.
const Others = () => {
  const box = useRef(null);
  const [picked, turn] = useTurned();
  const show = [2, 1];
  const stop = useShow(box, 2, 1100, n => turn(show[n - 1]));
  const left = others.apps.filter(a => picked.every(i => a.has.includes(others.needs[i].id)));
  return (
    <Part data={others}>
      <div ref={box} className="grub-who">
        <p>{others.hint}</p>
        <div role="group" aria-label={others.label}>
          {others.needs.map((n, i) => (
            <button
              key={n.id}
              type="button"
              aria-pressed={picked.includes(i)}
              onClick={() => {
                stop();
                turn(i);
              }}
            >
              {n.name}
            </button>
          ))}
        </div>
        <ul>
          {others.apps.map(a => (
            <li key={a.id} data-app={a.id} data-down={flag(!left.includes(a))}>
              <div>
                {a.id === 'grub' ? <img src={logo} width="185" height="131" alt="" /> : <Photo name={`logos/${a.id}`} />}
                <b>{a.name}</b>
                <span>
                  {a.has.length} of {others.needs.length}
                </span>
                <p>
                  {others.needs
                    .filter(n => a.has.includes(n.id))
                    .map(n => n.name)
                    .join(', ')}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Part>
  );
};

/* ---------- Two people, one mattress ---------- */

const People = () => {
  const [stuck, setStuck] = useState(false);
  return (
    <Part data={people}>
      <div className="grub-people">
        {people.ends.map(p => (
          <section key={p.id} data-person={p.id}>
            <Photo name={`people/${p.id}`} alt={`${p.name}, ${p.role}`} />
            <h4>
              {p.name} <span>{p.role}</span>
            </h4>
            <ul key={String(stuck)}>
              {(stuck ? p.stuck : p.wants).map(t => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>
        ))}
        <Tag note={people.thing.note}>{people.thing.name}</Tag>
        <Switch label={people.label} words={people.ways} on={stuck} onChange={setStuck} />
      </div>
    </Part>
  );
};

const Research = () => (
  <>
    <Sheet />
    <Themes />
    <Board />
    <Others />
    <People />
  </>
);

export default Research;
