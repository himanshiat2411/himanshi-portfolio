import { useRef, useState } from 'react';

import { ITERATIONS } from '../../../content/earnings-desk';
import { Drag, flag, Look, Mark, Panel, Part, still, Switch, Tabs, usePic, useShow } from './base';

const { board, numbers, review, states } = ITERATIONS;

// The ring around what changed in each version.
const MARKS = {
  'version-1': [683, 222, 528, 84],
  'version-2': [902, 350, 664, 386],
  'version-3': [100, 131, 606, 48],
  numbers: [390, 504, 884, 112]
};

/* ---------- The board ---------- */

const Picture = ({ name, ...rest }) => {
  const { src, width, height } = usePic()(name);
  return <img src={src} width={width} height={height} loading="lazy" draggable="false" {...rest} />;
};

// A wireframe over the finished screen, with a line to drag between them.
const Compare = () => {
  const box = useRef(null);
  const [at, setAt] = useState(0);
  const [split, setSplit] = useState(() => (still() ? 50 : 100));
  const stop = useShow(box, 1, 700, () => setSplit(50));
  const version = board.items[at];
  return (
    <Part data={board}>
      <Tabs id="board" label={board.label} items={board.items} at={at} onPick={setAt} className="desk-versions">
        {(v, _, i) => (
          <>
            <small>Version {i + 1}</small>
            <b>{v.name}</b>
            <span>{v.text}</span>
          </>
        )}
      </Tabs>
      <Panel id="board" at={at}>
        <div ref={box} className="desk-compare" style={{ '--split': `${split}%` }}>
          <Picture name={board.last.id} alt={`${board.last.name}: ${board.last.text}`} />
          <Picture key={version.id} name={version.id} alt={`Version ${at + 1}: ${version.name}`} data-old="" />
          <i />
          <Drag
            label={board.drag}
            min="0"
            max="100"
            value={split}
            said={`${split}%`}
            onStart={stop}
            onChange={setSplit}
          />
        </div>
      </Panel>
      <p className="desk-ends">
        <span>
          <b>Version {at + 1}</b> {board.note}
        </span>
        <span aria-hidden="true">{board.hint}</span>
        <span>
          <b>{board.last.name}</b> {board.last.text}
        </span>
      </p>
    </Part>
  );
};

/* ---------- Checking a number ---------- */

const Numbers = () => {
  const [at, setAt] = useState(0);
  const { width, height } = usePic()(numbers.items[at].id);
  const item = numbers.items[at];
  return (
    <Part data={numbers}>
      <div className="desk-steps">
        <Tabs id="numbers" label={numbers.label} items={numbers.items} at={at} onPick={setAt} upright hovers>
          {v => (
            <>
              <b>{v.name}</b>
              <span>{v.text}</span>
            </>
          )}
        </Tabs>
        <Panel id="numbers" at={at} className="desk-step">
          <Look key={item.id} name={item.id} alt={`${item.name}: ${item.text}`} />
          <Mark spot={MARKS[item.id]} box={[0, 0, width, height]} />
        </Panel>
      </div>
    </Part>
  );
};

/* ---------- The six fixes ---------- */

const Chip = ({ children }) => <span className="desk-chip">{children}</span>;
const Press = ({ children, look }) => (
  <span className="desk-press" data-look={look}>
    {children}
  </span>
);

const FIGURES = ['9,200', '85', '8,234'];

// Each fix the way it looked in version 2 and in version 3, with the words from the wireframes.
const FIXES = {
  button: fixed => (
    <>
      <Chip>On leave</Chip>
      {fixed && <Press>Assign cover</Press>}
    </>
  ),
  align: fixed => (
    <span className="desk-column" data-end={flag(fixed)}>
      {FIGURES.map(f => (
        <span key={f}>{f}</span>
      ))}
    </span>
  ),
  grey: fixed => (
    <span className="desk-grey" data-fixed={flag(fixed)}>
      Lumen Retail
    </span>
  ),
  words: fixed => (
    <>
      {!fixed && <Chip>AI unsure</Chip>}
      {!fixed && <Chip>Low conf.</Chip>}
      <Chip>Low confidence</Chip>
    </>
  ),
  blocked: fixed =>
    fixed ? (
      <span className="desk-next">
        <span>Read</span>
        <b>Check numbers</b>
        <span>Set view</span>
      </span>
    ) : (
      <Press look="off">Set view</Press>
    ),
  black: fixed => (
    <span className="desk-blocks">
      {[0, 1, 2, 3].map(i => (
        <i key={i} data-on={flag(!fixed || i === 3)} />
      ))}
    </span>
  )
};

const Fixes = () => {
  const [fixed, setFixed] = useState(false);
  return (
    <Part data={review}>
      <div className="desk-above">
        <Switch label={review.label} words={review.ways} on={fixed} onChange={setFixed} />
      </div>
      <ul className="desk-fixes" data-fixed={flag(fixed)}>
        {review.items.map(f => (
          <li key={f.id}>
            <div>{FIXES[f.id](fixed)}</div>
            <p>{f.name}</p>
          </li>
        ))}
      </ul>
    </Part>
  );
};

/* ---------- A bad day ---------- */

const BadDay = () => (
  <Part data={states}>
    <ul className="desk-states">
      {states.items.map(s => (
        <li key={s.id}>
          <div>
            {s.saved ? (
              <p className="desk-saved">
                {s.saved} <b>{s.action}</b>
              </p>
            ) : (
              <>
                {s.chip && <Chip>{s.chip}</Chip>}
                {s.title && <b>{s.title}</b>}
                {s.text && <p>{s.text}</p>}
                {s.done && <i className="desk-progress" style={{ '--to': s.done[0] / s.done[1] }} />}
                {s.action && <Press look="quiet">{s.action}</Press>}
              </>
            )}
          </div>
          <p>{s.name}</p>
        </li>
      ))}
    </ul>
  </Part>
);

const Iterations = () => (
  <>
    <Compare />
    <Numbers />
    <Fixes />
    <BadDay />
  </>
);

export default Iterations;
