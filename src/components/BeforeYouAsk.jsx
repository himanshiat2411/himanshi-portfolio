import RevealText from './RevealText';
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
    a: 'Engineering taught me to think in systems and data, and I still design that way. My design journey started as Vice President of the Fine Arts Club, where I got into graphic design and then UI/UX.'
  },
  {
    q: 'Have you worked on a real product?',
    a: 'Six months at Takshila, an AI jewellery marketplace: 15 JTBD interviews, 11 flows audited and 2 PRDs for the next version.'
  },
  {
    q: 'Who should not hire you?',
    a: 'If you want someone to just push pixels without asking why, I’m not your person. I’ll question the brief, ask for the research and push back when something won’t work for users.'
  }
];

const BeforeYouAsk = () => (
  <section className="bya" id="before-you-ask">
    <div className="container bya-inner">
      <h2 className="bya-title">
        <RevealText text="Before" />
        <RevealText text="you" delay={0.1} />
        <RevealText text="ask…" delay={0.2} />
      </h2>
      <ol className="bya-list">
        {QA.map((item, i) => (
          <li key={item.q}>
            <span className="bya-n">0{i + 1}</span>
            <RevealText as="h3" text={item.q} />
            <RevealText as="p" text={item.a} delay={0.15} step={0.012} />
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default BeforeYouAsk;
