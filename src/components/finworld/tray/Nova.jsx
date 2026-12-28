import { useState } from 'react';

import { DESIGN } from '../../../content/finworld';
import { Choice, Look, Part, Sub } from './base';

const { nova } = DESIGN;
const { suggest } = nova;

const BOXES = {
  upload: [1290, 296, 400, 520],
  model: [1412, 876, 366, 476],
  dashboard: [1356, 540, 414, 538]
};

// One empty cell and one suggestion for it. Nothing is written into the cell until the reader says so.
const Suggest = () => {
  const [said, setSaid] = useState('');
  return (
    <div className="fin-suggest" data-said={said || undefined}>
      <div className="fin-empty">
        <small>{suggest.cell}</small>
        <b aria-live="polite">{said === 'applied' ? suggest.value : suggest.empty}</b>
      </div>
      <div className="fin-nova">
        <b>{suggest.who}</b>
        {said ? (
          <>
            <p>{suggest[said]}</p>
            <button type="button" className="tr-button" data-quiet="" onClick={() => setSaid('')}>
              {suggest.undo}
            </button>
          </>
        ) : (
          <>
            <p>
              <code>= {suggest.text}</code>
              <small>{suggest.used}</small>
            </p>
            <button type="button" className="tr-button" onClick={() => setSaid('applied')}>
              {suggest.apply}
            </button>
            <button type="button" className="tr-button" data-quiet="" onClick={() => setSaid('dismissed')}>
              {suggest.dismiss}
            </button>
          </>
        )}
      </div>
    </div>
  );
};

const Nova = () => (
  <Part id={nova.id} data={nova}>
    <Suggest />
    <Sub heading={nova.placesHeading}>
      <ul className="fin-places">
        {nova.screens.map((s, i) => (
          <li key={s.id} style={{ '--i': i }}>
            <p>
              <b>{s.name}</b> {s.text}
            </p>
            <Look name={`screens/${s.id}`} box={BOXES[s.id]} alt={`${s.name}: ${s.text}`} />
          </li>
        ))}
      </ul>
    </Sub>
    <Choice data={nova.decision} />
  </Part>
);

export default Nova;
