import { useRef, useState } from 'react';

import { DESIGN } from '../../../content/grubngrab';
import { Choice, Panel, Part, Phone, Tabs, useShow } from './base';

const { verify } = DESIGN;

// The five steps of signing up, side by side. The picked one stands forward.
const Verify = () => {
  const box = useRef(null);
  const [at, setAt] = useState(0);
  const stop = useShow(box, verify.screens.length - 1, 1100, setAt);
  const step = verify.screens[at];
  return (
    <Part id={verify.id} data={verify}>
      <div ref={box} className="grub-verify">
        <Tabs
          id="verify"
          label={verify.label}
          items={verify.screens}
          at={at}
          hovers
          onPick={i => {
            stop();
            setAt(i);
          }}
        >
          {s => (
            <>
              <Phone screens={[{ id: `screens/${s.id}` }]} />
              <b>{s.name}</b>
            </>
          )}
        </Tabs>
        <Panel id="verify" at={at}>
          <p key={step.id}>{step.text}</p>
        </Panel>
      </div>
      <Choice data={verify.choice} />
    </Part>
  );
};

export default Verify;
