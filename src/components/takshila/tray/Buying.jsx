import { useEffect, useLayoutEffect, useRef, useState } from 'react';

import { BUYING } from '../../../content/takshila';
import Sign from '../../case/Sign';
import { flag, fly, Leads, Look, Mark, Panel, Part, Phone, still, Switch, Tabs, useShow, View, within } from './base';
import './buying.css';

// Where to hold the loupe for each fact, in hundredths of the two old pages.
const FACTS = [
  [64.5, 9.4],
  [21.6, 22.4],
  [52.4, 45.4],
  [62, 95.6]
];

const OldPages = () => (
  <>
    <View name="product-page-old" box={[0, 180, 1440, 1560]} />
    <View name="before-community" />
  </>
);

// The two old pages under a jeweller's loupe. A fact takes it to the place, and the pointer can take it
// anywhere.
const Loupe = ({ facts }) => {
  const [at, setAt] = useState(1);
  const [held, setHeld] = useState(null);
  const [x, y] = held || FACTS[at];
  const follow = e => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    setHeld([within(((e.clientX - left) / width) * 100, 100), within(((e.clientY - top) / height) * 100, 100)]);
  };
  return (
    <div className="tak-inspect">
      <Panel
        id="inspect"
        at={at}
        className="tak-loupe"
        data-held={flag(held)}
        style={{ '--loupe-x': x, '--loupe-y': y }}
        onPointerMove={e => (e.pointerType === 'mouse' || e.buttons > 0) && follow(e)}
        onPointerLeave={() => setHeld(null)}
        onPointerCancel={() => setHeld(null)}
      >
        <OldPages />
        <div aria-hidden="true">
          <div>
            <OldPages />
          </div>
        </div>
      </Panel>
      <Tabs
        id="inspect"
        label={BUYING.research.name}
        items={facts}
        at={at}
        onPick={i => {
          setHeld(null);
          setAt(i);
        }}
        upright
        hovers
      >
        {(f, on) => (
          <>
            <b>{f.figure}</b>
            <span>
              {f.found} {on && <small>{f.source}</small>}
            </span>
          </>
        )}
      </Tabs>
    </div>
  );
};

// Community and Shop. Buying moves from the first to the second.
const Places = ({ data }) => {
  const { split, alt } = data;
  const { label, words, places, moves } = split;
  const ref = useRef(null);
  const buy = useRef(null);
  const from = useRef(null);
  const [now, setNow] = useState(still);
  const turn = to => {
    from.current = buy.current.getBoundingClientRect();
    setNow(to);
  };
  const stop = useShow(ref, 1, 700, () => turn(true));
  useLayoutEffect(() => {
    fly(buy.current, from.current);
  }, [now]);
  const [community, shop] = places;
  const chips = (place, has) => (
    <ul>
      {place.items.map(i => (
        <li key={i}>{i}</li>
      ))}
      {has && (
        <li ref={buy} data-moves="">
          {moves}
        </li>
      )}
    </ul>
  );
  return (
    <div className="tak-places" ref={ref} data-now={flag(now)}>
      <div>
        <h4>{community.name}</h4>
        {chips(community, !now)}
        <View name="before-community" box={[220, 0, 1000, 666]} />
      </div>
      <div>
        <h4>{shop.name}</h4>
        {chips(shop, now)}
        <div aria-hidden={!now || undefined}>
          <Look name="shop-page" box={[0, 0, 1440, 880]} alt={alt} />
          <Phone shot="pages/shop" alt="The Shop page on a phone" scrolls />
        </div>
      </div>
      <Switch
        label={label}
        words={words}
        on={now}
        onChange={to => {
          stop();
          turn(to);
        }}
      />
    </div>
  );
};

// The new page, and what was cut out of it for each change: where it is on the page, how it was before, and
// the side it goes to.
const LONG = 2760;
const CUTS = [
  { id: 'metal', box: [780, 384, 630, 300], was: [700, 690, 680, 324] },
  { id: 'reviews', box: [780, 108, 630, 276], was: [60, 1820, 1340, 460] },
  { id: 'delivery', box: [780, 1362, 630, 164], was: [700, 1540, 740, 193] },
  { id: 'gallery', box: [40, 912, 780, 730], was: [60, 200, 686, 642], left: true },
  { id: 'sets', box: [40, 2086, 1360, 640], left: true }
];
const ORDER = ['gallery', 'sets', 'reviews', 'metal', 'delivery'];

// A page taken apart. Each change floats beside the place it came from, and hovering or pressing one shows
// how that part was before, and why.
const Apart = ({ items }) => {
  const ref = useRef(null);
  const [on, setOn] = useState(null);
  // It comes apart once, the first time it is in view.
  useEffect(() => {
    const el = ref.current;
    if (still()) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        CUTS.forEach(({ id }, i) => {
          const hole = el.querySelector(`[data-from="${id}"]`);
          if (hole.offsetParent) fly(el.querySelector(`[data-to="${id}"]`), hole.getBoundingClientRect(), i * 60, true);
        });
      },
      { rootMargin: '0px 0px -40% 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  const parts = ORDER.map(id => {
    const i = CUTS.findIndex(c => c.id === id);
    return { ...items[i], ...CUTS[i], old: items[i].was };
  });
  return (
    <div className="tak-apart" ref={ref} data-on={flag(on)}>
      <div aria-hidden="true">
        <View name="product-page-new" box={[0, 0, 1440, LONG]}>
          {CUTS.map(({ id, box: [x, y, w, h] }) => (
            <i
              key={id}
              data-from={id}
              data-on={flag(id === on)}
              style={{ left: `${x / 14.4}%`, top: `${(y / LONG) * 100}%`, width: `${w / 14.4}%`, height: `${(h / LONG) * 100}%` }}
            />
          ))}
        </View>
      </div>
      <Leads box={ref} on={on} />
      {[parts.filter(p => p.left), parts.filter(p => !p.left)].map((side, s) => (
        <ul key={s ? 'right' : 'left'}>
          {side.map(p => (
            <li key={p.id} data-on={flag(p.id === on)}>
              <button
                type="button"
                aria-expanded={p.id === on}
                onClick={e => setOn(p.id === on && e.nativeEvent.pointerType !== 'mouse' ? null : p.id)}
                onPointerEnter={e => e.pointerType === 'mouse' && setOn(p.id)}
                onPointerLeave={e => e.pointerType === 'mouse' && setOn(null)}
              >
                <span data-to={p.id}>
                  <View name="product-page-new" box={p.box} alt={p.alt} />
                </span>
                <b>{p.title}</b>
                <span>{p.text}</span>
              </button>
              {p.id === on && (
                <div data-high={flag(p.box[1] < 600)} data-low={flag(p.box[1] > 1800)}>
                  {p.old && (
                    <>
                      <span>{BUYING.shop.split.words[0]}</span>
                      <View name="product-page-old" box={CUTS.find(c => c.id === p.id).was} alt={p.old.alt} />
                    </>
                  )}
                  <p>{p.why}</p>
                  <p>{p.cost}</p>
                </div>
              )}
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
};

// The part of each version that shows, and the ring around what it was about.
const PAGES = [
  { box: [502, 100, 938, 469], spot: [935, 160, 445, 235] },
  { box: [0, 500, 1440, 720], spot: [719, 684, 685, 520] },
  { box: [0, 120, 1440, 720], spot: [736, 556, 680, 270] },
  { box: [0, 0, 1440, 720], spot: [55, 113, 744, 595] }
];

// The page through its four versions. Moving across the picture goes through them.
const Scrub = ({ data }) => {
  const { name, items, last } = data;
  const [at, setAt] = useState(items.length - 1);
  return (
    <div className="tak-scrub">
      <Panel
        id="scrub"
        at={at}
        onPointerMove={e => {
          if (e.pointerType !== 'mouse') return;
          const { left, width } = e.currentTarget.getBoundingClientRect();
          setAt(within(Math.floor(((e.clientX - left) / width) * items.length), items.length - 1));
        }}
      >
        {items.map((v, i) => (
          <Look key={v.id} name={v.id} box={PAGES[i].box} alt={`Product page version ${i + 1}, ${v.name}`} hidden={i !== at}>
            <Mark {...PAGES[i]} />
          </Look>
        ))}
      </Panel>
      <Tabs id="scrub" label={name} items={items} at={at} onPick={setAt}>
        {(v, on, i) => (
          <>
            <b>
              <i>{i + 1}</i>
              {v.name}
            </b>
            <span>{v.text}</span>
            {i === items.length - 1 && (
              <em>
                <Sign name="tick" />
                {last}
              </em>
            )}
          </>
        )}
      </Tabs>
    </div>
  );
};

// Both checkouts, a bead for every click. One press is one click in both, and the new one is done long
// before the old one. The pale ones are clicks only some people needed.
const Race = ({ rows, words }) => {
  const most = Math.max(...rows.map(r => r.clicks));
  const fewest = Math.min(...rows.map(r => r.clicks));
  const ref = useRef(null);
  const [n, setN] = useState(() => (still() ? most : 0));
  const [pressed, setPressed] = useState(false);
  const stop = useShow(ref, most, 160, setN);
  const press = () => {
    stop();
    setPressed(true);
    setN(!pressed || n >= most ? 1 : n + 1);
  };
  return (
    <div className="tak-race" ref={ref}>
      <ul>
        {rows.map(r => (
          <li key={r.label} data-after={flag(r.after)}>
            <span aria-hidden="true">
              {Array.from({ length: r.clicks }, (_, i) => (
                <i key={i} data-in={flag(i < n)} data-maybe={flag(i >= r.sure)} />
              ))}
            </span>
            <p>
              <b>{r.value}</b>
              {r.label}
            </p>
          </li>
        ))}
      </ul>
      <button type="button" className="tak-button" onClick={press}>
        {!pressed || n >= most ? words.start : n < fewest ? words.next : words.late}
      </button>
    </div>
  );
};

const PAYING = [
  { shot: 'bag/04', alt: 'The bag on a phone, with three pieces, one total and one checkout button' },
  { shot: 'checkout/01', alt: 'Guest checkout on one page, which scrolls inside the phone', scrolls: true },
  { shot: 'checkout/06', alt: 'The order is confirmed, with the day it arrives' }
];

// The old form, and the screens it changed into.
const Changed = ({ decision, screens, note }) => {
  const [old, bag] = screens;
  return (
    <div className="tak-changed">
      <div>
        <Look name={old.pic} box={[0, 0, 605, 862]} alt={old.alt} />
        <h4>{decision.before}</h4>
        <p>{old.text}</p>
        <p>{decision.why}</p>
      </div>
      <i aria-hidden="true" />
      <div>
        <div>
          {PAYING.map(p => (
            <Phone key={p.shot} {...p} />
          ))}
        </div>
        <h4>{decision.now}</h4>
        <p>{bag.text}</p>
        <p>{decision.cost}</p>
        <p>{note}</p>
      </div>
    </div>
  );
};

const Buying = () => {
  const { research, shop, product, versions, checkout } = BUYING;
  return (
    <>
      <Part id="buying-1" data={research}>
        <Loupe facts={research.facts} />
      </Part>
      <Part id="buying-2" data={shop}>
        <Places data={shop} />
      </Part>
      <Part id="product-page" data={product}>
        <Apart items={product.items} />
      </Part>
      <Part id="buying-4" data={versions}>
        <Scrub data={versions} />
      </Part>
      <Part id="buying-5" data={checkout}>
        <Race rows={checkout.rows} words={checkout.race} />
        <Changed {...checkout} />
      </Part>
    </>
  );
};

export default Buying;
