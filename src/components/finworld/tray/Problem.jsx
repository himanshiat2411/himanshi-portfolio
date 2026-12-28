import { Fragment, useState } from 'react';

import { PROBLEM } from '../../../content/finworld';
import { Drag, flag, Part, useTurned } from './base';

const { wrong, users } = PROBLEM;

// Below this many hundredths of the width a column is too narrow for its words, so it shows what a spreadsheet does.
const NARROW = 30;

// A number is large, and a formula is small and only breaks where one of its pieces ends.
const Cell = ({ text, hidden }) => (
  <code data-formula={flag(text.startsWith('='))} aria-hidden={hidden}>
    {text.split(/(?<=,|\))/).map((piece, i) => (
      <Fragment key={i}>
        {piece}
        <wbr />
      </Fragment>
    ))}
  </code>
);

const Problem = () => {
  const [turned, turn] = useTurned();
  const [split, setSplit] = useState(50);
  const said = split < NARROW ? users.ends[1].name : split > 100 - NARROW ? users.ends[0].name : 'Both';
  return (
    <>
      <Part data={wrong}>
        <p className="fin-hint">{wrong.hint}</p>
        <ul className="fin-wrongs">
          {wrong.items.map((item, i) => (
            <li key={item.name}>
              <button type="button" aria-expanded={turned.includes(i)} data-turned={flag(turned.includes(i))} onClick={() => turn(i)}>
                <small>{item.label}</small>
                {item.files ? (
                  <span className="fin-copies">
                    {item.files.map((f, n) => (
                      <code key={f} style={{ '--i': n }} aria-hidden={n > 0 && !turned.includes(i)}>
                        {f}
                      </code>
                    ))}
                  </span>
                ) : (
                  <span className="fin-peek">
                    <Cell text={item.front} hidden={turned.includes(i)} />
                    <Cell text={item.back} hidden={!turned.includes(i)} />
                  </span>
                )}
              </button>
              <h4>{item.name}</h4>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </Part>

      <Part id="users" data={users}>
        <p className="fin-hint">{users.hint}</p>
        <div className="fin-users" style={{ '--split': `${split}%` }}>
          {users.ends.map((end, n) => (
            <section key={end.name} data-narrow={flag(n ? split > 100 - NARROW : split < NARROW)}>
              <div>
                <h4>{end.name}</h4>
                <p>{end.text}</p>
                {users.pairs.map(pair => (
                  <dl key={pair.name}>
                    <dt>{pair.name}</dt>
                    {pair[n ? 'b' : 'a'].map(t => (
                      <dd key={t}>{t}</dd>
                    ))}
                  </dl>
                ))}
              </div>
              <i aria-hidden="true">{'#'.repeat(96)}</i>
            </section>
          ))}
          <span className="fin-border" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="24" height="24">
              <path d="M9 8l-4 4 4 4M15 8l4 4-4 4" />
            </svg>
          </span>
          <Drag label={users.label} value={split} min={0} max={100} said={said} onChange={v => setSplit(Math.max(14, Math.min(86, v)))} />
        </div>
      </Part>
    </>
  );
};

export default Problem;
