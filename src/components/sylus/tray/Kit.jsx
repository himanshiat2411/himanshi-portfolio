import { useState } from 'react';

import { KIT } from '../../../content/sylus';
import { Aside, Back, Bar, flag, Go, Panel, Part, Tabs, View, within } from './base';

const { colorHint, colors, colour, contrast, parts, pieces } = KIT;

// The two screens the colours are found on, and the part of each that shows.
const SCREENS = { 'planner-mix': [0, 0, 1440, 885], 'brand-upload': [0, 0, 1363, 838] };

// A real screen, faint. The picked colour stays on it, everywhere it is used.
const Colors = () => {
  const [at, setAt] = useState(0);
  return (
    <Part data={colour}>
      <Aside>{colorHint}</Aside>
      <div className="syl-colors">
        <Panel id="colors" at={at}>
          {Object.entries(SCREENS).map(([name, box]) => (
            <div key={name} data-on={flag(colors[at].on === name)}>
              <View name={name} box={box} />
              {colors.map(
                (c, i) => c.on === name && <View key={c.id} name={`kit/on-${c.id}`} box={box} alt={i === at ? `${c.name}: ${c.use}` : ''} data-on={flag(i === at)} />
              )}
            </div>
          ))}
        </Panel>
        <Tabs id="colors" label={colour.name} items={colors} at={at} onPick={setAt} upright hovers>
          {c => (
            <>
              <i style={{ background: c.hex }} />
              <b>{c.name}</b>
              <span>{c.use}</span>
              <small>{c.hex}</small>
            </>
          )}
        </Tabs>
      </div>
    </Part>
  );
};

const { button, chips, input, pills, steps } = pieces;

const Steps = () => {
  const [n, setN] = useState(3);
  return (
    <>
      <p className="syl-count">
        <Bar at={n / steps.n} />
        {n} / {steps.n}
      </p>
      <div>
        <Back onClick={() => setN(within(n - 1, steps.n))} disabled={n <= 1}>
          {steps.back}
        </Back>
        <Go onClick={() => setN(within(n + 1, steps.n))} disabled={n >= steps.n}>
          {steps.next}
        </Go>
      </div>
    </>
  );
};

// A name of two letters or more is fine: the edge turns green, and a check comes with it.
const Field = () => {
  const [text, setText] = useState('');
  return (
    <label data-fine={flag(text.trim().length > 1)}>
      {input.label}
      <span>
        <input value={text} placeholder={input.placeholder} autoComplete="off" maxLength={28} onChange={e => setText(e.target.value)} />
        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
          <path d="m3 8.5 3.2 3.2L13 4.8" />
        </svg>
      </span>
    </label>
  );
};

const Pills = () => {
  const [at, setAt] = useState(0);
  return (
    <div role="group" aria-label={pills.name}>
      {pills.items.map((p, i) => (
        <button key={p} type="button" aria-pressed={i === at} onClick={() => setAt(i)}>
          {p}
        </button>
      ))}
    </div>
  );
};

const Chips = () => {
  const [gone, setGone] = useState([]);
  return (
    <ul>
      {chips.items
        .filter(c => !gone.includes(c))
        .map(c => (
          <li key={c}>
            #{c}
            <button type="button" aria-label={`${chips.remove} #${c}`} onClick={() => setGone([...gone, c])}>
              <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
                <path d="m3 3 6 6M9 3 3 9" />
              </svg>
            </button>
          </li>
        ))}
      <li>
        <button type="button" disabled={!gone.length} onClick={() => setGone(gone.slice(0, -1))}>
          {chips.add}
        </button>
      </li>
    </ul>
  );
};

const PIECES = [
  ['steps', <Steps key="steps" />, steps.name],
  ['input', <Field key="input" />, input.name],
  [
    'button',
    <button key="button" type="button">
      <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
        <path d="M8 3v10M3 8h10" />
      </svg>
      {button.label}
    </button>,
    button.name
  ],
  ['pills', <Pills key="pills" />, pills.name],
  ['chips', <Chips key="chips" />, chips.name]
];

const Pieces = () => (
  <Part data={parts}>
    <ul className="syl-pieces">
      {PIECES.map(([id, piece, name]) => (
        <li key={id} data-piece={id}>
          <div>{piece}</div>
          <p>{name}</p>
        </li>
      ))}
    </ul>
  </Part>
);

const Contrast = () => (
  <Part data={{ ...KIT.reading, more: KIT.more }}>
    <ul className="syl-contrast">
      {contrast.map(c => (
        <li key={c.what}>
          <div style={{ color: c.pair[0], background: c.pair[1] }}>{c.ratio}</div>
          <p>
            <b>{c.what}</b> {c.result}
          </p>
        </li>
      ))}
    </ul>
  </Part>
);

const Kit = () => (
  <>
    <Colors />
    <Pieces />
    <Contrast />
  </>
);

export default Kit;
