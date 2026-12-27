import { useEffect, useLayoutEffect, useRef, useState } from 'react';

import { Dots } from '../case/figures';
import Sign from '../case/Sign';
import './play.css';

// The figures of the Takshila case study that show how something went. Each plays once, by itself, when the
// reader gets to it. With reduced motion it starts where it would have ended.
const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Plays a figure in `count` steps, `every` ms apart, when its top is well inside the window. step gets the
// number of each, from 1. Gives back stop, for when the reader takes over.
const useShow = (ref, count, every, step) => {
  const timer = useRef(0);
  const taken = useRef(false);
  const latest = useRef(step);
  useEffect(() => {
    latest.current = step;
  });

  useEffect(() => {
    if (still()) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        if (taken.current) return;
        let n = 0;
        timer.current = setInterval(() => {
          n += 1;
          if (n >= count) clearInterval(timer.current);
          latest.current(n);
        }, every);
      },
      { rootMargin: '0px 0px -45% 0px' }
    );
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      clearInterval(timer.current);
    };
  }, [ref, count, every]);

  const stop = () => {
    taken.current = true;
    clearInterval(timer.current);
  };
  return { stop };
};

// Something that changes places: it comes to where it is now from where it was. from: its box there.
const fly = (el, from, delay) => {
  if (still()) return;
  const to = el.getBoundingClientRect();
  el.animate(
    { transform: [`translate(${from.left - to.left}px, ${from.top - to.top}px)`, 'none'] },
    { duration: 700, delay, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'backwards' }
  );
};

/* ---------- Participants ---------- */

// A crowd of 40. These 15 pass the checks.
const CROWD = Array.from({ length: 40 }, (_, i) => (i * 7) % 40 < 15);

// The checks are ticked one after the other, and then the people who fit leave the crowd for their groups.
export const Screener = ({ data }) => {
  const ref = useRef(null);
  const end = data.checks.length + 1;
  const [step, setStep] = useState(() => (still() ? end : 0));
  useShow(ref, end, 340, setStep);

  useLayoutEffect(() => {
    if (step !== end) return;
    const crowd = ref.current.querySelectorAll('[data-fits]');
    ref.current.querySelectorAll('li [data-on]').forEach((dot, i) => fly(dot, crowd[i].getBoundingClientRect(), i * 40));
  }, [step, end]);

  return (
    <div ref={ref} className="cs-figure tl-screener" data-checked={step >= end - 1 ? '' : undefined} data-done={step === end ? '' : undefined}>
      <div>
        <h4>{data.everyone}</h4>
        <span className="cs-dots" aria-hidden="true">
          {CROWD.map((fits, i) => (
            <i key={i} data-fits={fits ? '' : undefined} />
          ))}
        </span>
      </div>
      <div>
        <h4>{data.checksHeading}</h4>
        <ul>
          {data.checks.map((c, i) => (
            <li key={c} data-ticked={i < step ? '' : undefined}>
              <Sign name="tick" />
              {c}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h4>{data.peopleHeading}</h4>
        <ul>
          {data.people.map(g => (
            <li key={g.name}>
              {g.n} {g.name}
              <Dots n={g.n} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

/* ---------- Themes ---------- */

// Where the notes lay before we grouped them, from 0 to 1 across and down the wall. Always the same.
const WALL = (() => {
  let seed = 11;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  return Array.from({ length: 9 }, () =>
    Array.from({ length: 5 }, () => ({ '--tx': random().toFixed(2), '--ty': random().toFixed(2), '--turn': `${(random() * 24 - 12).toFixed(1)}deg` }))
  );
})();

// Notes all over a wall, which gather into a pile for each theme. The switch under them spreads them out again.
// label: what it is when it is on, for screen readers. words: what it says, [loose, grouped]
export const Wall = ({ items, label, words }) => {
  const ref = useRef(null);
  const [grouped, setGrouped] = useState(still);
  const { stop } = useShow(ref, 1, 900, () => setGrouped(true));
  return (
    <div ref={ref} className="tl-wall" data-grouped={grouped ? '' : undefined}>
      <ul>
        {items.map((name, i) => (
          <li key={name} style={{ '--c5': i % 5, '--r5': Math.floor(i / 5), '--c3': i % 3, '--r3': Math.floor(i / 3) }}>
            {WALL[i].map((place, k) => (
              <span key={k} style={place}>
                {k === WALL[i].length - 1 && <b>{name}</b>}
              </span>
            ))}
          </li>
        ))}
      </ul>
      <button
        type="button"
        className="tl-switch"
        role="switch"
        aria-checked={grouped}
        aria-label={label}
        onClick={() => {
          stop();
          setGrouped(!grouped);
        }}
      >
        <span data-on={grouped ? undefined : ''}>{words[0]}</span>
        <i aria-hidden="true" />
        <span data-on={grouped ? '' : undefined}>{words[1]}</span>
      </button>
    </div>
  );
};
