import { useEffect, useRef, useState } from 'react';

import mark from '../../../assets/finworld/intro/mark.svg';
import { FILE, HERO } from '../../../content/finworld';
import { Numbers, Title, Words } from '../../tray/Opening';
import { flag, still, usePic, useSeen, useShow, within } from './base';

const ROWS = [FILE.columns, ...FILE.rows];
const LETTERS = [...'ABCDEFG'];

// How far the selection reaches, in columns and rows. It grows once by itself, and then it is the reader's.
const PATH = [
  [2, 3],
  [3, 4],
  [3, 5],
  [4, 6],
  [5, 7]
];

// The imported spreadsheet. What is selected shows as the dashboard. The corner drags, as in any spreadsheet.
const Sheet = () => {
  const cells = useRef(null);
  const held = useRef(false);
  const [[cols, rows], setRange] = useState(() => PATH[still() ? PATH.length - 1 : 0]);
  const [fits, setFits] = useState(LETTERS.length);
  const stop = useShow(cells, PATH.length, 300, n => setRange(PATH[n - 1]));
  const picture = usePic()('screens/dashboard');
  const { alt, label, hint } = HERO.sheet;

  // On phones only the first columns fit. The styles say how many.
  useEffect(() => {
    const count = () => setFits(Number(getComputedStyle(cells.current).getPropertyValue('--n')));
    count();
    window.addEventListener('resize', count);
    return () => window.removeEventListener('resize', count);
  }, []);

  const reach = e => {
    const box = cells.current.getBoundingClientRect();
    const cell = (at, from, size, count) => within(Math.ceil(((at - from) / size) * count), count) || 1;
    setRange([cell(e.clientX, box.left, box.width, fits), cell(e.clientY, box.top, box.height, ROWS.length)]);
  };
  const drag = {
    onPointerDown: e => {
      if (e.button || (e.pointerType !== 'mouse' && !e.target.closest('.fin-corner'))) return;
      stop();
      held.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      reach(e);
    },
    onPointerMove: e => held.current && reach(e),
    onPointerUp: () => {
      held.current = false;
    },
    onPointerCancel: () => {
      held.current = false;
    }
  };
  const range = `A1:${LETTERS[within(cols, fits) - 1]}${rows}`;

  return (
    <figure className="fin-sheet" style={{ '--c': cols, '--r': rows }}>
      <div className="fin-sheet-letters" aria-hidden="true">
        {LETTERS.map((l, i) => (
          <span key={l} data-on={flag(i < cols)}>
            {l}
          </span>
        ))}
      </div>
      <div className="fin-sheet-rows" aria-hidden="true">
        {ROWS.map((r, i) => (
          <span key={r[0]} data-on={flag(i < rows)}>
            {i + 1}
          </span>
        ))}
      </div>
      <div ref={cells} className="fin-sheet-cells" {...drag}>
        {ROWS.map((row, i) =>
          row.map((value, n) => (
            <span key={`${row[0]}-${FILE.columns[n]}`} data-number={flag(n > 0 && n < 5)} data-head={flag(i === 0)} aria-hidden="true">
              {value}
            </span>
          ))
        )}
        <div className="fin-sheet-answers">
          <img src={picture.src} width={picture.width} height={picture.height} alt={alt} draggable="false" />
        </div>
        <div className="fin-selection">
          <input
            type="range"
            min="1"
            max={ROWS.length}
            value={rows}
            aria-label={label}
            aria-valuetext={range}
            onChange={e => {
              const to = Number(e.target.value);
              stop();
              setRange([Math.max(1, Math.round((to / ROWS.length) * fits)), to]);
            }}
          />
          <i className="fin-corner" />
        </div>
      </div>
      <figcaption aria-hidden="true">
        <span>{FILE.name}</span>
        <span>{hint}</span>
        <code>{range}</code>
      </figcaption>
    </figure>
  );
};

// How many cells stand under each number, and how many of them are lit.
const COUNTS = [
  [4, 4],
  [2, 2],
  [4, 4],
  [3, 3]
];

const Hero = () => {
  const [story, told] = useSeen();
  return (
    <header className="tr-hero">
      <Title data={HERO}>
        <span className="fin-logo">
          <img src={mark} alt="" />
          {HERO.title}
        </span>
      </Title>
      <Sheet />
      <Words data={HERO} />
      <Numbers items={HERO.numbers} counts={COUNTS} />
      <ol ref={story} className="fin-story" data-seen={flag(told)}>
        {HERO.story.map(s => (
          <li key={s.label}>
            <b>{s.label}</b>
            {s.text}
          </li>
        ))}
      </ol>
    </header>
  );
};

export default Hero;
