import { useEffect, useRef, useState } from 'react';

import { KIT, REDESIGN } from '../../../content/takshila';
import Sign from '../../case/Sign';
import { flag, Mark, Panel, Part, pic, still, Switch, Tabs, useShow, useTurned, View, within } from './base';
import './redesign.css';

// The part of each screen that shows, now and before. We have no picture of an older material page.
const SCREENS = {
  orders: { now: ['screen-my-activity', [396, 100, 990, 660]], was: ['before-orders', [200, 48, 926, 617]] },
  tracking: { now: ['screen-order-tracking', [62, 0, 1275, 850]], was: ['before-tracking', [200, 48, 926, 617]] },
  edit: { now: ['screen-edit-product', [318, 90, 1064, 709]], was: ['before-edit', [70, 48, 926, 617]] },
  community: { now: ['screen-community', [0, 80, 1440, 960]], was: ['before-community', [258, 48, 926, 617]] },
  profile: { now: ['screen-profile-feed', [0, 112, 1427, 951]], was: ['before-profile', [258, 48, 926, 617]] },
  material: { now: ['screen-material', [20, 250, 1400, 933]] }
};

// Six screens on one wall. They change over in a wave, all together, or one at a time when pressed.
const Wall = ({ items, words, label }) => {
  const ref = useRef(null);
  const calm = useRef(0);
  const [now, setNow] = useState(still);
  const [wave, setWave] = useState(false);
  const [turned, turn, clear] = useTurned();
  const all = to => {
    setWave(true);
    clearTimeout(calm.current);
    calm.current = setTimeout(() => setWave(false), 1200);
    clear();
    setNow(to);
  };
  const stop = useShow(ref, 1, 500, () => all(true));
  useEffect(() => () => clearTimeout(calm.current), []);
  return (
    <div className="tak-screens" ref={ref} data-wave={flag(wave)}>
      <Switch
        label={label}
        words={words}
        on={now}
        onChange={to => {
          stop();
          all(to);
        }}
      />
      <ul>
        {items.map((s, i) => {
          const { now: next, was } = SCREENS[s.id];
          const on = !was || now !== turned.includes(i);
          const front = <View name={next[0]} box={next[1]} />;
          return (
            <li key={s.id} style={{ '--i': i }} data-on={flag(on)} data-only={flag(!was && !now)}>
              {was ? (
                <button type="button" aria-label={`${s.name}, ${words[Number(on)]}`} onClick={() => turn(i)}>
                  <View name={was[0]} box={was[1]} />
                  {front}
                </button>
              ) : (
                <div role="img" aria-label={s.name}>
                  {front}
                </div>
              )}
              <h4>{s.name}</h4>
              <p>{s.text}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

// The feed runs while the page is scrolled, and stops at its button while the page goes on.
const Feed = ({ data }) => {
  const { alt, mark, decision } = data;
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (still()) {
      el.style.setProperty('--run', 1);
      el.toggleAttribute('data-end', true);
      return undefined;
    }
    let frame = 0;
    const draw = () => {
      frame = 0;
      const { top, height } = el.getBoundingClientRect();
      const run = within((window.innerHeight * 0.86 - top) / (height * 0.5 + window.innerHeight * 0.36), 1);
      el.style.setProperty('--run', run);
      el.toggleAttribute('data-end', run === 1);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(draw);
    };
    draw();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  return (
    <div className="tak-feed">
      <div ref={ref} role="img" aria-label={alt}>
        <div>
          <View name="screen-community" box={[0, 90, 1440, 2536]} />
          <View name="screen-checkpoint" box={[0, 368, 1075, 150]}>
            <Mark spot={[494, 421, 87, 47]} box={[0, 368, 1075, 150]} />
            <span>{mark}</span>
          </View>
        </div>
      </div>
      <div>
        <p>{decision.before}</p>
        <i aria-hidden="true" />
        <p>{decision.now}</p>
        <p>{decision.why}</p>
        <p>{decision.cost}</p>
      </div>
    </div>
  );
};

// The parts in the order they lie in the tray, each on the colour its picture has.
const PARTS = {
  'metal-swatches': '#f9f5f0',
  'size-chips': '#f9f5f0',
  'shape-tiles': '#f9f5f0',
  'order-buttons': '#f1f5f9',
  'create-button': '#f9f5f0',
  'status-badge': '#f1f5f9'
};

// Dark letters on the light colours, white on the dark ones.
const light = hex => {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
  return r * 0.3 + g * 0.59 + b * 0.11 > 150;
};

const Kit = ({ data }) => {
  const { colors, components, contrast } = data;
  const [copied, setCopied] = useState(null);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = async hex => {
    try {
      await navigator.clipboard.writeText(hex);
    } catch {
      return;
    }
    setCopied(hex);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(null), 1400);
  };
  return (
    <div className="tak-kit">
      <ul>
        {colors.map(c => (
          <li key={c.hex}>
            <button type="button" aria-label={`Copy ${c.hex}, ${c.name}`} data-light={flag(light(c.hex))} style={{ background: c.hex }} onClick={() => copy(c.hex)}>
              <b>{c.name}</b>
              <span aria-live="polite">{copied === c.hex ? 'Copied' : c.hex}</span>
            </button>
          </li>
        ))}
      </ul>
      <ul>
        {Object.keys(PARTS).map(id => {
          const { label } = components.find(c => c.img === id);
          return (
            <li key={id} data-part={id}>
              <div style={{ background: PARTS[id] }}>
                <img {...pic(`kit/${id}`)} alt="" loading="lazy" draggable="false" />
              </div>
              <p>{label}</p>
            </li>
          );
        })}
      </ul>
      <ul>
        {contrast.map(({ what, pair: [ink, ground], ratio, result }) => (
          <li key={what}>
            <div style={{ color: ink, background: ground }}>
              <span aria-hidden="true">Aa</span>
              <b>{ratio}</b>
            </div>
            <p>
              {what} <span>{result}</span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};

/* ---------- How it really went ---------- */

// Five stages, a fifth of the drawing apart, and a dotted way back over them for each loop.
const STEP = 216;
const LINE = 216;
const at = n => 8 + n * STEP;
const over = ({ from, to }) =>
  from === to
    ? `M${at(from)} ${LINE - 14}C${at(from) + 10} ${LINE - 130} ${at(from) - 130} ${LINE - 130} ${at(from) - 12} ${LINE - 14}`
    : `M${at(from)} ${LINE - 14}C${at(from)} ${LINE - 14 - (from - to) * 92} ${at(to)} ${LINE - 14 - (from - to) * 92} ${at(to) + 4} ${LINE - 14}`;

const Journey = ({ data }) => {
  const { stages, loops, more } = data;
  const [on, setOn] = useState(0);
  const path = useRef(null);
  const bead = useRef(null);
  const first = useRef(true);
  // A bead goes along the loop that was picked.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return undefined;
    }
    if (still()) return undefined;
    const line = path.current;
    const long = line.getTotalLength();
    const start = performance.now();
    let frame = 0;
    const move = t => {
      const p = within((t - start) / 900, 1);
      const { x, y } = line.getPointAtLength(long * (1 - (1 - p) ** 3));
      bead.current.setAttribute('cx', x);
      bead.current.setAttribute('cy', y);
      if (p < 1) frame = requestAnimationFrame(move);
    };
    frame = requestAnimationFrame(move);
    return () => cancelAnimationFrame(frame);
  }, [on]);
  const end = loops[on].to;
  return (
    <div className="tak-journey">
      <svg viewBox={`0 0 1080 ${LINE + 16}`} aria-hidden="true">
        <path d={`M${at(0)} ${LINE}H${at(4)}`} />
        {loops.map((l, i) => (
          <path key={more.items[i].name} ref={i === on ? path : undefined} d={over(l)} data-loop="" data-on={flag(i === on)} />
        ))}
        {stages.map((s, i) => (
          <circle key={s.name} cx={at(i)} cy={LINE} r="7" data-on={flag(i === loops[on].from || i === end)} />
        ))}
        <circle ref={bead} key={on} cx={at(end) + (loops[on].from === end ? -12 : 4)} cy={LINE - 14} r="5" data-bead="" />
      </svg>
      <Tabs id="journey" label={data.name} items={more.items} at={on} onPick={setOn}>
        {l => l.name}
      </Tabs>
      <ol>
        {stages.map((s, i) => (
          <li key={s.name} data-on={flag(i <= loops[on].from && i >= end)}>
            <h4>{s.name}</h4>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
      <Panel id="journey" at={on} key={on}>
        <p>{more.items[on].text}</p>
      </Panel>
    </div>
  );
};

/* ---------- Handoff ---------- */

const STEPS = ['Order confirmed', 'Product approved', 'In production'];

const Order = ({ label, done, fixed }) => (
  <div className="tak-order" {...fixed}>
    <p>
      {label}
      {done && <Sign name="tick" />}
    </p>
    <div aria-hidden="true">
      <img {...pic('order-thumb')} alt="" loading="lazy" />
      <b>Royal Sage Ring</b>
      <ul>
        {STEPS.map(s => (
          <li key={s}>
            <i>
              <Sign name="tick" />
            </i>
            {s}
          </li>
        ))}
      </ul>
    </div>
  </div>
);

// The order as it was designed, and as it was built. Each button puts one gap right.
const Handoff = ({ data }) => {
  const { gaps, labels, note, sync } = data;
  const [turned, turn] = useTurned();
  const off = Object.fromEntries(gaps.map((g, i) => [`data-off-${g.id}`, flag(!turned.includes(i))]));
  return (
    <div className="tak-handoff">
      <Order label={labels.designed} fixed={{}} />
      <Order label={labels.built} fixed={off} done={turned.length === gaps.length} />
      <div>
        <ul>
          {gaps.map((g, i) => (
            <li key={g.id}>
              <button type="button" aria-pressed={turned.includes(i)} onClick={() => turn(i)}>
                <i>
                  <Sign name="tick" />
                </i>
                {g.act}
              </button>
            </li>
          ))}
        </ul>
        <p>{note}</p>
      </div>
      <div>
        <h4>{sync.name}</h4>
        <ul>
          {sync.items.map(i => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const Redesign = () => {
  const { first, screens, words, feed, process, build } = REDESIGN;
  // The words about the loops are in the figure.
  const { more, ...journey } = process;
  return (
    <>
      <Part id="redesign-1" data={first}>
        <Wall items={screens} words={words} label={first.heading} />
      </Part>
      <Part id="redesign-2" data={feed}>
        <Feed data={feed} />
      </Part>
      <Part id="redesign-3" data={KIT}>
        <Kit data={KIT} />
      </Part>
      <Part id="redesign-4" data={journey}>
        <Journey data={{ ...journey, more }} />
      </Part>
      <Part id="redesign-5" data={build}>
        <Handoff data={build} />
      </Part>
    </>
  );
};

export default Redesign;
