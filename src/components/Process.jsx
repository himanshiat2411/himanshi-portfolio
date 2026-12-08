import { useEffect, useMemo, useRef, useState } from 'react';

import './Process.css';

// Node positions in the 1200 × 440 drawing.
const MID = 220;
const N = {
  problem: { x: 90, y: 110 },
  research: { x: 90, y: 330 },
  insights: { x: 360, y: MID },
  explore: { x: 610, y: MID },
  test: { x: 800, y: MID },
  repeat: { x: 1110, y: MID },
};

// Small seeded random, so the hand-drawn tangle looks the same on every visit.
const rng = (seed) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};

// The Explore ⇄ Test tangle: many loops arcing above and below, between and around the two words.
const makeLoops = () => {
  const r = rng(42);
  const ends = [N.explore.x - 10, N.explore.x + 30, N.test.x - 30, N.test.x + 10];
  const loops = [];
  for (let i = 0; i < 34; i += 1) {
    const up = i % 2 === 0 ? -1 : 1;
    const sx = ends[Math.floor(r() * 4)] + (r() - 0.5) * 30;
    const ex = ends[Math.floor(r() * 4)] + (r() - 0.5) * 30;
    const sy = MID + up * (14 + r() * 8);
    const ey = MID + up * (14 + r() * 8);
    const h = 50 + r() * 130;
    const spread = 80 + r() * 170;
    const dir = sx < ex ? 1 : -1;
    const c1x = sx - dir * spread;
    const c2x = ex + dir * spread;
    loops.push(
      `M${sx.toFixed(1)},${sy.toFixed(1)} C${c1x.toFixed(1)},${(sy + up * h).toFixed(1)} ${c2x.toFixed(1)},${(ey + up * h).toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)}`,
    );
  }
  return loops;
};

const STEPS = [
  { n: '01', t: 'Problem', d: 'Start with the problem, not the solution.' },
  { n: '02', t: 'Research', d: 'Who the people are, what they do today and where it hurts.' },
  { n: '03', t: 'Insights', d: 'Combine what I learn into a few clear insights.' },
  { n: '04', t: 'Explore', d: 'Explore and iterate, often with AI, to get to ideas fast.' },
  { n: '05', t: 'Test', d: 'Put it in front of people and see what breaks.' },
  { n: '06', t: 'Repeat', d: 'Loop back until it actually works.' },
];

const Process = () => {
  const ref = useRef(null);
  const [drawn, setDrawn] = useState(false);
  const loops = useMemo(makeLoops, []);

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
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="process" id="process" ref={ref}>
      <div className="container">
        <h2 className="process-heading">How I design</h2>
        <p className="process-lede">
          Before diving into my work, here’s how I usually design. It’s never a straight line - most of the time is
          spent <em>looping</em>.
        </p>

        <div className={`process-draw${drawn ? ' is-drawn' : ''}`}>
          <svg viewBox="0 0 1200 440" role="img" aria-labelledby="process-title">
            <title id="process-title">
              Problem and Research lead to Insights, which lead into a tangle of loops between Explore and Test, which
              then leads to Repeat.
            </title>
            <defs>
              <marker id="pr-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                <path d="M1,1 L8,5 L1,9" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </marker>
            </defs>

            {/* Inputs → Insights */}
            <g className="pr-lines">
              <path style={{ '--i': 0 }} d="M150,112 C250,110 300,140 320,188" markerEnd="url(#pr-arrow)" />
              <path style={{ '--i': 1 }} d="M160,332 C260,334 300,300 320,252" markerEnd="url(#pr-arrow)" />
              <path style={{ '--i': 2 }} d="M425,214 C480,196 520,200 560,214" markerEnd="url(#pr-arrow)" />
              <path style={{ '--i': 14 }} d="M850,214 C920,190 990,190 1050,214" markerEnd="url(#pr-arrow)" />
            </g>

            {/* The tangle */}
            <g className="pr-loops">
              {loops.map((d, i) => (
                <path key={d} d={d} style={{ '--i': 3 + i * 0.3 }} className={i % 7 === 0 ? 'is-accent' : undefined} />
              ))}
            </g>

            <g className="pr-labels">
              <text x={N.problem.x} y={N.problem.y + 6}>PROBLEM</text>
              <text x={N.research.x} y={N.research.y + 6}>RESEARCH</text>
              <text x={N.insights.x + 20} y={N.insights.y + 6}>INSIGHTS</text>
              <text x={N.explore.x} y={N.explore.y + 6} className="is-core">EXPLORE</text>
              <text x={N.explore.x} y={N.explore.y + 28} className="pr-note">with AI</text>
              <text x={(N.explore.x + N.test.x) / 2} y={N.explore.y + 5} className="pr-swap">⇄</text>
              <text x={N.test.x} y={N.test.y + 6} className="is-core">TEST</text>
              <text x={N.repeat.x} y={N.repeat.y + 6} className="is-end">REPEAT ↺</text>
            </g>
          </svg>
        </div>

        <ol className="process-steps">
          {STEPS.map((s) => (
            <li key={s.n}>
              <span className="process-n">{s.n}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Process;
