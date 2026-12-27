import { useEffect, useId, useRef, useState } from 'react';

import { cropped, pictures, ringed } from '../../case/images';
import { useViewer } from '../../case/Shot';
import Rich from '../../Rich';
import './tray.css';

// What every figure of the Takshila case study is made of: a part with its name and sentence, ticks where
// each one is a real thing, a phone, and a part of a picture.
export const pic = pictures('takshila');

const phones = import.meta.glob('../../../assets/takshila/phone/**/*.webp', { eager: true, import: 'default' });
export const phoneSrc = shot => phones[`../../../assets/takshila/phone/${shot}.webp`];

export const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const within = (v, max) => Math.max(0, Math.min(v, max));
export const flag = on => (on ? '' : undefined);

/* ---------- Coming into view ---------- */

// Marks a part once the reader gets to it. Its ticks fill and its lines are drawn then, and only once.
export const useSeen = () => {
  const ref = useRef(null);
  const [seen, setSeen] = useState(still);
  useEffect(() => {
    if (seen) return undefined;
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setSeen(true), { rootMargin: '0px 0px -24% 0px' });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [seen]);
  return [ref, seen];
};

// Plays a figure in `count` steps, `every` ms apart, the first time it is well in view. Gives back stop, for
// when the reader takes over.
export const useShow = (ref, count, every, step) => {
  const timer = useRef(0);
  const taken = useRef(false);
  const latest = useRef(step);
  useEffect(() => {
    latest.current = step;
  });
  useEffect(() => {
    if (!count || still()) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        if (taken.current) return;
        let n = 0;
        timer.current = setInterval(() => {
          n += 1;
          if (n >= count) clearInterval(timer.current);
          latest.current(n);
        }, every);
      },
      { rootMargin: '0px 0px -40% 0px' }
    );
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      clearInterval(timer.current);
    };
  }, [ref, count, every]);
  return () => {
    taken.current = true;
    clearInterval(timer.current);
  };
};

// Lets el arrive from where something else was. from: its box on the screen. grows: from its size too.
export const fly = (el, from, delay = 0, grows = false) => {
  if (!el || !from || still()) return;
  const to = el.getBoundingClientRect();
  const size = grows ? ` scale(${from.width / to.width}, ${from.height / to.height})` : '';
  el.animate(
    { transform: [`translate(${from.left - to.left}px, ${from.top - to.top}px)${size}`, 'none'], transformOrigin: ['0 0', '0 0'] },
    { duration: 700, delay, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'backwards' }
  );
};

/* ---------- Words ---------- */

export const Plus = () => (
  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
    <path d="M8 2.5v11M2.5 8h11" />
  </svg>
);

// What the pictures leave out, closed until someone asks for it.
export const More = ({ label, text = [], items = [] }) => (
  <details className="tak-more">
    <summary>
      <Plus />
      {label}
    </summary>
    <div>
      {text.map(t => (
        <p key={t}>
          <Rich text={t} />
        </p>
      ))}
      {items.length > 0 && (
        <dl>
          {items.map(i => (
            <div key={i.name}>
              <dt>{i.name}</dt>
              <dd>{i.text}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  </details>
);

// One part of a chapter: its name and what it says, in one size, then the figure.
// side: the words stand beside the figure, on the left or the right.
export const Part = ({ id, data, side, look, children }) => {
  const [ref, seen] = useSeen();
  const own = useId();
  const heading = `${own}-name`;
  return (
    <section ref={ref} className="tak-part" id={id} aria-labelledby={heading} data-seen={flag(seen)} data-side={side} data-look={look}>
      <header>
        <h3 id={heading}>
          {data.name && <b>{data.name}</b>} {data.heading}
        </h3>
        {data.more && side && <More {...data.more} />}
      </header>
      <div className="tak-figure">{children}</div>
      {data.more && !side && <More {...data.more} />}
    </section>
  );
};

// A smaller heading inside a part.
export const Sub = ({ heading, children }) => (
  <div className="tak-sub">
    <h4>{heading}</h4>
    {children}
  </div>
);

/* ---------- Ticks ---------- */

// A row of ticks, one for each real thing. lit: how many of them are meant, from the first one on.
export const Ticks = ({ n, lit = n, from = 0, tall }) => (
  <span className="tak-ticks" aria-hidden="true" style={{ '--n': n }}>
    {Array.from({ length: n }, (_, i) => (
      <i
        key={i}
        data-lit={flag(i >= from && i < from + lit)}
        data-tall={flag(i === (tall ?? from + lit - 1))}
        style={{ '--i': i }}
      />
    ))}
  </span>
);

/* ---------- Pictures ---------- */

// A phone with one of the screens in it. top: how far down the screen starts, in the picture's own pixels
// (it is 600 wide). scrolls: a long screen can be scrolled inside the phone. behind: a style for what shows
// until the screen is there.
export const Phone = ({ shot, alt = '', top = 0, scrolls, eager, behind, className = '', children, ...rest }) => (
  <div className={`tak-phone ${className}`} {...rest}>
    <div data-dark={flag(shot.startsWith('book'))} data-scrolls={flag(scrolls)} tabIndex={scrolls ? 0 : undefined} style={behind}>
      <img src={phoneSrc(shot)} alt={alt} loading={eager ? 'eager' : 'lazy'} draggable="false" style={top ? { '--top': top / 6 } : undefined} />
    </div>
    {children}
  </div>
);

// A part of a picture. box: [x, y, width, height] in its own pixels.
export const View = ({ name, box, alt = '', className = '', children, ...rest }) => {
  const image = pic(name);
  const [, , w, h] = box || [0, 0, image.width, image.height];
  return (
    <span className={`tak-view ${className}`} style={{ '--ratio': `${w} / ${h}` }} {...rest}>
      <img src={image.src} width={image.width} height={image.height} alt={alt} loading="lazy" draggable="false" style={box && cropped(image, box)} />
      {children}
    </span>
  );
};

// A ring around one thing in a View of the same box.
export const Mark = ({ spot, box }) => <i className="tak-mark" style={ringed(spot, box)} />;

// A part of a picture that opens the whole one when it is pressed.
export const Look = ({ name, box, alt, className = '', children, ...rest }) => {
  const open = useViewer();
  const { src, width, height } = pic(name);
  return (
    <button
      type="button"
      className={`tak-look ${className}`}
      aria-label={`Enlarge: ${alt}`}
      aria-haspopup="dialog"
      onClick={() => open({ src, width, height, alt })}
      {...rest}
    >
      <View name={name} box={box} />
      {children}
    </button>
  );
};

// A picture to be taken around in. view: the part shown, as wide as [x, y, width]. ratio: the window's shape.
export const Zoom = ({ name, alt, view: [x, y, w], ratio, spot, className = '' }) => {
  const image = pic(name);
  const { width, height } = image;
  return (
    <span className={`tak-zoom ${className}`} style={{ '--ratio': ratio }}>
      <span style={{ transform: `scale(${width / w}) translate(${(-x / width) * 100}%, ${(-y / height) * 100}%)`, '--zoom': width / w }}>
        <img src={image.src} width={width} height={height} alt={alt} loading="lazy" draggable="false" />
        {spot && (
          <i
            className="tak-mark"
            key={spot.join()}
            style={{
              left: `${(spot[0] / width) * 100}%`,
              top: `${(spot[1] / height) * 100}%`,
              width: `${(spot[2] / width) * 100}%`,
              height: `${(spot[3] / height) * 100}%`
            }}
          />
        )}
      </span>
    </span>
  );
};

/* ---------- Dotted lines ---------- */

const BEND = 10;

// From the side of one box to the side of another, straight or with two rounded corners at x = turn.
const elbow = (x1, y1, x2, y2, turn) => {
  const way = Math.sign(x2 - x1);
  const down = Math.sign(y2 - y1);
  const r = Math.min(BEND, Math.abs(y2 - y1) / 2);
  if (r < 1) return `M${x1} ${y1}H${x2}`;
  return `M${x1} ${y1}H${turn - way * r}q${way * r} 0 ${way * r} ${down * r}V${y2 - down * r}q0 ${down * r} ${way * r} ${down * r}H${x2}`;
};

// Ties each thing with a data-from to the one with the same data-to, both inside `box`. The lines are drawn
// again when the box changes. on: the name of the line that is meant now.
export const Leads = ({ box, on }) => {
  const [lines, setLines] = useState([]);
  useEffect(() => {
    const el = box.current;
    const draw = () => {
      const { left, top } = el.getBoundingClientRect();
      const ends = [...el.querySelectorAll('[data-from]')].map(a => {
        const from = a.getBoundingClientRect();
        const to = el.querySelector(`[data-to="${a.dataset.from}"]`).getBoundingClientRect();
        const right = to.left >= from.right;
        return {
          id: a.dataset.from,
          right,
          x1: (right ? from.right : from.left) - left,
          y1: from.top + from.height / 2 - top,
          x2: (right ? to.left : to.right) - left,
          y2: to.top + to.height / 2 - top
        };
      });
      // Lines on one side turn at different places, the highest one last, so none of them cross.
      setLines(
        ends.map(e => {
          const side = ends.filter(o => o.right === e.right).sort((a, b) => a.y1 - b.y1);
          const edge = e.right ? Math.max(...side.map(o => o.x1)) : Math.min(...side.map(o => o.x1));
          const part = 1 - (side.indexOf(e) + 1) / (side.length + 1);
          return { id: e.id, d: elbow(e.x1, e.y1, e.x2, e.y2, edge + (e.x2 - edge) * part) };
        })
      );
    };
    const observer = new ResizeObserver(draw);
    observer.observe(el);
    return () => observer.disconnect();
  }, [box]);
  return (
    <svg className="tak-leads" aria-hidden="true">
      {lines.map(l => (
        <path key={l.id} d={l.d} data-on={flag(l.id === on)} />
      ))}
    </svg>
  );
};

/* ---------- Choosing ---------- */

// Things to pick one of, as tabs. Arrow keys move between them. The figure draws each one.
//   hovers: pointing at one picks it.
//   children: given an item and whether it is picked.
export const Tabs = ({ id, label, items, at, onPick, upright, hovers, className = '', children }) => {
  const ref = useRef(null);
  const last = items.length - 1;
  const onKeyDown = e => {
    const to = {
      ArrowRight: at + 1,
      ArrowLeft: at - 1,
      ArrowDown: at + 1,
      ArrowUp: at - 1,
      Home: 0,
      End: last
    }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    onPick(within(to, last));
    ref.current.querySelectorAll('[role="tab"]')[within(to, last)].focus();
  };
  // On phones the row is wider than the screen, so the picked one is brought in.
  useEffect(() => {
    const list = ref.current;
    if (list.scrollWidth <= list.clientWidth + 1) return;
    const tab = list.querySelectorAll('[role="tab"]')[at];
    list.scrollTo({ left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2, behavior: still() ? 'auto' : 'smooth' });
  }, [at]);
  return (
    <div
      ref={ref}
      className={`tak-tabs ${className}`}
      role="tablist"
      aria-label={label}
      aria-orientation={upright ? 'vertical' : undefined}
      style={{ '--n': items.length, '--at': at }}
      onKeyDown={onKeyDown}
    >
      {items.map((item, i) => (
        <button
          key={item.name || item.title || i}
          type="button"
          role="tab"
          id={`${id}-${i}`}
          aria-selected={i === at}
          aria-controls={`${id}-view`}
          tabIndex={i === at ? 0 : -1}
          style={{ '--i': i }}
          onClick={() => onPick(i)}
          onPointerEnter={hovers ? e => e.pointerType === 'mouse' && onPick(i) : undefined}
        >
          {children(item, i === at, i)}
        </button>
      ))}
    </div>
  );
};

// Where the picked one is shown.
export const Panel = ({ id, at, className = '', children, ...rest }) => (
  <div className={className} role="tabpanel" id={`${id}-view`} aria-labelledby={`${id}-${at}`} {...rest}>
    {children}
  </div>
);

// Two words with one of them on. words: [off, on].
export const Switch = ({ label, on, onChange, words }) => (
  <button type="button" className="tak-switch" role="switch" aria-checked={on} aria-label={label} onClick={() => onChange(!on)}>
    {words.map((w, i) => (
      <span key={w} data-on={flag(on === Boolean(i))}>
        {w}
      </span>
    ))}
  </button>
);

// Several of the things in a list can be on. Gives back [the numbers that are on, turn one, turn all off].
export const useTurned = (first = []) => {
  const [turned, setTurned] = useState(first);
  return [turned, i => setTurned(t => (t.includes(i) ? t.filter(n => n !== i) : [...t, i])), () => setTurned([])];
};

// A line to drag along, for things that aren't names. The figure draws where it is.
export const Drag = ({ label, value, said, onStart, onChange, ...rest }) => (
  <input
    type="range"
    className="tak-drag"
    value={value}
    aria-label={label}
    aria-valuetext={said}
    onPointerDown={onStart}
    onChange={e => {
      onStart?.();
      onChange(Number(e.target.value));
    }}
    {...rest}
  />
);
