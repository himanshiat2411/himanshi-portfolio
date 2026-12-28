import { useRef, useState } from 'react';

import { BRANDS, PROBLEM } from '../../../content/sylus';
import { Aside, Client, flag, Part, useShow } from './base';

const { jobs } = PROBLEM;

// What each job looks like. What goes wrong with it is in the styles, under [data-on].
const DRAWN = {
  // The form has more fields than fit, so they are here twice.
  form: () =>
    [0, 1].map(n =>
      jobs.form.fields.map(f => (
        <span key={f + n}>
          {f}
          <i />
        </span>
      ))
    ),
  calendar: () =>
    Array.from({ length: 30 }, (_, i) => (
      <span key={i} style={{ '--i': i }}>
        {i + 1}
        <b>?</b>
      </span>
    )),
  page: () =>
    jobs.page.fields.map(f => (
      <span key={f}>
        {f}
        <i />
      </span>
    )),
  links: () =>
    [82, 64, 92, 56, 74].map((w, i) => (
      <span key={w} style={{ '--i': i, '--w': `${w}%` }}>
        <i />
        <svg viewBox="0 0 16 16" width="16" height="16">
          <path d="M4.5 11.5 12 4M5.5 4H12v6.5" />
        </svg>
      </span>
    )),
  agency: () => (
    <>
      {BRANDS.map((b, i) => (
        <span key={b.id} style={{ '--x': i % 3, '--y': Math.floor(i / 3) }}>
          <Client id={b.id} />
        </span>
      ))}
      <b>{jobs.agency.one}</b>
    </>
  )
};
const IDS = ['form', 'calendar', 'agency', 'page', 'links'];

// Five jobs, drawn plainly. Each one goes wrong once by itself, and again under the pointer or a finger.
const Problem = () => {
  const box = useRef(null);
  const [on, setOn] = useState(null);
  const stop = useShow(box, IDS.length + 1, 1300, n => setOn(IDS[n - 1] ?? null));
  const show = id => {
    stop();
    setOn(id);
  };
  return (
    <Part data={PROBLEM.part}>
      <Aside>{PROBLEM.hint}</Aside>
      <div ref={box} className="syl-jobs">
        {IDS.map(id => {
          const Drawn = DRAWN[id];
          return (
            <button
              key={id}
              type="button"
              data-job={id}
              data-on={flag(on === id)}
              aria-pressed={on === id}
              onPointerEnter={e => e.pointerType === 'mouse' && show(id)}
              onPointerLeave={e => e.pointerType === 'mouse' && show(null)}
              onClick={e => e.nativeEvent.pointerType !== 'mouse' && show(on === id ? null : id)}
            >
              <span aria-hidden="true">
                <span>
                  <Drawn />
                </span>
              </span>
              {jobs[id].text}
            </button>
          );
        })}
      </div>
    </Part>
  );
};

export default Problem;
