import { useRef, useState } from 'react';

import { TASK } from '../../../content/finworld';
import { flag, Panel, Tabs, useSeen, useShow, Zoom } from './base';

// What each step shows of its screen, and the ring around what matters there.
const VIEWS = {
  upload: { view: [371, 236, 1000], spot: [735, 660, 170, 54] },
  preview: { view: [400, 790, 860], spot: [418, 996, 262, 172] },
  map: { view: [385, 402, 860], spot: [396, 522, 818, 50] },
  dashboard: { view: [930, 334, 860], spot: [1384, 668, 332, 62] }
};

// One question, and the same window on four screens until it is answered. The steps are the sheet's tabs.
const Task = () => {
  const box = useRef(null);
  const [part, seen] = useSeen();
  const [at, setAt] = useState(0);
  const stop = useShow(box, TASK.steps.length - 1, 2200, setAt);
  const step = TASK.steps[at];
  return (
    <div ref={part} className="tr-part fin-task" data-seen={flag(seen)}>
      <div ref={box} className="tr-figure">
        <p className="fin-bar">
          <i aria-hidden="true">fx</i>
          <span>
            <small>{TASK.question.from}</small> {TASK.question.text}
          </span>
        </p>
        <Panel id="task" at={at}>
          <Zoom key={step.id} name={`screens/${step.id}`} alt={`${step.name}: ${step.text}`} ratio="2" {...VIEWS[step.id]} />
        </Panel>
        <Tabs
          id="task"
          label={TASK.label}
          items={TASK.steps}
          at={at}
          className="fin-tabs"
          onPick={i => {
            stop();
            setAt(i);
          }}
        >
          {s => (
            <>
              <b>{s.name}</b> <span>{s.text}</span>
            </>
          )}
        </Tabs>
      </div>
    </div>
  );
};

export default Task;
