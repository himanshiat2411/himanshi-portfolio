import { useRef, useState } from 'react';

import logo from '../../../assets/grub-n-grab/logo.svg';
import { HERO } from '../../../content/grubngrab';
import { Numbers, Title, Words } from '../../tray/Opening';
import { Panel, Phone, Photo, Tabs, Tag, useShow } from './base';

const { ways } = HERO;

const SCREENS = { buy: 'iterations/home-2', sell: 'screens/sell', swap: 'screens/swaps' };

// Four things from the app on a rail, and the phone they are listed in. Buy, Sell and Swap turn all the tags
// over. It goes through the three once by itself, and then it is the reader's.
const Shop = () => {
  const box = useRef(null);
  const [at, setAt] = useState(0);
  const stop = useShow(box, 3, 1700, n => setAt(n % 3));
  const way = ways.items[at];
  return (
    <figure ref={box} className="grub-shop">
      <Tabs
        id="way"
        label={ways.label}
        items={ways.items}
        at={at}
        onPick={i => {
          stop();
          setAt(i);
        }}
      >
        {w => w.name}
      </Tabs>
      <Panel id="way" at={at}>
        <ul>
          {ways.things.map((t, i) => (
            <li key={t.id} style={{ '--i': i }}>
              <Photo name={`items/${t.id}`} alt={t.name} />
              <Tag note={way.note} blank={way.id === 'sell'} turn={way.id}>
                {t[way.id] || ways.blank}
              </Tag>
            </li>
          ))}
        </ul>
        <Phone screens={ways.items.map(w => ({ id: SCREENS[w.id], alt: w.alt }))} at={at} />
      </Panel>
    </figure>
  );
};

// Under each number, a mark for every one of them.
const COUNTS = [
  [10, 10],
  [4, 4],
  [1, 1],
  [6, 6]
];

const Hero = () => (
  <header className="tr-hero">
    <Title data={HERO}>
      <img className="grub-logo" src={logo} width="185" height="131" alt={HERO.title} />
    </Title>
    <Shop />
    <Words data={HERO} />
    <Numbers items={HERO.numbers} counts={COUNTS} />
    <dl className="grub-story">
      {HERO.story.map(s => (
        <div key={s.label}>
          <dt>{s.label}</dt>
          <dd>{s.text}</dd>
        </div>
      ))}
    </dl>
  </header>
);

export default Hero;
