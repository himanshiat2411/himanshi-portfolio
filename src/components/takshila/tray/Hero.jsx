import { useEffect, useRef, useState } from 'react';

import { HERO } from '../../../content/takshila';
import { FLOWS, PHONES, SCREENS } from '../../../content/takshilaPhones';
import { JumpLink } from '../../case/jump';
import Rich from '../../Rich';
import { flag, Phone, phoneSrc, still, Ticks, useSeen, View } from './base';

// Who stands in the ring, going round it. Next to each other they differ as much as they can.
const RING = [
  'studio/12',
  'book/01',
  'product/02',
  'studio/17',
  'bag/05',
  'account/02',
  'pages/home',
  'studio/16',
  'browse/01',
  'product/03',
  'size-rings/04',
  'pages/christmas',
  'account/11',
  'studio/09',
  'signin/01',
  'pages/shop'
].map(shot => SCREENS.find(s => s.shot === shot));
const STEP = 360 / RING.length;
const START = 0;

// The phones stand in a ring that turns with a drag. It turns in once, when the opening film is out of the way.
const Ring = () => {
  const stage = useRef(null);
  const ring = useRef(null);
  const turn = useRef({ at: START, speed: 0, frame: 0, held: false });
  const [front, setFront] = useState(0);
  const { label, hint, link } = PHONES.ring;

  const place = () => {
    const { at } = turn.current;
    ring.current.style.setProperty('--turn', `${at}deg`);
    const n = Math.round(-at / STEP) % RING.length;
    setFront((n + RING.length) % RING.length);
  };

  // Runs on after a drag, slower and slower, and comes to rest with a phone in front.
  const run = () => {
    const t = turn.current;
    cancelAnimationFrame(t.frame);
    const step = () => {
      if (t.held) return;
      t.speed *= 0.94;
      const rest = Math.round(t.at / STEP) * STEP - t.at;
      if (Math.abs(t.speed) < 0.35) {
        t.speed = 0;
        t.at += rest * 0.12;
      } else t.at += t.speed;
      place();
      if (t.speed || Math.abs(rest) > 0.05) t.frame = requestAnimationFrame(step);
    };
    t.frame = requestAnimationFrame(step);
  };

  const go = by => {
    const t = turn.current;
    cancelAnimationFrame(t.frame);
    const from = t.at;
    const to = Math.round(from / STEP) * STEP - by * STEP;
    if (still()) {
      t.at = to;
      place();
      return;
    }
    const start = performance.now();
    const step = now => {
      const k = Math.min(1, (now - start) / 450);
      t.at = from + (to - from) * (1 - (1 - k) ** 3);
      place();
      if (k < 1) t.frame = requestAnimationFrame(step);
    };
    t.frame = requestAnimationFrame(step);
  };

  useEffect(() => {
    const t = turn.current;
    if (still()) return undefined;
    t.at = START + 96;
    place();
    let waiting;
    const enter = () => {
      if (document.querySelector(':is(.fwfilm, .video-intro):not(.is-leaving)')) return;
      clearInterval(waiting);
      const start = performance.now();
      const step = now => {
        const k = Math.min(1, (now - start) / 1800);
        t.at = START + 96 * (1 - k) ** 4;
        place();
        if (k < 1) t.frame = requestAnimationFrame(step);
      };
      t.frame = requestAnimationFrame(step);
    };
    waiting = setInterval(enter, 200);
    return () => {
      clearInterval(waiting);
      cancelAnimationFrame(t.frame);
    };
  }, []);

  const drag = {
    onPointerDown: e => {
      if (e.button) return;
      const t = turn.current;
      cancelAnimationFrame(t.frame);
      Object.assign(t, { held: true, x: e.clientX, from: e.clientX, speed: 0 });
    },
    onPointerMove: e => {
      const t = turn.current;
      if (!t.held) return;
      // Taken over only once it is clearly a drag, so a press on a phone is still a press.
      if (Math.abs(e.clientX - t.from) > 6 && !e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.setPointerCapture(e.pointerId);
      const by = (e.clientX - t.x) * 0.075;
      t.x = e.clientX;
      t.at += by;
      t.speed = by * 0.7 + t.speed * 0.3;
      place();
    },
    onPointerUp: () => {
      turn.current.held = false;
      if (still()) go(0);
      else run();
    },
    onPointerCancel: () => {
      turn.current.held = false;
      run();
    }
  };

  const at = RING[front];
  return (
    <div className="tak-ring">
      <div
        ref={stage}
        className="tak-ring-stage"
        role="group"
        tabIndex={0}
        aria-label={label}
        onKeyDown={e => {
          const by = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
          if (!by) return;
          e.preventDefault();
          go(by);
        }}
        {...drag}
      >
        <div ref={ring} className="tak-ring-turn">
          {RING.map((s, i) => (
            <div key={s.shot} className="tak-ring-place" style={{ '--i': i }} data-front={flag(i === front)}>
              <Phone shot={s.shot} eager />
              <span className="tak-ring-back">
                <img src={phoneSrc(s.shot)} alt="" draggable="false" />
              </span>
            </div>
          ))}
        </div>
      </div>
      <p className="tak-ring-name">
        <span aria-live="polite">
          <b>{FLOWS[at.flow].name}</b> {at.name}
        </span>
        <span aria-hidden="true">{hint}</span>
        <JumpLink to="phones">{link}</JumpLink>
      </p>
    </div>
  );
};

// How many ticks stand under each number, and how many of them are lit.
const COUNTS = [
  [12, 6],
  [15, 5],
  [11, 11],
  [2, 2]
];

// The round picture above each part of the story.
const STORY = [
  { name: 'photo/stones', box: [430, 170, 300, 300] },
  { name: 'research/affinity-trust', box: [80, 84, 600, 600] },
  { name: 'photo/earrings-1', box: [180, 200, 380, 380] },
  { name: 'live/product', box: [200, 150, 520, 520] }
];

const Hero = () => {
  const [numbers, counted] = useSeen();
  const [story, told] = useSeen();
  return (
    <header className="tr-hero">
      <div className="tr-hero-top">
        <h1>
          <span className="tak-logo">{HERO.title}</span>
          <span className="cs-unseen">: </span>
          {HERO.headline}
        </h1>
        <dl>
          {HERO.meta.map(m => (
            <div key={m.label}>
              <dt>{m.label}</dt>
              <dd>{m.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <Ring />

      <div className="tr-hero-words">
        {HERO.summary.map(t => (
          <p key={t}>
            <Rich text={t} />
          </p>
        ))}
        {HERO.actions.map(a => (
          <JumpLink key={a.to} to={a.to.slice(1)} className="tr-button">
            {a.label}
          </JumpLink>
        ))}
      </div>

      <ul ref={numbers} className="tr-numbers" data-seen={flag(counted)}>
        {HERO.numbers.map((n, i) => {
          const [figure, unit] = n.value.split(' ');
          return (
            <li key={n.name}>
              <strong>
                {figure} <small>{unit}</small>
              </strong>
              <Ticks n={COUNTS[i][0]} lit={COUNTS[i][1]} />
              <span>{n.name}</span>
            </li>
          );
        })}
      </ul>

      <ol ref={story} className="tak-story" data-seen={flag(told)}>
        {HERO.story.map((s, i) => (
          <li key={s.label}>
            <View {...STORY[i]} />
            <p>
              <b>{s.label}</b> {s.text}
            </p>
          </li>
        ))}
      </ol>
    </header>
  );
};

export default Hero;
