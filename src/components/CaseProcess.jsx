import { useEffect, useMemo, useRef, useState } from 'react';

import './Process.css';
import './CaseProcess.css';

// Hand-drawn process for a case study: stages in a row, joined by loose arrows,
// with the real loop-backs drawn as a tangle of arcs over the stages they connect.
const W = 1200;
const H = 440;
const MID = 290;
const X0 = 110;
const X1 = 1090;

const rng = (seed) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};

const f = (n) => n.toFixed(1);

const draw = (stages, loops) => {
  const r = rng(7 + stages.length * 13);
  const step = (X1 - X0) / (stages.length - 1);
  const xs = stages.map((_, i) => X0 + i * step);
  const at = (name) => xs[stages.findIndex((s) => s.k === name)];

  // Forward arrows between neighbouring stages, with a little wobble.
  const links = xs.slice(0, -1).map((x, i) => {
    const half = (k) => k.length * 6.2 + 14;
    const sx = x + half(stages[i].k);
    const ex = xs[i + 1] - half(stages[i + 1].k);
    const w = (r() - 0.5) * 26;
    return `M${f(sx)},${MID - 6} C${f(sx + (ex - sx) * 0.35)},${f(MID - 6 + w)} ${f(sx + (ex - sx) * 0.65)},${f(MID - 6 - w)} ${f(ex)},${MID - 6}`;
  });

  const arcs = [];
  loops.forEach((l, li) => {
    const a = at(l.from);
    const b = at(l.to);
    if (a === undefined || b === undefined) return;
    if (a === b) {
      // Iterating inside one stage: a knot of small loops above and below the word.
      for (let i = 0; i < 18; i += 1) {
        const up = i % 2 === 0 ? -1 : 1;
        const sx = a - 24 + r() * 48;
        const ex = a - 24 + r() * 48;
        const sy = MID + up * 22;
        const h = 50 + r() * 90;
        const sp = 50 + r() * 100;
        arcs.push({ d: `M${f(sx)},${sy} C${f(sx - sp)},${f(sy + up * h)} ${f(ex + sp)},${f(sy + up * h)} ${f(ex)},${sy}`, accent: i % 6 === 0, li });
      }
      return;
    }
    // Going back: several arcs from the later stage over to the earlier one.
    const span = Math.abs(a - b);
    for (let i = 0; i < 7; i += 1) {
      const sx = a + (r() - 0.5) * 34;
      const ex = b + (r() - 0.5) * 34;
      const h = Math.min(70 + span * 0.18 + r() * 60, (MID - 60) / 0.75);
      const sp = r() * 50;
      arcs.push({
        d: `M${f(sx)},${MID - 24} C${f(sx + sp)},${f(MID - 24 - h)} ${f(ex - sp)},${f(MID - 24 - h)} ${f(ex)},${MID - 24}`,
        accent: i === 0,
        back: i === 0,
        li,
      });
    }
  });

  return { w: W, h: H, pos: xs.map((x) => [x, MID]), links, arcs };
};

// Phones: the same story top to bottom, with the loop-backs arcing out to the right.
const drawV = (stages, loops) => {
  const r = rng(11 + stages.length * 13);
  const VW = 400;
  const LX = 120;
  const GAP = 104;
  const ys = stages.map((_, i) => 50 + i * GAP);
  const VH = ys[ys.length - 1] + 50;
  const at = (name) => ys[stages.findIndex((s) => s.k === name)];
  const edge = (k) => LX + k.length * 4.9 + 12;

  const links = ys.slice(0, -1).map((y, i) => {
    const w = (r() - 0.5) * 22;
    return `M${LX},${y + 16} C${f(LX + w)},${f(y + 40)} ${f(LX - w)},${f(y + GAP - 40)} ${LX},${y + GAP - 22}`;
  });

  const arcs = [];
  loops.forEach((l) => {
    const a = at(l.from);
    const b = at(l.to);
    if (a === undefined || b === undefined) return;
    const k = l.from;
    const x0 = edge(k);
    if (a === b) {
      for (let i = 0; i < 12; i += 1) {
        const sy = a - 14 + r() * 20;
        const ey = a - 14 + r() * 20;
        const out = 40 + r() * 70;
        const sp = 20 + r() * 35;
        arcs.push({ d: `M${f(x0)},${f(sy)} C${f(x0 + out)},${f(sy - sp)} ${f(x0 + out)},${f(ey + sp)} ${f(x0)},${f(ey)}`, accent: i % 6 === 0 });
      }
      return;
    }
    const x1 = edge(l.to);
    const span = Math.abs(a - b);
    for (let i = 0; i < 6; i += 1) {
      const out = Math.min(60 + span * 0.3 + r() * 40, VW - Math.max(x0, x1) + 60);
      const sa = a - 6 + (r() - 0.5) * 12;
      const eb = b - 6 + (r() - 0.5) * 12;
      arcs.push({ d: `M${f(x0)},${f(sa)} C${f(x0 + out)},${f(sa)} ${f(x1 + out)},${f(eb)} ${f(x1)},${f(eb)}`, accent: i === 0, back: i === 0 });
    }
  });

  return { w: VW, h: VH, pos: ys.map((y) => [LX, y]), links, arcs, vertical: true };
};

const useNarrow = () => {
  const q = '(max-width: 640px)';
  const [narrow, setNarrow] = useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches);
  useEffect(() => {
    const m = window.matchMedia(q);
    const on = () => setNarrow(m.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  return narrow;
};

const CaseProcess = ({ id, label = 'Process', title, intro, stages, loops, note }) => {
  const ref = useRef(null);
  const [drawn, setDrawn] = useState(false);
  const narrow = useNarrow();
  const { w, h, pos, links, arcs, vertical } = useMemo(() => (narrow ? drawV : draw)(stages, loops), [narrow, stages, loops]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const last = stages.length - 1;

  return (
    <section className="cp" id={id} ref={ref}>
      <p className="cp-label">{label}</p>
      <h2 className="cp-title">{title}</h2>
      {intro && <p className="cp-intro">{intro}</p>}

      <div className={`process-draw cp-draw${vertical ? ' is-vertical' : ''}${drawn ? ' is-drawn' : ''}`}>
        <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={`${stages.map((s) => s.k).join(', then ')}. ${loops.length} places where the work looped back.`}>
          <defs>
            <marker id={`${id}-arrow`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M1,1 L8,5 L1,9" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </marker>
          </defs>

          <g className="pr-lines">
            {links.map((d, i) => (
              <path key={d} d={d} style={{ '--i': i * 2 }} markerEnd={`url(#${id}-arrow)`} />
            ))}
          </g>

          <g className="pr-loops">
            {arcs.map((a, i) => (
              <path
                key={a.d}
                d={a.d}
                style={{ '--i': 3 + i * 0.12 }}
                className={a.accent ? 'is-accent' : undefined}
                markerEnd={a.back ? `url(#${id}-arrow)` : undefined}
              />
            ))}
          </g>

          <g className="pr-labels">
            {stages.map((s, i) => (
              <text key={s.k} x={pos[i][0]} y={pos[i][1] + 6} className={i === last ? 'is-end' : 'is-core'}>
                {s.k.toUpperCase()}
              </text>
            ))}
            {note && (
              <text x={(pos[note.at] ?? pos[0])[0]} y={(pos[note.at] ?? pos[0])[1] + 30} className="pr-note">
                {note.text}
              </text>
            )}
          </g>
        </svg>
      </div>

      <ol className="process-steps cp-steps" style={{ '--n': stages.length }}>
        {stages.map((s, i) => (
          <li key={s.k}>
            <span className="process-n">0{i + 1}</span>
            <h3>{s.k}</h3>
            <p>{s.d}</p>
          </li>
        ))}
      </ol>

    </section>
  );
};

export default CaseProcess;
