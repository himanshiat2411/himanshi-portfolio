import { useRef, useState } from 'react';

import { OUTCOME } from '../../../content/takshila';
import { Look, Panel, Part, Tabs, useShow, View } from './base';
import './outcome.css';

// One live page, large, and the six of them small underneath. It goes through them once by itself.
const Live = ({ items, link }) => {
  const ref = useRef(null);
  const [at, setAt] = useState(0);
  const stop = useShow(ref, items.length, 1500, n => setAt(n % items.length));
  const { pic: name, alt } = items[at];
  return (
    <div className="tak-live" ref={ref} onPointerDown={stop} onKeyDown={stop}>
      <Panel id="live" at={at}>
        <p>
          <a href={link.to} target="_blank" rel="noreferrer">
            {link.label}
          </a>
        </p>
        <Look key={name} name={name} box={name === 'live/describe' ? [0, 0, 1120, 560] : [0, 0, 1440, 720]} alt={alt} />
      </Panel>
      <Tabs
        id="live"
        label={OUTCOME.heading}
        items={items}
        at={at}
        hovers
        onPick={i => {
          stop();
          setAt(i);
        }}
      >
        {i => (
          <>
            <View name={i.pic} box={i.pic === 'live/describe' ? [0, 0, 1120, 700].map((v, n) => (n === 3 ? 570 : v)) : [0, 0, 1440, 733]} />
            <b>{i.name}</b>
            <span>{i.text}</span>
          </>
        )}
      </Tabs>
    </div>
  );
};

const Outcome = () => (
  <Part id="outcome-1" data={{ heading: OUTCOME.note }}>
    <Live items={OUTCOME.items} link={OUTCOME.link} />
  </Part>
);

export default Outcome;
