import { useRef, useState } from 'react';

import { DESIGN } from '../../../content/grubngrab';
import { ringed } from '../../case/images';
import { Choice, flag, Leads, Panel, Part, Phone, Sub, Tabs, View } from './base';

const { sell } = DESIGN;
const { match } = sell;

const SCREENS = ['screens/sell', 'screens/swap-item'];
const FIELDS = ['screens/form-price', 'screens/form-swap'];

// The three things on the form that the notes are about, in the screen's own pixels.
const SPOTS = {
  ways: [64, 244, 852, 138],
  condition: [48, 1600, 880, 154],
  field: [48, 1812, 880, 60]
};

// How much lower the form sits on the phone, under the camera.
const TOP = 72;

// The form, and three parts of it pulled out. The switch is the real one, and it works.
const Form = () => {
  const box = useRef(null);
  const [swap, setSwap] = useState(false);
  const at = Number(swap);
  const cards = {
    ways: (
      <button type="button" role="switch" aria-checked={swap} aria-label={sell.label} onClick={() => setSwap(!swap)}>
        <View key={at} name={SCREENS[at]} box={SPOTS.ways} />
      </button>
    ),
    condition: <View name={SCREENS[at]} box={[48, 1600, 655, 154]} />,
    field: <View key={at} name={FIELDS[at]} box={[0, 0, 720, 240]} alt={sell.ways[at]} />
  };
  return (
    <div ref={box} className="grub-form">
      <Phone screens={SCREENS.map((id, i) => ({ id, alt: sell.alts[i] }))} at={at}>
        {Object.entries(SPOTS).map(([id, spot]) => (
          <i key={id} data-to={id} style={ringed(spot, [0, -TOP, 975])} />
        ))}
      </Phone>
      {Object.entries(cards).map(([id, card], i) => (
        <figure key={id} data-card={id}>
          <div data-from={id}>{card}</div>
          <figcaption>{sell.notes[i]}</figcaption>
        </figure>
      ))}
      <Leads box={box} />
    </div>
  );
};

// The four things on the swap feed.
const FEED = [
  [40, 505, 440, 478],
  [498, 505, 440, 478],
  [40, 1325, 440, 478],
  [498, 1325, 440, 478]
];

// Say what you have, and see who wants it. Pointing at a thing, or tapping it, picks it too.
const Match = () => {
  const [at, setAt] = useState(0);
  const item = match.items[at];
  return (
    <Sub heading={match.heading}>
      <div className="grub-match">
        <p id="have">{match.ask}</p>
        <Tabs id="match" label={match.label} items={match.items} at={at} onPick={setAt} hovers>
          {i => i.have}
        </Tabs>
        <Panel id="match" at={at}>
          <ul>
            {match.items.map((m, i) => (
              <li key={m.id} data-on={flag(i === at)} onPointerEnter={e => e.pointerType === 'mouse' && setAt(i)} onClick={() => setAt(i)}>
                <View name="screens/swaps" box={FEED[i]} />
              </li>
            ))}
          </ul>
          <p>
            {match.get} <b key={item.id}>{item.name}</b>
          </p>
        </Panel>
      </div>
    </Sub>
  );
};

const Sell = () => (
  <Part id={sell.id} data={sell}>
    <Form />
    <Choice data={sell.choice} />
    <Match />
  </Part>
);

export default Sell;
