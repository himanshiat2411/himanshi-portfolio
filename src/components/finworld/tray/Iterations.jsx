import { useRef, useState } from 'react';

import { ITERATIONS } from '../../../content/finworld';
import { Look, Mark, Panel, Part, still, Tabs, usePic, useShow } from './base';

// The ring around what changed in each version.
const CHANGED = {
  'iterations/dashboard-1': [309, 402, 392, 355],
  'iterations/dashboard-2': [304, 139, 1062, 283],
  'iterations/dashboard-3': [83, 85, 229, 901],
  'screens/dashboard': [10, 96, 60, 760],
  'iterations/home-1': [30, 104, 230, 284],
  'iterations/home-2': [318, 170, 1074, 96],
  'screens/home': [22, 214, 286, 880]
};

// The versions the way a spreadsheet keeps them: a list to go back through, with what changed marked. A newer
// version is drawn over the one before it from the left, an older one uncovers from the right.
const History = ({ id, data }) => {
  const box = useRef(null);
  const { items, last } = data;
  // Without motion it opens on the final version.
  const [[at, was], setAt] = useState(() => Array(2).fill(still() ? items.length - 1 : 0));
  const pic = usePic();
  const go = i => i !== at && setAt([i, at]);
  const stop = useShow(box, items.length - 1, 1900, n => setAt([n, n - 1]));
  const shown = [...new Set([was, at])].sort((a, b) => a - b);
  const version = items[at];
  const { width, height } = pic(version.id);
  return (
    <div ref={box} className="fin-history">
      <Panel id={id} at={at} className="fin-versions" data-back={at < was ? '' : undefined}>
        {shown.map(i => (
          <Look key={`${i}-${at}`} name={items[i].id} alt={`${items[i].name}: ${items[i].text}`} data-moves={i === Math.max(at, was) && at !== was ? '' : undefined} />
        ))}
        <Mark key={at} spot={CHANGED[version.id]} box={[0, 0, width, height]} />
      </Panel>
      <div>
        <h4>{ITERATIONS.history}</h4>
        <Tabs
          id={id}
          label={data.name}
          items={items}
          at={at}
          upright
          onPick={i => {
            stop();
            go(i);
          }}
        >
          {(v, on, i) => (
            <>
              <b>
                {v.name}
                {i === items.length - 1 && <small>{last}</small>}
              </b>
              <span>{v.text}</span>
            </>
          )}
        </Tabs>
      </div>
    </div>
  );
};

const Iterations = () => (
  <>
    <Part data={ITERATIONS.dashboard}>
      <History id="versions-dashboard" data={ITERATIONS.dashboard} />
    </Part>
    <Part data={ITERATIONS.home}>
      <History id="versions-home" data={ITERATIONS.home} />
    </Part>
  </>
);

export default Iterations;
