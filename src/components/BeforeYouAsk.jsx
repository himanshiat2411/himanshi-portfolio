import { useId, useState } from 'react';

import './BeforeYouAsk.css';

// "Before you ask": the questions people usually ask me, answered up front. Every answer is drawn
// from my real work and background on this site.
const QA = [
  {
    q: 'What do you actually do?',
    a: 'I’m a product designer and UX researcher. I start with the problem and the research, and only then open Figma.'
  },
  {
    q: 'Chemical engineering to design?',
    a: 'Engineering taught me to think in systems and data, and I still design that way. I started designing as Vice President of the Fine Arts Club, where I got into graphic design and then UI/UX.'
  },
  {
    q: 'Have you worked on a real product?',
    a: 'May to December 2026 at Takshila, an AI jewelry marketplace: 15 JTBD interviews, 11 flows audited and 2 PRDs for the next version.'
  },
  {
    q: 'Who should not hire you?',
    a: 'If you want someone to just push pixels without asking why, I’m not your person. I’ll question the brief, ask for the research and push back when something won’t work for users.'
  }
];

// A question that opens to its answer. Each one opens on its own, so nothing above it moves while you read.
const Question = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <li data-open={open ? '' : undefined}>
      <h3>
        <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
          {q}
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
            <path d="M5 12h14" />
            <path className="bya-upright" d="M12 5v14" />
          </svg>
        </button>
      </h3>
      <div className="bya-answer" id={id}>
        <p>{a}</p>
      </div>
    </li>
  );
};

const BeforeYouAsk = () => (
  <section className="bya" id="before-you-ask">
    <div className="container bya-inner">
      <h2 className="section-heading">
        Before you <em>ask</em>
      </h2>
      <ul>
        {QA.map(item => (
          <Question key={item.q} {...item} />
        ))}
      </ul>
    </div>
  </section>
);

export default BeforeYouAsk;
