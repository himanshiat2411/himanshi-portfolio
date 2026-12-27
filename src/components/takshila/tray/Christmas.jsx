import { useRef, useState } from 'react';

import { CHRISTMAS } from '../../../content/takshila';
import { jumpTo } from '../../case/jump';
import Sign from '../../case/Sign';
import { flag, Look, Mark, Panel, Part, Phone, phoneSrc, pic, Tabs, Ticks, useShow, View, within, Zoom } from './base';
import './christmas.css';

const DRAWN = {
  // A year of ticks, up to December.
  december: ({ figure }) => (
    <span className="tak-year">
      <b>{figure}</b>
      {[...'JFMAMJJASOND'].map((m, i) => (
        <i key={i} data-month={m} aria-hidden="true" />
      ))}
    </span>
  ),
  carousels: ({ figure }) => (
    <>
      <b>{figure}</b>
      <Ticks n={100} lit={46} />
    </>
  ),
  countdowns: () => (
    <span className="tak-clock" aria-hidden="true">
      <i>02</i>
      <i>14</i>
      <i>37</i>
    </span>
  ),
  links: () => (
    <span className="tak-links" aria-hidden="true">
      <i>For her</i>
      <i>For him</i>
      <i>For yourself</i>
      <i>For the couple</i>
      <s>Shop all</s>
    </span>
  ),
  // The two stones that lead, from above.
  stones: ({ figure }) => (
    <>
      <b>{figure}</b>
      {[1, 1.42].map(tall => (
        <svg key={tall} viewBox={`-26 ${-26 * tall} 52 ${52 * tall}`} aria-hidden="true">
          <g transform={`scale(1 ${tall})`}>
            <circle r="24" />
            <path d="M11.5 -4.8 4.8 -11.5h-9.6l-6.7 6.7v9.6l6.7 6.7h9.6l6.7-6.7zM4.8-11.5 9.2-22.2M-4.8-11.5-9.2-22.2M-11.5-4.8-22.2-9.2M-11.5 4.8-22.2 9.2M-4.8 11.5-9.2 22.2M4.8 11.5 9.2 22.2M11.5 4.8 22.2 9.2M11.5-4.8 22.2-9.2" />
          </g>
        </svg>
      ))}
      <Ticks n={100} lit={61} />
    </>
  )
};

// Five facts, each one drawn, with the decision it led to.
const Facts = ({ facts, choices, onLed }) => (
  <ul className="tak-facts">
    {facts.map(f => {
      const Drawn = DRAWN[f.id];
      return (
        <li key={f.id} data-fact={f.id}>
          <div>
            <Drawn figure={f.figure} />
          </div>
          <p>
            {/^\d|^December/.test(f.figure) || <b>{f.figure}</b>} {f.found}
          </p>
          <p>
            <span>{f.source}</span>
            <button type="button" onClick={() => onLed(f.led)}>
              <Sign name="right" />
              {choices[f.led].title}
            </button>
          </p>
        </li>
      );
    })}
  </ul>
);

// The whole phone page, in its picture's own pixels: how long it is, how much a phone shows of it, and where
// each decision is.
const PAGE = { long: 10585, seen: 1332, stops: [0, 2270, 5300, 6840] };

// Where to look on the wide page for each one: [x, y, width].
const WIDE = [
  [285, 380, 870],
  [720, 96, 720],
  [240, 520, 660],
  [0, 90, 1300]
];

// The page as a ribbon. A frame on it shows which part is in the phone, and can be dragged.
const Choices = ({ data, top, onMove }) => {
  const [held, setHeld] = useState(false);
  const { name, items } = data;
  const at = PAGE.stops.filter(s => s <= top + 420).length - 1;
  const item = items[at];
  const follow = e => {
    const ribbon = e.currentTarget.getBoundingClientRect();
    onMove(within(((e.clientY - ribbon.top) / ribbon.height) * PAGE.long - PAGE.seen / 2, PAGE.long - PAGE.seen));
  };
  return (
    <div className="tak-choices" data-held={flag(held)} style={{ '--top': top / PAGE.long, '--seen': PAGE.seen / PAGE.long }}>
      <div
        className="tak-ribbon"
        aria-hidden="true"
        onPointerDown={e => {
          e.currentTarget.setPointerCapture(e.pointerId);
          setHeld(true);
          follow(e);
        }}
        onPointerMove={e => held && follow(e)}
        onPointerUp={() => setHeld(false)}
        onPointerCancel={() => setHeld(false)}
      >
        <img src={phoneSrc('pages/christmas')} alt="" loading="lazy" draggable="false" />
        <i />
      </div>
      <Tabs id="choices" label={name} items={items} at={at} onPick={i => onMove(PAGE.stops[i])} upright>
        {i => (
          <>
            <b>{i.title}</b>
            <span>{i.text}</span>
          </>
        )}
      </Tabs>
      <Phone shot="pages/christmas" top={top} alt={`${item.title}, on the Christmas page on a phone`} />
      <Panel id="choices" at={at}>
        <Zoom key={item.pic} name={item.pic} alt={item.alt} view={WIDE[at]} ratio="3 / 2" spot={item.spot} />
        <p>
          {item.why} {item.cost && <span>{item.cost}</span>}
        </p>
      </Panel>
    </div>
  );
};

// The part of each home page that shows, and the ring around what it led with.
const HOMES = [
  { box: [0, 1006, 1440, 620], spot: [60, 1022, 1310, 474] },
  { box: [0, 40, 1440, 620], spot: [10, 250, 1080, 360] },
  { box: [0, 1130, 1440, 620], spot: [238, 1410, 960, 280] },
  { box: [0, 340, 1440, 620], spot: [290, 640, 860, 290] }
];
// The same, closer up, for a phone.
const NEAR = [
  { box: [40, 1006, 720, 480], spot: [60, 1020, 656, 452] },
  { box: [0, 80, 1110, 740], spot: [14, 250, 1080, 360] },
  { box: [220, 1130, 1000, 667], spot: [238, 1410, 960, 280] },
  { box: [250, 330, 940, 627], spot: [290, 640, 860, 290] }
];

// Each version slides over the one before, as the reader scrolls. Their names stay in view.
const Pile = ({ items, last }) => (
  <ol className="tak-pile">
    {items.map((v, i) => (
      <li key={v.id} style={{ '--i': i }}>
        <p>
          <i>{i + 1}</i>
          <b>{v.name}</b>
          <span>{v.text}</span>
          {i === items.length - 1 && (
            <em>
              <Sign name="tick" />
              {last}
            </em>
          )}
        </p>
        {[HOMES[i], NEAR[i]].map(part => (
          <Look key={part.box.join()} name={v.id} box={part.box} alt={`Home page version ${i + 1}, ${v.name}`}>
            <Mark {...part} />
          </Look>
        ))}
      </li>
    ))}
  </ol>
);

const SLOT = [
  [0, 90, 1440, 800],
  [0, 40, 1440, 800],
  [0, 90, 1440, 800]
];

// The page stands still, and the seasons go through its slot.
const Seasons = ({ data }) => {
  const [at, setAt] = useState(1);
  const { name, items } = data;
  return (
    <div className="tak-seasons">
      <Tabs id="seasons" label={name} items={items} at={at} onPick={setAt}>
        {s => s.name}
      </Tabs>
      <Panel id="seasons" at={at} style={{ '--at': at }}>
        <View name="live/categories" box={[0, 360, 1440, 290]} />
        <ul>
          {items.map((s, i) => (
            <li key={s.name} data-on={flag(i === at)}>
              <View name={s.pic} box={SLOT[i]} alt={i === at ? s.alt : ''} onClick={() => setAt(i)} />
            </li>
          ))}
        </ul>
        <View name="live/gifts" box={[0, 110, 1440, 290]} />
      </Panel>
      <p>{items[at].text}</p>
    </div>
  );
};

// Seven ways to draw one section. It goes through them once, and stops at the one I picked.
const Tries = ({ data }) => {
  const { items, picked, note, name } = data;
  const ref = useRef(null);
  const [at, setAt] = useState(items.length - 1);
  const stop = useShow(ref, items.length, 380, n => setAt(n - 1));
  const pick = i => {
    stop();
    setAt(i);
  };
  return (
    <div className="tak-tries" ref={ref}>
      <Tabs id="tries" label={name} items={items} at={at} onPick={pick}>
        {(t, on, i) => (
          <>
            <span>
              <img {...pic(`iterations/rings-${i + 1}`)} alt="" loading="lazy" draggable="false" />
            </span>
            <b>{t}</b>
          </>
        )}
      </Tabs>
      <Panel id="tries" at={at}>
        {items[at] === picked && (
          <p>
            <Sign name="tick" />
            {note}
          </p>
        )}
      </Panel>
    </div>
  );
};

const Christmas = () => {
  const { research, stage, versions, seasons, tries } = CHRISTMAS;
  const [top, setTop] = useState(0);
  return (
    <>
      <Part id="christmas-1" data={research}>
        <Facts
          facts={research.facts}
          choices={stage.items}
          onLed={i => {
            setTop(PAGE.stops[i]);
            jumpTo('christmas-2');
          }}
        />
      </Part>
      <Part id="christmas-2" data={stage}>
        <Choices data={stage} top={top} onMove={setTop} />
      </Part>
      <Part id="christmas-3" data={versions}>
        <Pile items={versions.items} last={versions.last} />
      </Part>
      <Part id="christmas-4" data={seasons}>
        <Seasons data={seasons} />
      </Part>
      <Part id="christmas-5" data={tries}>
        <Tries data={tries} />
      </Part>
    </>
  );
};

export default Christmas;
