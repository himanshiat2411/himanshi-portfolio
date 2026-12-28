import { useRef, useState } from 'react';

import { ITERATIONS } from '../../../content/sylus';
import { flag, Look, Mark, Panel, Part, still, Tabs, useShow, View } from './base';

const { first, last, rounds } = ITERATIONS;

// Four screens and how each one changed. A new version comes to the front, and the ones before it move back.
const Iterations = () => {
  const box = useRef(null);
  const [round, setRound] = useState(0);
  // Without motion it opens on the final version.
  const [at, setAt] = useState(() => (still() ? rounds[0].items.length - 1 : 0));
  const { heading, items } = rounds[round];
  const stop = useShow(box, rounds[0].items.length - 1, 1700, setAt);
  const go = i => {
    stop();
    setAt(i);
  };
  return (
    <div className="tr-part">
      <Tabs
        id="round"
        label={ITERATIONS.heading}
        items={rounds}
        at={round}
        onPick={i => {
          setRound(i);
          go(rounds[i].items.length - 1);
        }}
        className="syl-rounds"
      >
        {r => r.name}
      </Tabs>
      <Panel id="round" at={round}>
        <Part key={round} data={{ heading }}>
          <div ref={box} className="syl-versions">
            <Tabs id="version" label={rounds[round].name} items={items} at={at} onPick={go} upright>
              {(v, on, i) => (
                <>
                  <span>{[first, ...Array(items.length - 2).fill(''), last][i]}</span>
                  <b>{v.name}</b> {v.text}
                </>
              )}
            </Tabs>
            <Panel id="version" at={at} style={{ '--n': items.length }}>
              {items.map((v, i) => (
                <div key={v.id} data-gone={flag(i > at)} style={{ '--back': Math.max(0, at - i) }}>
                  {i === at ? (
                    <Look name={v.id} box={v.box} alt={`${v.name}: ${v.text}`}>
                      <Mark spot={v.ring} box={v.box} />
                    </Look>
                  ) : (
                    <View name={v.id} box={v.box} />
                  )}
                </div>
              ))}
            </Panel>
          </div>
        </Part>
      </Panel>
    </div>
  );
};

export default Iterations;
