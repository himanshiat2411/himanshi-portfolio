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

  return { xs, links, arcs };
};

const CaseProcess = ({ id, label = 'Process', title, intro, stages, loops, note }) => {
  const ref = useRef(null);
  const [drawn, setDrawn] = useState(false);
  const { xs, links, arcs } = useMemo(() => draw(stages, loops), [stages, loops]);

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

      <div className={`process-draw cp-draw${drawn ? ' is-drawn' : ''}`}>
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${stages.map((s) => s.k).join(', then ')}. ${loops.length} places where the work looped back.`}>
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
              <text key={s.k} x={xs[i]} y={MID + 6} className={i === last ? 'is-end' : 'is-core'}>
                {s.k.toUpperCase()}
              </text>
            ))}
            {note && (
              <text x={xs[note.at] ?? xs[0]} y={MID + 34} className="pr-note">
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
