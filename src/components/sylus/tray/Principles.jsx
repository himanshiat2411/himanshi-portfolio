import { useState } from 'react';

import { PROCESS } from '../../../content/sylus';
import { flag, Panel, Part, Tabs, usePic, Zoom } from './base';

const { lawAlt, laws, method } = PROCESS;
const SCREENS = [...new Set(laws.map(l => l.on))];

// Eight principles, and the place on the screens where each one shows. A screen that isn't meant rests whole
// behind the others, so the next one starts from there and goes in.
const Principles = () => {
  const pic = usePic();
  const [at, setAt] = useState(0);
  const law = laws[at];
  return (
    <Part data={method}>
      <dl className="syl-stood">
        {method.items.map(m => (
          <div key={m.name}>
            <dt>{m.name}</dt>
            <dd>{m.text}</dd>
          </div>
        ))}
      </dl>
      <div className="syl-laws">
        <Tabs id="laws" label={method.items[0].name} items={laws} at={at} onPick={setAt} upright hovers>
          {l => l.name}
        </Tabs>
        <Panel id="laws" at={at}>
          <div className="syl-seen">
            {SCREENS.map(name => {
              const on = name === law.on;
              return (
                <div key={name} data-on={flag(on)} aria-hidden={!on}>
                  <Zoom name={name} alt={on ? `${law.name}: ${lawAlt}` : ''} view={on ? law.view : [0, 0, pic(name).width]} ratio="3 / 2" spot={on ? law.spot : undefined} />
                </div>
              );
            })}
          </div>
          <p>{law.text}</p>
        </Panel>
      </div>
    </Part>
  );
};

export default Principles;
