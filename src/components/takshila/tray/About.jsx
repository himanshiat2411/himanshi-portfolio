import { useRef, useState } from 'react';

import { PRODUCT } from '../../../content/takshila';
import { flag, Panel, Part, pic, still, Tabs, useShow, View } from './base';
import './about.css';

// The leaf pendant from the drawings. First an idea, then a drawing, then gold.
const Pendant = ({ stage }) => (
  <svg className="tak-pendant" data-stage={stage} viewBox="0 0 56 84" aria-hidden="true">
    <path d="M28 0V18" />
    <circle cx="28" cy="22" r="4" />
    <path d="M28 26C46 36 50 58 28 80C6 58 10 36 28 26Z" />
    <path d="M28 34V72M28 46l8-7M28 54l10-8M28 62l8-7M28 46l-8-7M28 54l-10-8M28 62l-8-7" />
  </svg>
);

// Three people, and the piece that goes from hand to hand. Point at someone, and it is with them.
const Hands = ({ items }) => {
  const ref = useRef(null);
  const last = items.length - 1;
  const [at, setAt] = useState(() => (still() ? last : 0));
  const stop = useShow(ref, last, 1100, setAt);
  const take = i => () => {
    stop();
    setAt(i);
  };
  return (
    <ol ref={ref} className="tak-hands">
      {items.map((p, i) => (
        <li key={p.id} data-on={flag(i === at)} style={{ '--i': i }} onPointerEnter={take(i)} onClick={take(i)}>
          <div>
            <h4>{p.title}</h4>
            <p>{p.text}</p>
          </div>
          <span>
            <Pendant stage={i} />
          </span>
          <img {...pic(`user-${p.id}`)} alt={p.alt} loading="lazy" />
          {i < last && (
            <svg className="tak-elbow" viewBox="0 0 64 72" aria-hidden="true">
              <path d="M2 4h20a10 10 0 0 1 10 10v44a10 10 0 0 0 10 10h18" />
              <path d="M55 63l5 5-5 5" />
            </svg>
          )}
        </li>
      ))}
    </ol>
  );
};

// The part of each screen to show, all in one shape.
const DOORS = {
  studio: { name: 'studio/refine', box: [0, 66, 1402, 834] },
  community: { name: 'screen-community', box: [0, 130, 1440, 856] },
  profile: { name: 'screen-profile-feed', box: [0, 960, 1427, 848] }
};

// The three parts of the product, side by side. The one pointed at opens up.
const Parts = ({ label, items }) => {
  const [at, setAt] = useState(0);
  return (
    <Tabs id="parts" className="tak-doors" label={label} items={items} at={at} onPick={setAt}>
      {(s, on, i) => (
        <span className="tak-door" onPointerEnter={e => e.pointerType === 'mouse' && setAt(i)}>
          <View {...DOORS[s.id]} alt={s.alt} />
          <span>
            <b>{s.name}</b> <span>{s.text}</span>
          </span>
        </span>
      )}
    </Tabs>
  );
};

// How wide each ring is, from the centre out, as a share of the drawing.
const SIZES = [43, 63, 82, 100];

// Everyone around the product as four rings. Picking a ring lights the people on it.
const Rings = ({ rings }) => {
  const [at, setAt] = useState(0);
  return (
    <div className="tak-rings">
      <Tabs id="rings" className="tak-names" label="Who is around Takshila" items={rings} at={at} onPick={setAt} upright>
        {(r, on, i) => (
          <span onPointerEnter={e => e.pointerType === 'mouse' && setAt(i)}>
            <b>{r.name}</b>
            <span>{r.note}</span>
          </span>
        )}
      </Tabs>
      <Panel id="rings" at={at} className="tak-rings-map">
        {rings.map((r, i) => (
          <i key={r.id} data-on={flag(i === at)} style={{ '--size': `${SIZES[i]}%` }} onPointerEnter={() => setAt(i)} />
        )).reverse()}
        {rings.map((r, i) => (
          <ul key={r.id} data-on={flag(i === at)}>
            {r.people.map(p => (
              <li key={p.name} style={{ left: `${p.x}%`, top: `${p.y}%` }}>
                {p.name}
              </li>
            ))}
          </ul>
        ))}
        <span className="tak-logo" />
      </Panel>
    </div>
  );
};

const About = () => {
  const { first, people, parts, stakeholders } = PRODUCT;
  return (
    <>
      <Part id="product-1" data={first}>
        <Hands items={people} />
      </Part>
      <Part id="product-2" data={parts}>
        <Parts label={parts.heading} items={parts.screens} />
      </Part>
      <Part id="product-3" data={stakeholders}>
        <Rings rings={stakeholders.rings} />
      </Part>
    </>
  );
};

export default About;
