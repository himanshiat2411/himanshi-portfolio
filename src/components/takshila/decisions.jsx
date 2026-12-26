import { useEffect, useRef, useState } from 'react';
import { Pin } from '../case/figures';
import { pictures, ringed } from '../case/images';
import { Shot } from '../case/Shot';
import './decisions.css';

// The figures the three decisions share: what we found, one choice at a time beside its screen, one slot
// through three seasons, and the screens as they are on takshila.co. Words are in src/content/takshila.js.
const pic = pictures('takshila');

/* ---------- What we found ---------- */

// Each decision opens with these. items: [{ found, source }]. figure: the few letters worth reading first,
// like a number.
export const Facts = ({ items }) => (
  <ul className="tl-facts" data-count={items.length}>
    {items.map(f => (
      <li key={f.found}>
        <p>
          {f.figure && <strong>{f.figure} </strong>}
          {f.found}
        </p>
        <p className="cs-small">{f.source}</p>
      </li>
    ))}
  </ul>
);

/* ---------- One choice at a time ---------- */

// A screen with one spot of it lit. view: the part of the picture to show, near: the part phones show.
const Lit = ({ image, view, spot, n, alt, near }) => (
  <div className="tl-lit" data-near={near ? '' : undefined}>
    <Shot {...image} box={view} alt={alt} />
    <span className="tl-spot" style={ringed(spot, view)}>
      <Pin n={n} />
    </span>
  </div>
);

// Large windows keep the frame in place while the page scrolls, and each stretch of scrolling brings the
// next choice in from the side. Small windows and reduced motion show them one under the other.
//   items: [{ title, text, why, cost, pic, view, near, spot, was: { pic, box, alt } }], boxes in the
//   picture's own pixels
export const Stage = ({ label, items }) => {
  const outer = useRef(null);
  const frame = useRef(null);
  const [step, setStep] = useState(0);
  const last = items.length - 1;

  useEffect(() => {
    let waiting = 0;
    const read = () => {
      waiting = 0;
      const box = outer.current.getBoundingClientRect();
      const travel = box.height - frame.current.offsetHeight;
      if (travel < 80) return;
      const top = parseFloat(getComputedStyle(frame.current).top) || 0;
      const done = (top - box.top) / travel;
      setStep(Math.max(0, Math.min(last, Math.floor(done * items.length))));
    };
    const onScroll = () => {
      if (!waiting) waiting = requestAnimationFrame(read);
    };
    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(waiting);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [items.length, last]);

  const go = i => {
    const box = outer.current.getBoundingClientRect();
    const travel = box.height - frame.current.offsetHeight;
    if (travel < 80) return;
    const top = parseFloat(getComputedStyle(frame.current).top) || 0;
    window.scrollTo({ top: window.scrollY + box.top - top + (travel * (i + 0.5)) / items.length, behavior: 'smooth' });
  };

  return (
    <div className="tl-stage" ref={outer} style={{ '--n': items.length }}>
      <div ref={frame}>
        <ol style={{ '--at': step }}>
          {items.map((s, i) => {
            const image = pic(s.pic);
            const view = s.view || [0, 0, image.width, image.height];
            return (
              <li key={s.title} data-on={i === step ? '' : undefined} onFocus={() => i !== step && go(i)}>
                <div>
                  <h4>{s.title}</h4>
                  <p>{s.text}</p>
                  <p>
                    <strong>Why</strong> {s.why}
                  </p>
                  {s.cost && (
                    <p>
                      <strong>Trade-off</strong> {s.cost}
                    </p>
                  )}
                  {s.was && (
                    <figure>
                      <Shot {...pic(s.was.pic)} box={s.was.box} alt={s.was.alt} />
                      <figcaption>Before</figcaption>
                    </figure>
                  )}
                </div>
                <div>
                  <Lit image={image} view={view} spot={s.spot} n={i + 1} alt={s.alt} />
                  <Lit image={image} view={s.near} spot={s.spot} n={i + 1} alt={s.alt} near />
                </div>
              </li>
            );
          })}
        </ol>
        <nav aria-label={label}>
          {items.map((s, i) => (
            <button key={s.title} type="button" aria-current={i === step ? 'step' : undefined} onClick={() => go(i)}>
              {i + 1}. {s.short || s.title}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
};

/* ---------- One slot, three seasons ---------- */

export const Seasons = ({ items }) => (
  <ol className="tl-seasons tl-loose">
    {items.map(s => (
      <li key={s.name}>
        <Shot {...pic(s.pic)} ratio="3 / 2" alt={s.alt} />
        <h4>{s.name}</h4>
        <p className="cs-small">{s.text}</p>
      </li>
    ))}
  </ol>
);

/* ---------- Live ---------- */

// Screens photographed on the real site. The first is the large one. items: [{ pic, name, text, alt, box }]
export const Live = ({ note, link, items }) => (
  <div className="tl-live">
    <p>
      <span>{note}</span>
      <a href={link.to} target="_blank" rel="noopener noreferrer">
        {link.label}
        <span className="cs-unseen"> (opens in a new tab)</span>
      </a>
    </p>
    <ul data-count={items.length}>
      {items.map((s, i) => {
        const image = pic(s.pic);
        return (
          <li key={s.name}>
            <Shot {...image} box={s.box} ratio={i ? '8 / 5' : undefined} alt={s.alt} />
            <h3>{s.name}</h3>
            <p className="cs-small">{s.text}</p>
          </li>
        );
      })}
    </ul>
  </div>
);

/* ---------- The old checkout and the new bag ---------- */

export const Pair = ({ items, note }) => (
  <div className="tl-pair">
    {items.map(s => (
      <figure key={s.name}>
        <Shot {...pic(s.pic)} alt={s.alt} />
        <figcaption>
          <strong>{s.name}</strong> {s.text}
        </figcaption>
      </figure>
    ))}
    <p className="cs-small">{note}</p>
  </div>
);
