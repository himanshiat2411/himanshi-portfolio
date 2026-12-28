import { useRef, useState } from 'react';

import { DESIGN } from '../../../content/sylus';
import { Aside, flag, Look, Panel, Part, Tabs, useShow, View } from './base';

const { create } = DESIGN;
const { steps } = create;
const LAST = steps.length - 1;

// The finished post on the preview screen, cut where the steps make it: the account is known from the setup,
// the second step writes the words, and the third one makes the picture.
const SLICES = [
  { from: 0, box: [594, 300, 458, 74] },
  { from: 1, box: [594, 374, 458, 206] },
  { from: 2, box: [594, 580, 458, 381] }
];

// One post, made in four steps. On the left it grows, and on the right is the screen that does it.
const Create = () => {
  const box = useRef(null);
  const [at, setAt] = useState(0);
  const stop = useShow(box, LAST, 1700, setAt);
  const step = steps[at];
  const go = i => {
    stop();
    setAt(i);
  };
  return (
    <Part id={create.id} data={create}>
      <Aside>{create.why}</Aside>
      <div ref={box} className="syl-create">
        <Tabs id="create" label={create.label} items={steps} at={at} onPick={go} className="syl-create-steps">
          {(s, on, i) => (
            <>
              <i data-done={flag(i <= at)} aria-hidden="true" />
              {s.name}
            </>
          )}
        </Tabs>
        <Panel id="create" at={at}>
          <div className="syl-post" role="img" aria-label={at === LAST ? create.alt : create.label} data-done={flag(at === LAST)}>
            {SLICES.map(s => (
              <span key={s.from} style={{ '--ratio': `${s.box[2]} / ${s.box[3]}` }}>
                <View name="post-preview" box={s.box} data-on={flag(at >= s.from)} />
              </span>
            ))}
          </div>
          <div className="syl-create-screen">
            <Look key={step.id} name={step.id} box={step.box} alt={`${step.name}: ${step.text}`} />
            <p>{step.text}</p>
          </div>
        </Panel>
        {/* The bar at the bottom of the product's own four screens. */}
        <div className="syl-create-bar">
          <button type="button" onClick={() => go(at - 1)} disabled={at === 0}>
            {create.back}
          </button>
          <p>
            <span aria-hidden="true">
              {steps.map((s, i) => (
                <i key={s.id} data-on={flag(i <= at)} />
              ))}
            </span>
            {create.count(at + 1, steps.length)}
          </p>
          <button type="button" data-main="" onClick={() => go(at === LAST ? 0 : at + 1)}>
            {step.next}
          </button>
        </div>
      </div>
    </Part>
  );
};

export default Create;
