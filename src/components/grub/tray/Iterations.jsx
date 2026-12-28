import { useRef, useState } from 'react';

import { ITERATIONS } from '../../../content/grubngrab';
import { flag, Look, Mark, Panel, Part, Phone, still, Tabs, useShow, View } from './base';

const { home, item, added } = ITERATIONS;

// The part of each version that shows, and the ring around what changed in it.
const HOMES = [
  { box: [0, 70, 742, 1427], ring: [46, 1244, 296, 190] },
  { box: [0, 0, 780, 1500], ring: [36, 990, 342, 192] },
  { box: [0, 0, 780, 1500], ring: [30, 538, 356, 494] },
  { box: [0, 0, 786, 1511], ring: [28, 446, 730, 182] }
];
const PAGES = [
  { box: [0, 938, 780, 750], ring: [36, 1540, 666, 136] },
  { box: [0, 850, 780, 750], ring: [28, 936, 722, 394] },
  { box: [0, 948, 786, 756], ring: [28, 1494, 730, 176] }
];

// The four versions of the home screen, in the hand like cards. The picked one is on top.
const Homes = () => {
  const box = useRef(null);
  // Without motion it opens on the final version.
  const [at, setAt] = useState(() => (still() ? home.items.length - 1 : 0));
  const stop = useShow(box, home.items.length - 1, 1500, setAt);
  const version = home.items[at];
  return (
    <Part data={home}>
      <div ref={box} className="grub-hand">
        <Tabs
          id="home"
          label={home.label}
          items={home.items}
          at={at}
          onPick={i => {
            stop();
            setAt(i);
          }}
        >
          {(v, on, i) => (
            <View name={v.id} box={HOMES[i].box} alt={v.name}>
              <Mark spot={HOMES[i].ring} box={HOMES[i].box} />
            </View>
          )}
        </Tabs>
        <Panel id="home" at={at}>
          <h4 key={version.name}>{version.name}</h4>
          <p>{version.text}</p>
          <ol aria-hidden="true">
            {home.items.map((v, i) => (
              <li key={v.id} data-on={flag(i <= at)} />
            ))}
          </ol>
        </Panel>
      </div>
    </Part>
  );
};

const Pages = () => (
  <Part data={item}>
    <ol className="grub-pages">
      {item.items.map((v, i) => (
        <li key={v.id}>
          <Look name={v.id} box={PAGES[i].box} alt={`${v.name}: ${v.text}`}>
            <Mark spot={PAGES[i].ring} box={PAGES[i].box} />
          </Look>
          <h4>{v.name}</h4>
          <p>{v.text}</p>
        </li>
      ))}
    </ol>
  </Part>
);

const Added = () => (
  <Part data={added}>
    <div className="grub-added">
      {added.screens.map(s => (
        <section key={s.id}>
          <div>
            <h4>{s.name}</h4>
            {s.notes.map(n => (
              <p key={n}>{n}</p>
            ))}
          </div>
          <Phone screens={[{ id: s.id, alt: s.alt }]} />
        </section>
      ))}
    </div>
  </Part>
);

const Iterations = () => (
  <>
    <Homes />
    <Pages />
    <Added />
  </>
);

export default Iterations;
