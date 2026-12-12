import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

import papersSheet from '../assets/takshila/research/papers-sheet.webp';
import RevealText from '../components/RevealText';
import './HowIDesign.css';

// "How I design", in depth: the steps behind the home page's loop drawing. A line draws down the page as
// you scroll, and each step sits on alternating sides of it (right, then left).
const STEPS = [
  {
    key: 'problem',
    title: 'Start with the problem',
    lede: 'Before any screen, I write the problem statement. It answers two things:',
    points: [
      { k: 'What is the problem?', d: 'The pain, in one plain sentence, not the solution I already have in mind.' },
      { k: 'Who are we solving for?', d: 'The specific people who feel it, and the moment they feel it.' }
    ]
  },
  {
    key: 'research',
    title: 'Research, with AI',
    lede: 'I give AI my problem statement, written very clearly, and ask it to find the research that fits. From around 50 papers, I keep the ones that pass four checks:',
    criteria: [
      { v: '3–4 yrs', d: 'Published in the last 3–4 years' },
      { v: '20+', d: 'Real users took part in the study' },
      { v: '20–30', d: 'Other papers cite it' },
      { v: 'Rigorous', d: 'A clear, well-run method' }
    ]
  },
  {
    key: 'insights',
    title: 'Turn papers into insights',
    lede: 'I read every abstract myself. When one fits, AI gives me a brief: what they did and what they propose. I log each paper in one sheet, so I can compare them side by side.',
    columns: ['Author', 'Target audience', 'Critical insight', 'Methodology', 'Number of users', 'Results'],
    image: { src: papersSheet, alt: 'My research paper sheet: author, title, audience, objective, methodology and outcome for each paper' }
  },
  {
    key: 'check',
    title: 'Three questions before AI',
    lede: 'At every step, before I ask AI for anything, I check:',
    questions: [
      'Do I understand the problem I am solving?',
      'Do I know who I am designing for, and why?',
      'Am I using AI to enhance my thinking, or to replace it?'
    ]
  },
  {
    key: 'explore',
    title: 'Explore, with AI',
    lede: 'Every prompt I write carries four things:',
    prompt: [
      { k: 'User context', d: 'Who I am designing for.' },
      { k: 'Intent', d: 'What problem this solves.' },
      { k: 'Constraints', d: 'Platform, accessibility and brand requirements.' },
      { k: 'Success metrics', d: 'How I will know it works.' }
    ]
  },
  {
    key: 'iterate',
    title: 'Iterate, then stop and evaluate',
    lede: 'Then the rounds, each with a job:',
    rounds: [
      { k: 'Broad directions', d: '3–4 ideas, 5 at most. Enough to see the shape of the idea; more just repeats itself.' },
      { k: 'Refine', d: 'Take the strongest concept further, with more constraints.' },
      { k: 'Variations', d: 'Generate specific variations of the refined concept.' },
      { k: 'Stop and evaluate', d: 'Me, user testing or a stakeholder review. Then back into the loop.' }
    ]
  }
];

const Step = ({ step, index }) => {
  const card = useRef(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  useEffect(() => {
    const el = card.current;
    if (!el) return undefined;
    const ro = new ResizeObserver(() => setSize({ w: Math.round(el.offsetWidth), h: Math.round(el.offsetHeight) }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -20% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <li ref={ref} className={`hd-step ${index % 2 === 0 ? 'is-right' : 'is-left'}${seen ? ' is-seen' : ''}`}>
      <span className="hd-dot" aria-hidden="true" />
      <div className="hd-card" ref={card}>
        <span className="hd-spec" aria-hidden="true">
          <i className="hd-h tl" /><i className="hd-h tr" /><i className="hd-h bl" /><i className="hd-h br" />
          <span className="hd-pad hd-pad-top">24</span>
          <span className="hd-pad hd-pad-left">28</span>
          <span className="hd-size">{size.w} × {size.h}</span>
          <span className="hd-name">Step / 0{index + 1}</span>
        </span>
        <span className="hd-n">0{index + 1}</span>
        <RevealText as="h2" text={step.title} />
        <RevealText as="p" className="hd-lede" text={step.lede} delay={0.15} step={0.012} />

        {step.points && (
          <dl className="hd-points">
            {step.points.map(p => (
              <div key={p.k}>
                <dt>{p.k}</dt>
                <dd>{p.d}</dd>
              </div>
            ))}
          </dl>
        )}

        {step.criteria && (
          <ul className="hd-criteria">
            {step.criteria.map(c => (
              <li key={c.d}>
                <strong>{c.v}</strong>
                <span>{c.d}</span>
              </li>
            ))}
          </ul>
        )}

        {step.columns && (
          <>
            <ul className="hd-tags" aria-label="Columns in my research sheet">
              {step.columns.map(c => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <figure className="hd-sheet">
              <img src={step.image.src} alt={step.image.alt} loading="lazy" />
            </figure>
          </>
        )}

        {step.questions && (
          <ol className="hd-questions">
            {step.questions.map(q => (
              <li key={q}>{q}</li>
            ))}
          </ol>
        )}

        {step.prompt && (
          <div className="hd-prompt">
            <span className="hd-prompt-label">My prompt</span>
            {step.prompt.map(p => (
              <p key={p.k}>
                <b>{p.k}</b>
                {p.d}
              </p>
            ))}
          </div>
        )}

        {step.rounds && (
          <ol className="hd-rounds">
            {step.rounds.map((r, i) => (
              <li key={r.k}>
                <span>Prompt {i + 1}</span>
                <strong>{r.k}</strong>
                <p>{r.d}</p>
              </li>
            ))}
          </ol>
        )}
      </div>
    </li>
  );
};

const HowIDesign = () => {
  const track = useRef(null);
  const [progress, setProgress] = useState(0);
  const [lineH, setLineH] = useState(1000);

  useEffect(() => {
    const el = track.current;
    if (!el) return undefined;
    const ro = new ResizeObserver(() => setLineH(Math.max(1, el.offsetHeight - 60)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    document.title = 'How I design - Himanshi';
  }, []);

  // The line's length follows the scroll: it reaches each step as the step comes into view.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = track.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const p = (window.innerHeight * 0.65 - r.top) / r.height;
      setProgress(Math.min(1, Math.max(0, p)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="hd">
      <header className="hd-hero container">
        <Link className="hd-back" to="/#process">
          ← Back home
        </Link>
        <p className="hd-label">Process</p>
        <h1>
          <RevealText text="How I" /> <em><RevealText text="actually" delay={0.1} /></em> <RevealText text="design" delay={0.15} />
        </h1>
        <RevealText
          as="p"
          className="hd-intro"
          delay={0.3}
          step={0.015}
          text="The loop on my home page, step by step: where I start, how I use AI, and where I stop to check the work."
        />
      </header>

      <div className="hd-track container" ref={track}>
        <div className="hd-line" aria-hidden="true">
          <span className="hd-line-draw" style={{ transform: `scaleY(${progress})` }} />
          <span className="hd-cursor" style={{ top: `${progress * lineH}px` }} />
        </div>
        <ol className="hd-steps">
          {STEPS.map((s, i) => (
            <Step key={s.key} step={s} index={i} />
          ))}
        </ol>
        <button
          type="button"
          className={`hd-repeat${progress > 0.97 ? ' is-seen' : ''}`}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          Repeat <span aria-hidden="true">↺</span>
        </button>
      </div>
    </div>
  );
};

export default HowIDesign;
