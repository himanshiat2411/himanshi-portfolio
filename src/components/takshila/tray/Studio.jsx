import { useState } from 'react';

import { STUDIO } from '../../../content/takshila';
import Sign from '../../case/Sign';
import { flag, Look, Mark, Panel, Part, Phone, pic, Sub, Tabs, View, within, Zoom } from './base';
import './studio.css';

// The three people we might design for, along one line: from no idea to an idea put in words. We picked the
// one in the middle.
const Prompters = ({ users, label }) => (
  <ul className="tak-prompters">
    {users.map(u => (
      <li key={u.id} data-on={flag(u.focus)}>
        <img {...pic(`prompter-${u.id}`)} alt={u.alt} loading="lazy" />
        <p>
          {u.title}
          {u.focus && <b>{label}</b>}
        </p>
      </li>
    ))}
  </ul>
);

// What we found, read as one text, with where each line is from.
const Found = ({ facts }) => (
  <p className="tak-found">
    {facts.map(f => (
      <span key={f.found}>
        {f.found.slice(0, f.found.lastIndexOf(' ') + 1)}
        <span>
          {f.found.slice(f.found.lastIndexOf(' ') + 1)} <small>{f.source}</small>
        </span>{' '}
      </span>
    ))}
  </p>
);

const SHOWN = [
  { name: 'photo/earrings-1', box: [70, 0, 590, 737] },
  { name: 'photo/earrings-2', box: [0, 300, 643, 804] },
  { name: 'photo/earrings-3', box: [60, 260, 660, 825] },
  { name: 'studio/refine', box: [806, 228, 380, 475] }
];

// How many designs to show at once. Pick a number and that many are laid out. With a fourth, people start on
// one of their own.
const Counts = ({ data }) => {
  const { name, counts, directions, chosen, guess } = data;
  const [at, setAt] = useState(counts.findIndex(c => c.chosen));
  const { n } = counts[at];
  return (
    <div className="tak-counts">
      <ul>
        {SHOWN.map((s, i) => (
          <li key={s.name} data-in={flag(i < n)}>
            <View {...s} />
            <p>{directions[i]}</p>
          </li>
        ))}
        <li data-in={flag(n > 3)}>
          <span>
            <span>{guess.fifth}</span>
          </span>
        </li>
      </ul>
      <Tabs id="counts" label={name} items={counts} at={at} onPick={setAt}>
        {c => (
          <>
            {c.n}
            <span className="cs-unseen">, {c.name}</span>
          </>
        )}
      </Tabs>
      <Panel id="counts" at={at}>
        <p>
          <b>{counts[at].name}</b> {counts[at].text}
          {counts[at].chosen && <i>{chosen}</i>}
        </p>
      </Panel>
    </div>
  );
};

// What each rule became: where to look on the wide screen, and the phone screen of the same moment.
const RULES = [
  { view: [0, 130, 1010], phone: 'studio/07' },
  { view: [430, 60, 1010], phone: 'studio/09' },
  { view: [430, 230, 1010], phone: 'studio/11' },
  { view: [430, 180, 1010], phone: 'studio/19' }
];

const Rules = ({ data }) => {
  const [at, setAt] = useState(0);
  const { name, items } = data;
  const item = items[at];
  return (
    <div className="tak-prd">
      <Tabs id="prd" label={name} items={items} at={at} onPick={setAt} upright>
        {i => (
          <>
            <b>{i.title}</b>
            <span>{i.text}</span>
          </>
        )}
      </Tabs>
      <Panel id="prd" at={at}>
        <Zoom key={item.pic} name={item.pic} alt={item.alt} view={RULES[at].view} ratio="1010 / 700" spot={item.spot} />
        <Phone key={RULES[at].phone} shot={RULES[at].phone} alt={`${item.title}, on a phone`} />
        <p>
          {item.why} {item.cost && <span>{item.cost}</span>}
        </p>
      </Panel>
    </div>
  );
};

const STEPS = ['studio/05', 'studio/06', 'studio/07', 'studio/09', 'studio/11', 'studio/12', 'checkout/01'];

// Seven steps, with the phone screen of each one. Pressing the phone goes on to the next.
const Steps = ({ data }) => {
  const [at, setAt] = useState(0);
  const { heading, items, skip } = data;
  const next = (at + 1) % items.length;
  return (
    <div className="tak-steps">
      <Tabs id="steps" label={heading} items={items} at={at} onPick={setAt} upright>
        {(s, on, i) => (
          <>
            <i>{i + 1}</i>
            <b>{s.name}</b>
            {s.text && <span>{s.text}</span>}
          </>
        )}
      </Tabs>
      <p>{skip}</p>
      <Panel id="steps" at={at}>
        <button type="button" aria-label={`Next: ${items[next].name}`} onClick={() => setAt(next)}>
          {STEPS.map((shot, i) => (
            <Phone key={shot} shot={shot} alt={i === at ? `Design Studio on a phone, step ${i + 1}: ${items[i].name}` : ''} data-place={i - at} />
          ))}
        </button>
      </Panel>
    </div>
  );
};

// How much of the screen phones show at once, in the picture's own pixels.
const CLOSE = [560, 420];
const hole = ([x, y, w, h], width, height) =>
  [y / height, 1 - (x + w) / width, 1 - (y + h) / height, x / width].map(v => `${v * 100}%`).join(' ');

// One bracelet, asked about. The part a note is about stays lit, and the rest of the screen goes dark.
const Asked = ({ data }) => {
  const [at, setAt] = useState(0);
  const { example, alt, pins } = data;
  const image = pic('screen-ask-first');
  const { width, height } = image;
  const [x, y, w, h] = pins[at].box;
  return (
    <div className="tak-lit">
      <Panel id="asked" at={at}>
        {/* Phones show the lit part from close by. */}
        <span
          style={{
            '--x': within(x + w / 2 - CLOSE[0] / 2, width - CLOSE[0]) / width,
            '--y': within(y + h / 2 - CLOSE[1] / 2, height - CLOSE[1]) / height,
            '--zoom': width / CLOSE[0]
          }}
        >
          <img {...image} alt={alt} loading="lazy" />
          {pins.map((p, i) => (
            <i key={p.title} data-on={flag(i === at)} style={{ inset: hole(p.box, width, height) }} />
          ))}
        </span>
      </Panel>
      <Tabs id="asked" label={example} items={pins} at={at} onPick={setAt}>
        {(p, on, i) => (
          <>
            <i>{i + 1}</i>
            <b>{p.title}</b>
            <span>{p.text}</span>
          </>
        )}
      </Tabs>
    </div>
  );
};

// The part of each version that shows, and the ring around what changed in it.
const VERSIONS = [
  { box: [0, 0, 1250, 781], spot: [44, 494, 883, 272] },
  { box: [0, 0, 1440, 900], spot: [44, 286, 571, 207] },
  { box: [10, 62, 860, 537], spot: [44, 256, 807, 316] },
  { box: [0, 0, 1200, 750], spot: [120, 143, 375, 591] }
];

// The versions step from side to side, each one leading to the next.
const Trail = ({ items, last }) => (
  <ol className="tak-trail">
    {items.map((v, i) => (
      <li key={v.id}>
        <Look name={v.id} box={VERSIONS[i].box} alt={`Version ${i + 1}, ${v.name}`}>
          <Mark {...VERSIONS[i]} />
        </Look>
        <div>
          <b>{v.name}</b>
          <p>{v.text}</p>
          {i === items.length - 1 && (
            <em>
              <Sign name="tick" />
              {last}
            </em>
          )}
        </div>
      </li>
    ))}
  </ol>
);

const Studio = () => {
  const { research, options, stage, flow, versions } = STUDIO;
  return (
    <>
      <Part id="studio-1" data={research}>
        <Prompters users={research.users} label={research.focusLabel} />
        <Found facts={research.facts} />
      </Part>
      <Part id="studio-2" data={options}>
        <Counts data={options} />
        <div className="tak-guess">
          <p>
            <b>{options.guess.label}</b> {options.guess.text}
          </p>
          <div>
            <Look name="research/papers-sheet" box={[0, 0, 1300, 721]} alt={options.alt} />
            <p>{options.caption}</p>
          </div>
        </div>
      </Part>
      <Part id="studio-3" data={stage}>
        <Rules data={stage} />
      </Part>
      <Part id="studio-4" data={flow}>
        <Steps data={flow} />
        <Sub heading={flow.example}>
          <Asked data={flow} />
        </Sub>
      </Part>
      <Part id="studio-5" data={versions}>
        <Trail items={versions.items} last={versions.last} />
      </Part>
    </>
  );
};

export default Studio;
