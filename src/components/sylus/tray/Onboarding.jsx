import { useRef, useState } from 'react';

import { DESIGN } from '../../../content/sylus';
import { Aside, Back, Dusk, flag, Go, Look, Panel, Part, Tabs, useShow, View, within } from './base';

const { onboarding } = DESIGN;
const { steps } = onboarding;
const LAST = steps.length - 1;
// The white board, without the evening around it. The figure has its own. The login has no board: there the
// evening is part of the screen.
const BOARD = [64, 53, 1235, 732];
const LOGIN = [36, 46, 1291, 765.2];

// The five screens of the setup as one strip of boards. They pass in front of one evening sky, the way the
// product does it, and its own two buttons move them.
const Onboarding = () => {
  const box = useRef(null);
  const [at, setAt] = useState(0);
  const stop = useShow(box, LAST, 1700, setAt);
  const go = i => {
    stop();
    setAt(within(i, LAST));
  };
  return (
    <Part id={onboarding.id} data={onboarding}>
      <Aside>{onboarding.why}</Aside>
      <div ref={box} className="syl-setup">
        <div>
          <Dusk />
          <Tabs id="setup" label={onboarding.name} items={steps} at={at} onPick={go} className="syl-setup-steps">
            {s => s.name}
          </Tabs>
          <div className="syl-boards" style={{ '--at': at }}>
            {steps.map((s, i) => {
              const soft = i === 0;
              const box = soft ? LOGIN : BOARD;
              return i === at ? (
                <Look key={s.id} name={s.id} box={box} alt={`${s.name}: ${s.text}`} data-soft={flag(soft)} />
              ) : (
                <View key={s.id} name={s.id} box={box} data-soft={flag(soft)} onClick={() => go(i)} />
              );
            })}
          </div>
        </div>
        <Panel id="setup" at={at} className="syl-setup-words">
          <p>
            <b>{steps[at].name}</b> {steps[at].text}
          </p>
          <div>
            <Back onClick={() => go(at - 1)} disabled={at === 0}>
              {onboarding.back}
            </Back>
            <Go onClick={() => go(at + 1)} disabled={at === LAST}>
              {onboarding.next}
            </Go>
          </div>
        </Panel>
      </div>
    </Part>
  );
};

export default Onboarding;
