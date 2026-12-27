import { useEffect, useRef, useState } from 'react';

import sheet from '../../../assets/takshila/phone/sheet.webp';
import { FLOWS, PHONES, SCREENS } from '../../../content/takshilaPhones';
import { flag, Panel, Part, Phone, phoneSrc, still, Tabs, within } from './base';
import './phones.css';

// All the screens, small, are in one picture: 20 in a row, in the order of SCREENS. When screens are added or
// change places, sheet.webp has to be made again.
const ACROSS = 20;
const DOWN = Math.ceil(SCREENS.length / ACROSS);
const LAST = SCREENS.length - 1;
const cell = i => `${((i % ACROSS) / (ACROSS - 1)) * 100}% ${(Math.floor(i / ACROSS) / (DOWN - 1)) * 100}%`;
const START = SCREENS.findIndex(s => s.shot === 'studio/17');

// All of them on one wall, and the picked one in a phone. A mouse picks by resting on one, and a press keeps
// it, so the pointer can go over to the phone. On phones the wall is a strip that is pulled along.
const Wall = ({ data }) => {
  const [at, setAt] = useState(START);
  // The flow whose name is pointed at.
  const [lit, setLit] = useState(null);
  const [long, setLong] = useState(true);
  const wall = useRef(null);
  const wait = useRef(0);
  const kept = useRef(false);
  // Where the strip is on its way to, while it moves by itself.
  const going = useRef(null);
  const { shot, name, flow, of, at: n } = SCREENS[at];

  const pick = to => {
    going.current = to;
    setAt(to);
  };
  const strip = () => wall.current.scrollWidth > wall.current.clientWidth + 1;
  const centre = i => {
    const list = wall.current;
    const { offsetLeft, offsetWidth } = list.children[i];
    return offsetLeft + offsetWidth / 2 - list.clientWidth / 2;
  };

  useEffect(() => {
    if (going.current === null || !strip()) return;
    wall.current.scrollTo({ left: centre(at), behavior: still() ? 'auto' : 'smooth' });
  }, [at]);
  useEffect(() => {
    if (strip()) wall.current.scrollLeft = centre(START);
    return () => clearTimeout(wait.current);
  }, []);
  // The next one along is usually wanted next.
  useEffect(() => {
    [at + 1, at - 1].forEach(i => {
      if (SCREENS[i] && going.current !== null) new Image().src = phoneSrc(SCREENS[i].shot);
    });
  }, [at]);

  const onScroll = () => {
    if (!strip()) return;
    const step = centre(1) - centre(0);
    const i = within(Math.round((wall.current.scrollLeft - centre(0)) / step), LAST);
    if (going.current === null) setAt(i);
    else if (i === going.current) going.current = null;
  };
  const onKeyDown = e => {
    const across = strip() ? 1 : getComputedStyle(wall.current).gridTemplateColumns.split(' ').length;
    const to = { ArrowRight: at + 1, ArrowLeft: at - 1, ArrowDown: at + across, ArrowUp: at - across, Home: 0, End: LAST }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    if (to >= 0 && to <= LAST) pick(to);
  };
  const own = e => {
    const i = e.target.closest('[data-i]')?.dataset.i;
    return i === undefined ? undefined : Number(i);
  };

  // A sideways swipe over the phone goes to the next one.
  const swipe = useRef(null);
  const behind = { backgroundImage: `url(${sheet})`, backgroundSize: `${ACROSS * 100}% ${DOWN * 100}%`, backgroundPosition: cell(at) };

  return (
    <div className="tak-every" style={{ '--sheet': `url(${sheet})`, '--size': `${ACROSS * 100}% ${DOWN * 100}%` }}>
      <Panel
        id="flows"
        at={flow}
        onLoadCapture={e => setLong(e.target.naturalHeight > e.target.naturalWidth * 2.25)}
        onPointerDown={e => {
          swipe.current = e.pointerType === 'touch' ? e.clientX : null;
        }}
        onPointerUp={e => {
          if (swipe.current === null) return;
          const by = e.clientX - swipe.current;
          swipe.current = null;
          if (Math.abs(by) > 36) pick(within(at - Math.sign(by), LAST));
        }}
      >
        <Phone key={shot} shot={shot} alt={`${FLOWS[flow].name}: ${name}`} behind={behind} scrolls eager />
      </Panel>
      <p className="tak-every-name" aria-live="polite">
        <b>{name}</b>
        <span>
          {FLOWS[flow].name}, {n + 1} of {of}
        </span>
        {long && <span>{data.long}</span>}
      </p>
      <ul
        ref={wall}
        role="listbox"
        tabIndex={0}
        aria-label={data.label}
        aria-activedescendant={`screen-${at}`}
        onKeyDown={onKeyDown}
        onScroll={onScroll}
        onPointerDown={() => {
          going.current = null;
        }}
        onClick={e => {
          const i = own(e);
          if (i === undefined) return;
          clearTimeout(wait.current);
          kept.current = true;
          pick(i);
        }}
        onPointerOver={e => {
          const i = own(e);
          clearTimeout(wait.current);
          if (e.pointerType !== 'mouse' || kept.current || i === undefined || strip()) return;
          wait.current = setTimeout(() => pick(i), 50);
        }}
        onPointerLeave={() => {
          clearTimeout(wait.current);
          kept.current = false;
        }}
      >
        {SCREENS.map((s, i) => (
          <li
            key={s.shot}
            id={`screen-${i}`}
            role="option"
            aria-selected={i === at}
            aria-label={`${FLOWS[s.flow].name}: ${s.name}`}
            data-i={i}
            data-off={flag(lit !== null && lit !== s.flow)}
            style={{ backgroundPosition: cell(i), '--late': (i % ACROSS) + Math.floor(i / ACROSS) * 3 }}
          />
        ))}
      </ul>
      <div onPointerLeave={() => setLit(null)} onPointerOver={e => e.pointerType === 'mouse' && setLit(FLOWS.findIndex((f, i) => e.target.closest(`#flows-${i}`)))}>
        <Tabs id="flows" label={data.flows} items={FLOWS} at={flow} onPick={f => pick(SCREENS.findIndex(s => s.flow === f))}>
          {f => f.name}
        </Tabs>
      </div>
    </div>
  );
};

const Phones = () => (
  <Part id="phones-1" data={PHONES.reel}>
    <Wall data={PHONES.reel} />
  </Part>
);

export default Phones;
