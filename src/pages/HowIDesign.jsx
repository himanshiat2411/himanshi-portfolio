import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

import papersSheet from '../assets/takshila/research/papers-sheet.webp';
import { Shot, ViewerProvider } from '../components/Shot';
import './HowIDesign.css';

// "How I design", in depth: the steps behind the home page's loop drawing. What I do is on the left, what
// it looks like is on the right, and the line between them follows the scroll. A \u2060 after a dash
// keeps a range like 3–4 on one line.
const STEPS = [
  {
    key: 'problem',
    title: 'Start with the problem',
    lede: 'Before any screen, I write the problem statement. It answers two things:',
    points: [
      { k: 'What is the problem?', d: 'The pain, in one plain sentence. The solution I already have in mind can wait.' },
      { k: 'Who are we solving for?', d: 'The specific people who feel it, and the moment they feel it.' }
    ]
  },
  {
    key: 'research',
    title: 'Research, with AI',
    lede: 'I give AI my problem statement, written very clearly, and ask it to find the research that fits. From around 50 papers, I keep the ones that pass four checks:',
    criteria: [
      { v: '3–\u20604 yrs', d: 'Published in the last 3–\u20604 years' },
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
    image: { src: papersSheet, width: 1908, height: 721, alt: 'My research paper sheet: author, title, audience, objective, methodology and outcome for each paper' }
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
      { k: 'Broad directions', d: '3–\u20604 ideas, 5 at most. Enough to see the shape of the idea; more just repeats itself.' },
      { k: 'Refine', d: 'Take the strongest concept further, with more constraints.' },
      { k: 'Variations', d: 'Generate specific variations of the refined concept.' },
      { k: 'Stop and evaluate', d: 'Me, user testing or a stakeholder review. Then back into the loop.' }
    ]
  }
];

const Step = ({ step }) => (
  <li className="hd-step">
    <span className="hd-dot" aria-hidden="true" />
    <div className="hd-words">
      <h2>{step.title}</h2>
      <p>{step.lede}</p>
    </div>
    <div className="hd-made">
      {step.points && (
        <dl className="hd-rows">
          {step.points.map(p => (
            <div key={p.k}>
              <dt>{p.k}</dt>
              <dd>{p.d}</dd>
            </div>
          ))}
        </dl>
      )}

      {step.criteria && (
        <ul className="hd-checks">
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
          <Shot {...step.image} dense />
          <p className="hd-label" id="hd-columns">
            Columns in my research sheet
          </p>
          <ul className="hd-columns" aria-labelledby="hd-columns">
            {step.columns.map(c => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </>
      )}

      {step.questions && (
        <ol className="hd-rows">
          {step.questions.map(q => (
            <li key={q}>{q}</li>
          ))}
        </ol>
      )}

      {step.prompt && (
        <div className="hd-prompt">
          <p className="hd-label">My prompt</p>
          <dl>
            {step.prompt.map(p => (
              <div key={p.k}>
                <dt>{p.k}</dt>
                <dd>{p.d}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}

      {step.rounds && (
        <ol className="hd-rows hd-rounds">
          {step.rounds.map((r, i) => (
            <li key={r.k}>
              <span className="hd-label">Prompt {i + 1}</span>
              <div>
                <strong>{r.k}</strong>
                <p>{r.d}</p>
              </div>
            </li>
          ))}
        </ol>
      )}
    </div>
  </li>
);

const HowIDesign = () => {
  const track = useRef(null);

  useEffect(() => {
    const previous = document.title;
    document.title = 'How I design - Himanshi';
    return () => {
      document.title = previous;
    };
  }, []);

  // The line is drawn down to a point a little below the middle of the window. Near the end of the page that
  // point moves to the bottom edge, so the line always arrives. Steps it has passed are marked.
  useEffect(() => {
    const el = track.current;
    const line = el.querySelector('.hd-line');
    const dots = [...el.querySelectorAll('.hd-dot')];
    let frame = 0;
    const draw = () => {
      frame = 0;
      const { top, height } = line.getBoundingClientRect();
      const most = document.documentElement.scrollHeight - window.innerHeight;
      const tip = window.innerHeight * (0.6 + 0.4 * (window.scrollY / Math.max(1, most)) ** 4);
      const drawn = Math.min(1, Math.max(0, (tip - top) / height));
      el.style.setProperty('--drawn', drawn);
      el.toggleAttribute('data-arrived', drawn === 1);
      dots.forEach(dot => dot.toggleAttribute('data-passed', dot.getBoundingClientRect().top < tip));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const ro = new ResizeObserver(onScroll);
    ro.observe(el);
    draw();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      ro.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="hd">
      <ViewerProvider>
        <header className="container">
          <h1>How I actually design</h1>
          <p className="hd-intro">
            The loop on my home page, step by step: where I start, how I use AI, and where I stop to check the work.
          </p>
        </header>

        <div ref={track} className="hd-track container">
          <div className="hd-line" aria-hidden="true">
            <span className="hd-line-drawn" />
            <span className="hd-line-tip" />
          </div>
          <ol className="hd-steps">
            {STEPS.map(s => (
              <Step key={s.key} step={s} />
            ))}
          </ol>
          <div className="hd-end">
            <svg className="hd-turn" viewBox="0 0 48 48" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M1 0 C1 20 12 28 34 28 M27 21 L34 28 L27 35" />
            </svg>
            <button
              type="button"
              className="text-link hd-repeat"
              onClick={() =>
                window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
              }
            >
              Repeat
            </button>
            <Link className="text-link" to="/#process">
              Back home
            </Link>
          </div>
        </div>
      </ViewerProvider>
    </div>
  );
};

export default HowIDesign;
