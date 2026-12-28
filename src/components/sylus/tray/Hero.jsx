import { useLayoutEffect, useRef, useState } from 'react';

import black from '../../../assets/sylus/acen/shirt-black.webp';
import green from '../../../assets/sylus/acen/shirt-green.webp';
import lime from '../../../assets/sylus/acen/shirt-lime.webp';
import pale from '../../../assets/sylus/acen/shirt-pale.webp';
import mark from '../../../assets/sylus/mark.webp';
import { HERO } from '../../../content/sylus';
import { Numbers, Title, Words } from '../../tray/Opening';
import { Acen, Back, Bar, Dusk, flag, fly, Go, still, useSeen, useShow } from './base';

const { brand } = HERO;
const { colors, images, tagline, types } = brand;

const SHIRTS = { lime, black, pale, green };
// How far the setup's bar is on the two screens this happens on.
const DONE = [2 / 5, 4 / 5];
// After the last letter, a moment to read the link.
const WAIT = 10;

// Lets a card come out from behind the link.
const unfold = (card, link, delay) => {
  const to = card.getBoundingClientRect();
  const x = link.left + link.width / 2 - to.left - to.width / 2;
  const y = link.top + link.height / 2 - to.top - to.height / 2;
  card.animate(
    [
      { transform: `translate(${x}px, ${y}px) scale(0.4)`, opacity: 0 },
      { opacity: 1, offset: 0.45 },
      { transform: 'none', opacity: 1 }
    ],
    { duration: 850, delay, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'backwards' }
  );
};

// The heart of the product, small: paste one link, and it opens into a whole brand. After that every part of
// the brand can be changed, and the others follow.
const Brand = () => {
  const box = useRef(null);
  const link = useRef(null);
  const from = useRef(null);
  const [typed, setTyped] = useState(() => (still() ? brand.link.length : 0));
  const [open, setOpen] = useState(still);
  const [color, setColor] = useState(0);
  const [type, setType] = useState(0);
  const picked = colors.items[color];

  const turn = to => {
    from.current = link.current.getBoundingClientRect();
    setTyped(brand.link.length);
    setOpen(to);
  };
  const stop = useShow(box, brand.link.length + WAIT, 90, n => (n < brand.link.length + WAIT ? setTyped(Math.min(n, brand.link.length)) : turn(true)));
  const press = to => {
    stop();
    turn(to);
  };

  useLayoutEffect(() => {
    if (!from.current) return;
    fly(link.current, from.current);
    if (open && !still()) box.current.querySelectorAll('[data-card]').forEach((card, i) => unfold(card, from.current, 90 + i * 70));
  }, [open]);

  return (
    <figure ref={box} className="syl-brand" data-open={flag(open)} aria-label={brand.label}>
      <Dusk />
      <Bar at={DONE[Number(open)]} />
      <p className="syl-ask" aria-hidden={open}>
        {brand.ask}
      </p>
      <div className="syl-board" style={{ '--c': picked.hex, '--on-c': picked.ink, '--type': `'${types.items[type]}'` }}>
        <div ref={link} className="syl-link">
          <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
            <path d="M8.2 11.8a3.4 3.4 0 0 0 4.8 0l3-3a3.4 3.4 0 1 0-4.8-4.8l-1 1M11.8 8.2a3.4 3.4 0 0 0-4.8 0l-3 3A3.4 3.4 0 1 0 8.8 16l1-1" />
          </svg>
          <span data-empty={flag(!typed)}>{brand.link.slice(0, typed) || brand.placeholder}</span>
          {open && <Back onClick={() => press(false)}>{brand.back}</Back>}
        </div>
        <section data-card="logo" aria-label={brand.logo}>
          <Acen />
        </section>
        <section data-card="tagline">
          <h3>{tagline.name}</h3>
          <p>{tagline.text}</p>
        </section>
        <section data-card="images">
          <h3>{images.name}</h3>
          <span className="syl-shirts" role="img" aria-label={images.alt}>
            {colors.items.map((c, i) => (
              <img key={c.id} src={SHIRTS[c.id]} width="440" height="540" alt="" data-on={flag(i === color)} />
            ))}
          </span>
          <span className="syl-cards" aria-hidden="true">
            <span>
              <Acen />
            </span>
            <span>
              <Acen />
              {brand.link}
            </span>
          </span>
        </section>
        <section data-card="types">
          <h3>{types.name}</h3>
          <div role="group" aria-label={types.name}>
            {types.items.map((t, i) => (
              <button key={t} type="button" aria-pressed={i === type} onClick={() => setType(i)} style={{ '--type': `'${t}'` }}>
                <b aria-hidden="true">Aa</b>
                {t}
              </button>
            ))}
          </div>
        </section>
        <section data-card="colors">
          <h3>{colors.name}</h3>
          <div role="group" aria-label={colors.name}>
            {colors.items.map((c, i) => (
              <button key={c.id} type="button" aria-pressed={i === color} aria-label={`${c.name}, ${c.hex}`} onClick={() => setColor(i)} style={{ '--c': c.hex }}>
                <i />
                <span>{c.hex}</span>
              </button>
            ))}
          </div>
        </section>
      </div>
      <Go onClick={() => press(true)} disabled={open}>
        {brand.next}
      </Go>
    </figure>
  );
};

// The whole story along one bar, the way the setup shows how far you are.
const Story = () => {
  const [ref, seen] = useSeen();
  return (
    <dl ref={ref} className="syl-story" data-seen={flag(seen)}>
      {HERO.story.map((s, i) => (
        <div key={s.label} style={{ '--i': i }}>
          <dt>{s.label}</dt>
          <dd>{s.text}</dd>
        </div>
      ))}
    </dl>
  );
};

// Under each number, a tick for every one of them.
const COUNTS = [
  [1, 1],
  [3, 3],
  [4, 4],
  [30, 30]
];

const Hero = () => (
  <header className="tr-hero">
    <Title data={HERO}>
      <span className="syl-logo">
        <img src={mark} width="160" height="160" alt="" />
        {HERO.title}
      </span>
    </Title>
    <Brand />
    <p className="syl-hint">{brand.hint}</p>
    <Words data={HERO} />
    <Numbers items={HERO.numbers} counts={COUNTS} />
    <Story />
  </header>
);

export default Hero;
