import { useEffect, useMemo, useRef, useState } from 'react';

import { Name } from './parts';
import './Process.css';

// A project's process, drawn by hand: the stages in a row joined by loose arrows, and a tangle of arcs over
// them where the work went back. It draws itself as the reader gets to it.
const NARROW = '(max-width: 720px)';

// Always the same "random" numbers, so the drawing never changes between visits.
const random = seed => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};
const f = n => n.toFixed(1);

const drawWide = (stages, loops) => {
  const r = random(7 + stages.length * 13);
  const [left, right, y] = [110, 1090, 290];
  const xs = stages.map((_, i) => left + (i * (right - left)) / (stages.length - 1));
  const half = i => stages[i].name.length * 6.2 + 14;

  const links = xs.slice(0, -1).map((x, i) => {
    const a = x + half(i);
    const b = xs[i + 1] - half(i + 1);
    const w = (r() - 0.5) * 26;
    return `M${f(a)},${y - 6} C${f(a + (b - a) * 0.35)},${f(y - 6 + w)} ${f(a + (b - a) * 0.65)},${f(y - 6 - w)} ${f(b)},${y - 6}`;
  });

  let highest = 0;
  const arcs = loops.flatMap(({ from, to, planned }) => {
    // Rounds inside one stage: a knot of small loops above and below its name.
    if (from === to)
      return Array.from({ length: 18 }, (_, i) => {
        const up = i % 2 ? 1 : -1;
        const a = xs[from] - 24 + r() * 48;
        const b = xs[from] - 24 + r() * 48;
        const h = 50 + r() * 90;
        const w = 50 + r() * 100;
        return { d: `M${f(a)},${y + up * 22} C${f(a - w)},${f(y + up * (22 + h))} ${f(b + w)},${f(y + up * (22 + h))} ${f(b)},${y + up * 22}`, lead: i % 6 === 0 };
      });
    // Going back: several arcs from the later stage over to the earlier one.
    return Array.from({ length: planned ? 2 : 7 }, (_, i) => {
      const a = xs[from] + (r() - 0.5) * 34;
      const b = xs[to] + (r() - 0.5) * 34;
      const h = Math.min(70 + Math.abs(xs[from] - xs[to]) * 0.18 + r() * 60, 306);
      const w = r() * 50;
      highest = Math.max(highest, h);
      return { d: `M${f(a)},${y - 24} C${f(a + w)},${f(y - 24 - h)} ${f(b - w)},${f(y - 24 - h)} ${f(b)},${y - 24}`, lead: i === 0, back: i === 0, planned };
    });
  });

  const top = Math.max(0, y - 24 - Math.max(highest * 0.75, 110) - 12);
  const bottom = loops.some(l => l.from === l.to) ? 420 : 324;
  return { box: `0 ${f(top)} 1200 ${f(bottom - top)}`, spots: xs.map(x => [x, y]), links, arcs };
};

// Phones: the same story from top to bottom, with the arcs going out to the right.
const drawTall = (stages, loops) => {
  const r = random(11 + stages.length * 13);
  const [width, x, gap] = [340, 76, 96];
  const ys = stages.map((_, i) => 32 + i * gap);
  const edge = i => x + stages[i].name.length * 4.6 + 12;

  const links = ys.slice(0, -1).map(y => {
    const w = (r() - 0.5) * 22;
    return `M${x},${y + 16} C${f(x + w)},${y + 40} ${f(x - w)},${y + gap - 40} ${x},${y + gap - 22}`;
  });

  const arcs = loops.flatMap(({ from, to, planned }) => {
    const a = ys[from] - 6;
    const x0 = edge(from);
    if (from === to)
      return Array.from({ length: 12 }, (_, i) => {
        const sy = a - 8 + r() * 20;
        const ey = a - 8 + r() * 20;
        const out = 40 + r() * 70;
        const h = 20 + r() * 35;
        return { d: `M${f(x0)},${f(sy)} C${f(x0 + out)},${f(sy - h)} ${f(x0 + out)},${f(ey + h)} ${f(x0)},${f(ey)}`, lead: i % 6 === 0 };
      });
    const x1 = edge(to);
    return Array.from({ length: planned ? 2 : 6 }, (_, i) => {
      const out = Math.min(60 + Math.abs(ys[from] - ys[to]) * 0.3 + r() * 40, (width - Math.max(x0, x1)) * 1.25);
      const sa = a + (r() - 0.5) * 12;
      const eb = ys[to] - 6 + (r() - 0.5) * 12;
      return { d: `M${f(x0)},${f(sa)} C${f(x0 + out)},${f(sa)} ${f(x1 + out)},${f(eb)} ${f(x1)},${f(eb)}`, lead: i === 0, back: i === 0, planned };
    });
  });

  return { box: `0 0 ${width} ${ys.at(-1) + 32}`, spots: ys.map(y => [x, y]), links, arcs, tall: true };
};

const useNarrow = () => {
  const [narrow, setNarrow] = useState(() => window.matchMedia(NARROW).matches);
  useEffect(() => {
    const query = window.matchMedia(NARROW);
    const change = () => setNarrow(query.matches);
    query.addEventListener('change', change);
    return () => query.removeEventListener('change', change);
  }, []);
  return narrow;
};

// stages: [{ name, text }]. loops: [{ from, to }], stages counted from 0. A loop with `planned` hasn't
// happened yet, so its line is dotted.
export const Process = ({ stages, loops }) => {
  const ref = useRef(null);
  const [drawn, setDrawn] = useState(false);
  const narrow = useNarrow();
  const { box, spots, links, arcs, tall } = useMemo(() => (narrow ? drawTall : drawWide)(stages, loops), [narrow, stages, loops]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setDrawn(true);
        observer.disconnect();
      },
      { threshold: 0.3 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="cs-figure cs-process">
      <svg ref={ref} viewBox={box} data-tall={tall ? '' : undefined} data-drawn={drawn ? '' : undefined} aria-hidden="true">
        <defs>
          <marker id="process-tip" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M1,1 L8,5 L1,9" />
          </marker>
        </defs>
        {links.map((d, i) => (
          <path key={d} d={d} style={{ '--i': i * 2 }} markerEnd="url(#process-tip)" />
        ))}
        {arcs.map((a, i) => (
          <path
            key={a.d}
            d={a.d}
            className="cs-process-arc"
            data-lead={a.lead ? '' : undefined}
            data-planned={a.planned ? '' : undefined}
            style={{ '--i': 3 + i * 0.12 }}
            markerEnd={a.back ? 'url(#process-tip)' : undefined}
          />
        ))}
        {stages.map((s, i) => (
          <text key={s.name} x={spots[i][0]} y={spots[i][1] + 2}>
            {s.name}
          </text>
        ))}
      </svg>
      {loops.some(l => l.planned) && <p className="cs-small cs-process-key">Dotted: planned, not done yet</p>}
      <ol style={{ '--n': stages.length }}>
        {stages.map((s, i) => (
          <li key={s.name}>
            <span className="cs-small">{i + 1}</span>
            <Name>{s.name}</Name>
            <p className="cs-small">{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
};
