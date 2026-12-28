import { useRef, useState } from 'react';

import { DESIGN } from '../../../content/grubngrab';
import { ringed } from '../../case/images';
import { flag, Leads, Look, Part, Sub } from './base';

const { item } = DESIGN;

// Words beside a part of a screen, each tied by a dotted line to the thing on it that they are about.
//   items: [{ words, note, spot }], with the spot in the picture's own pixels. side: where the words stand.
const Tied = ({ name, box, alt, items, side = 'left', look }) => {
  const ref = useRef(null);
  const [on, setOn] = useState(-1);
  return (
    <div ref={ref} className="grub-tied" data-side={side} data-look={look} onPointerLeave={() => setOn(-1)}>
      <ul>
        {items.map((t, i) => (
          <li key={t.words}>
            <button
              type="button"
              data-from={i}
              aria-pressed={i === on}
              onPointerEnter={e => e.pointerType === 'mouse' && setOn(i)}
              onFocus={e => e.target.matches(':focus-visible') && setOn(i)}
              onClick={() => setOn(i)}
            >
              {t.words}
            </button>
            {t.note && <p>{t.note}</p>}
          </li>
        ))}
      </ul>
      <div>
        <Look name={name} box={box} alt={alt} />
        {items.map((t, i) => (
          <i key={t.words} className="tr-mark" data-to={i} data-on={flag(i === on || on < 0)} style={ringed(t.spot, box)} />
        ))}
      </div>
      <Leads box={ref} on={on < 0 ? undefined : String(on)} />
    </div>
  );
};

// Where the item page answers each question.
const ANSWERS = [
  [652, 962, 292, 72],
  [52, 962, 208, 78],
  [58, 1370, 884, 278]
];
const NOTES = [
  [40, 358, 920, 222],
  [316, 1000, 140, 72]
];

const Item = () => (
  <Part id={item.id} data={item}>
    <Tied
      name="screens/product"
      box={[4, 560, 990, 1100]}
      alt={item.alt}
      items={item.asks.map((a, i) => ({ words: a.ask, note: a.answer, spot: ANSWERS[i] }))}
      look="asks"
    />
    <div className="grub-fewer">
      <p>
        <s>{item.steps.was}</s>
        <b>{item.steps.now}</b> {item.steps.text}
      </p>
      <ol>
        {item.steps.items.map(s => (
          <li key={s}>{s}</li>
        ))}
      </ol>
    </div>
    <Sub heading={item.home.heading}>
      <Tied
        name="screens/home"
        box={[4, 346, 990, 774]}
        alt={item.home.alt}
        items={item.home.notes.map((n, i) => ({ words: n.text, spot: NOTES[i] }))}
        side="right"
      />
    </Sub>
  </Part>
);

export default Item;
