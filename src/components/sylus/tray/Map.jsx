import { useState } from 'react';

import { DESIGN } from '../../../content/sylus';
import { flag, Look, Mark, Panel, Part, Tabs } from './base';

const { map } = DESIGN;
const { setup, workspaces } = map;
// The top of each home screen.
const BOX = [0, 0, 1440, 900];

// The whole product in one picture. The setup runs along the top, and its one question opens one of two
// workspaces. The menu is pulled out of the screen, large enough to read.
const Map = () => {
  const [at, setAt] = useState(0);
  const space = workspaces[at];
  return (
    <Part data={map}>
      <div className="syl-map">
        <ol className="syl-path" aria-label={setup.name}>
          {setup.steps.map((s, i) => (
            <li key={s} data-asks={flag(i === setup.asks)}>
              {s}
            </li>
          ))}
        </ol>
        <Tabs id="space" label={setup.steps[setup.asks]} items={workspaces} at={at} onPick={setAt} className="syl-spaces">
          {w => (
            <>
              <b>{w.name}</b> <span>{w.text}</span>
            </>
          )}
        </Tabs>
        <Panel id="space" at={at} className="syl-home">
          <div className="syl-menu">
            <h4>{map.menu}</h4>
            <ul key={space.name}>
              {space.screens.map((s, i) => (
                <li key={s} style={{ '--i': i }}>
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <Look key={space.on} name={space.on} box={BOX} alt={space.alt}>
            <Mark spot={space.spot} box={BOX} />
          </Look>
        </Panel>
      </div>
    </Part>
  );
};

export default Map;
