import { useState } from 'react';

import { MEASURE } from '../../../content/sylus';
import { Panel, Part, Tabs } from './base';

const { items, note, part, ways } = MEASURE;

const Way = ({ way }) => (
  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
    <path d={way === 'up' ? 'M8 13V3M3.5 7.5 8 3l4.5 4.5' : 'M8 3v10M3.5 8.5 8 13l4.5-4.5'} />
  </svg>
);

// The cards on top of the product's own dashboard, with no number on them yet. The picked one says what its
// number would tell.
const Metrics = () => {
  const [at, setAt] = useState(0);
  return (
    <Part data={part}>
      <div className="syl-metrics">
        <Tabs id="metrics" label={part.name} items={items} at={at} onPick={setAt} hovers>
          {m => (
            <>
              <b>{m.metric}</b>
              <i aria-hidden="true">–</i>
              <span>
                <Way way={m.way} />
                {ways[m.way]}
              </span>
            </>
          )}
        </Tabs>
        <Panel id="metrics" at={at}>
          <p>{items[at].text}</p>
          <p>{items[at].full}</p>
        </Panel>
      </div>
      <p className="syl-small">{note}</p>
    </Part>
  );
};

export default Metrics;
