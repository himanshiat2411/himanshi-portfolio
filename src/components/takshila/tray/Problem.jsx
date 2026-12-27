import { useRef, useState } from 'react';

import { PROBLEM } from '../../../content/takshila';
import { JumpLink } from '../../case/jump';
import { flag, Look, Panel, Part, Phone, still, Tabs, useShow, View } from './base';
import './problem.css';

const Stack = ({ forces }) => (
  <ul>
    {forces.map(f => (
      <li key={f.name}>
        <h4>{f.name}</h4>
        {f.items.map(t => (
          <p key={t}>{t}</p>
        ))}
      </li>
    ))}
  </ul>
);

// A seesaw. What people do today sits on the left, and Takshila on the right. Every worry is a weight on the
// left: with all four on, it leans to today. Take them off and it leans to Takshila.
const Seesaw = ({ data }) => {
  const { back, towards, from, to, hint, done } = data;
  const worries = back.find(f => f.focus);
  const all = worries.items.length;
  const ref = useRef(null);
  // The worries still on it, by number. They land one after the other.
  const [on, setOn] = useState(() => (still() ? worries.items.map((_, i) => i) : []));
  const stop = useShow(ref, all, 500, n => setOn(worries.items.slice(0, n).map((_, i) => i)));
  const press = i => {
    stop();
    setOn(on.includes(i) ? on.filter(w => w !== i) : [...on, i]);
  };
  return (
    <div ref={ref} className="tak-seesaw" style={{ '--lean': 1 - (2 * on.length) / all }}>
      <div>
        <div>
          <div>
            <h4>{worries.name}</h4>
            <ul className="tak-worries">
              {worries.items.map((w, i) => (
                <li key={w.text} data-on={flag(on.includes(i))}>
                  <button type="button" aria-pressed={on.includes(i)} onClick={() => press(i)}>
                    {w.text}
                  </button>
                  <JumpLink to={w.to}>
                    <span className="cs-unseen">Answered in </span>
                    {w.answer}
                  </JumpLink>
                </li>
              ))}
            </ul>
          </div>
          <Stack forces={back.filter(f => !f.focus)} />
        </div>
        <div>
          <Stack forces={towards} />
        </div>
      </div>
      <p>{from}</p>
      <svg viewBox="0 0 64 56" aria-hidden="true">
        <path d="M32 1.5L62 54.5H2z" />
      </svg>
      <p>{to}</p>
      <p aria-live="polite">{on.length ? hint : done}</p>
    </div>
  );
};

// What three of the places looked like. The part shown leaves out the filler text in them.
const OLD = {
  'Discovery feed': { name: 'before-community', box: [90, 120, 1240, 520] },
  'Product page': { name: 'product-page-old', box: [725, 960, 660, 277] },
  Checkout: { name: 'checkout-old', box: [16, 84, 420, 176] }
};

const Audit = ({ items }) => (
  <ul className="tak-audit">
    {items.map(({ name, flag: wrong }) => (
      <li key={name} data-fine={flag(!wrong)}>
        <b>{name}</b>
        {OLD[name] && <Look {...OLD[name]} alt={`The old ${name.toLowerCase()}`} />}
        {wrong && <span>{wrong}</span>}
      </li>
    ))}
  </ul>
);

// Forty-eight ticks that take the shape of each rule. For every tick: how tall it is, from 0 to 1, and
// whether it is lit.
const COUNT = 48;
const hill = (i, at, wide) => Math.exp(-((i - at) ** 2) / (2 * wide ** 2));
const SHAPES = [
  // One page among many, as tall as the rest.
  i => [0.6, i === 30],
  // Three to start with, and the rest waiting.
  i => (i < 3 ? [1, true] : [0.07, false]),
  // Four ready answers, one of them picked.
  i => (i % 13 > 8 ? [0, false] : Math.floor(i / 13) === 1 ? [0.92, true] : [0.4, false]),
  // Built up together, every other tick by them.
  i => [0.1 + (0.9 * i) / (COUNT - 1), i % 2 === 1],
  // The best moment, and the last.
  i => [Math.max(0.16 + 0.84 * hill(i, 29, 4.4), i > 44 ? 0.72 : 0), Math.abs(i - 29) < 3 || i > 44],
  // For every claim, something as big to back it.
  i => [i % 4 < 2 ? [0.5, 0.86, 0.66, 0.96, 0.58, 0.78][(i >> 2) % 6] : 0, i % 4 === 1]
];

const Rules = ({ data }) => {
  const [at, setAt] = useState(0);
  const { name, items } = data;
  return (
    <div className="tak-rules">
      <Panel id="rules" at={at}>
        <p>{items[at].text}</p>
        <p>{items[at].back}</p>
      </Panel>
      <p aria-hidden="true">
        {Array.from({ length: COUNT }, (_, i) => {
          const [tall, lit] = SHAPES[at](i);
          return <i key={i} data-lit={flag(lit)} style={{ '--tall': tall, '--i': i }} />;
        })}
      </p>
      <Tabs id="rules" label={name} items={items} at={at} onPick={setAt}>
        {item => item.name}
      </Tabs>
    </div>
  );
};

// The part of each screen to show, from the top. More of it comes into view when its row opens.
const DOORS = {
  studio: { name: 'studio/three', box: [96, 72, 1344, 800], alt: 'The Design Studio, with three questions answered and three designs to choose from' },
  christmas: { name: 'live/hero', box: [0, 400, 1440, 560], alt: 'The Christmas home page, with a ring in a velvet box' },
  buying: { name: 'live/product', box: [0, 116, 1440, 784], alt: 'The product page of a ruby ring, with its price and metals', phone: 'checkout/01' }
};

// The way in to each of the three chapters that follow, with the screen it is about.
const Door = ({ phone, ...screen }) => (
  <span className="tak-way-shot">
    <View {...screen} />
    {phone && <Phone shot={phone} alt="Checkout on a phone" />}
  </span>
);

const Ways = ({ items }) => (
  <ul className="tak-ways">
    {items.map(p => (
      <li key={p.id}>
        <JumpLink to={p.to}>
          <b>{p.title}</b>
          <span>{p.text}</span>
          <Door {...DOORS[p.id]} />
        </JumpLink>
      </li>
    ))}
  </ul>
);

const Problem = () => {
  const { forces, audit, principles, decisions } = PROBLEM;
  return (
    <>
      <Part id="problem-1" data={forces}>
        <Seesaw data={forces} />
      </Part>
      <Part id="problem-2" data={audit}>
        <Audit items={audit.items} />
      </Part>
      <Part id="problem-3" data={principles}>
        <Rules data={principles} />
      </Part>
      <Part id="decisions" data={decisions}>
        <Ways items={decisions.projects} />
      </Part>
    </>
  );
};

export default Problem;
