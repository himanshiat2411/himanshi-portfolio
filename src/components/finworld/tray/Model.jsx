import { useMemo, useRef, useState } from 'react';

import { DESIGN } from '../../../content/finworld';
import { Choice, flag, INPUTS, model, money, Part, plain, Traces } from './base';
import { Shown } from './Shown';

const { trace, screen, notes, decision, ...part } = DESIGN.model;
const { blocks, groups } = trace;
const PAIRS = blocks.flatMap(b => (b.from || []).map(from => [from, b.id]));

const { revenue, margin, ebitda, net } = model(INPUTS);
const VALUES = {
  price: money(INPUTS.price),
  units: plain(INPUTS.units),
  variable: money(INPUTS.variable),
  fixed: money(INPUTS.fixed),
  tax: `${INPUTS.tax}%`,
  revenue: money(revenue),
  margin: `${plain(margin)}%`,
  ebitda: money(ebitda),
  net: money(net)
};

// Everything a block is worked out from, all the way back.
const behind = id => [id, ...(blocks.find(b => b.id === id).from || []).flatMap(behind)];

const Trace = () => {
  const canvas = useRef(null);
  const [at, setAt] = useState('net');
  const chain = useMemo(() => behind(at), [at]);
  const block = blocks.find(b => b.id === at);
  return (
    <>
      <p className="fin-hint">{trace.hint}</p>
      <div className="fin-trace">
        <p className="fin-bar" aria-live="polite">
          <i aria-hidden="true">fx</i>
          <span>
            <small>{block.name}</small> <code>= {block.formula || VALUES[at]}</code>
          </span>
        </p>
        <div ref={canvas} className="fin-canvas">
          <Traces box={canvas} pairs={PAIRS} on={(from, to) => chain.includes(from) && chain.includes(to)} />
          {groups.map((g, n) => (
            <section key={g} data-group={n}>
              <h4>{g}</h4>
              {blocks
                .filter(b => b.group === n)
                .map(b => (
                  <button
                    key={b.id}
                    type="button"
                    data-cell={b.id}
                    data-on={flag(chain.includes(b.id))}
                    aria-pressed={b.id === at}
                    onClick={() => setAt(b.id)}
                    onPointerEnter={e => e.pointerType === 'mouse' && setAt(b.id)}
                  >
                    <small>{b.name}</small>
                    {VALUES[b.id]}
                  </button>
                ))}
            </section>
          ))}
        </div>
      </div>
    </>
  );
};

const SPOTS = [
  [92, 104, 300, 1150],
  [420, 744, 940, 480]
];

const Model = () => (
  <Part id={part.id} data={part}>
    <Trace />
    <Shown name={`screens/${screen.id}`} alt={`${screen.name}: ${screen.text}`} notes={notes} spots={SPOTS} />
    <Choice data={decision} />
  </Part>
);

export default Model;
