import { useState } from 'react';

import { RESEARCH } from '../../../content/earnings-desk';
import { flag, Look, Panel, Part, Tabs, Ticks } from './base';

const { tools, mistakes, findings, question } = RESEARCH;

/* ---------- Four tools ---------- */

// Where each idea ended up in my app, and where each gap was filled.
const VIEWS = {
  bloomberg: [
    { name: 'board', box: [884, 366, 440, 234] },
    { name: 'board', box: [1455, 366, 505, 269] }
  ],
  alphasense: [
    { name: 'desk', box: [376, 398, 1600, 852] },
    { name: 'verified', box: [700, 546, 580, 309] }
  ],
  daloopa: [
    { name: 'numbers', box: [1310, 590, 640, 340] },
    { name: 'views', box: [396, 570, 480, 255] }
  ],
  hebbia: [
    { name: 'overview', box: [1310, 724, 660, 350] },
    { name: 'publish', box: [396, 640, 660, 351] }
  ]
};

const Tools = () => {
  const [at, setAt] = useState(0);
  const tool = tools.items[at];
  return (
    <Part data={RESEARCH.first}>
      <Tabs id="tools" label={RESEARCH.first.name} items={tools.items} at={at} onPick={setAt} hovers className="desk-tools">
        {t => t.name}
      </Tabs>
      <Panel id="tools" at={at} className="desk-pair" key={tool.id}>
        {['has', 'lacks'].map((side, i) => (
          <figure key={side}>
            <Look {...VIEWS[tool.id][i]} alt={tool[side]} />
            <figcaption>
              <small>{tools[side]}</small>
              <b>{tool[side]}</b>
            </figcaption>
          </figure>
        ))}
      </Panel>
    </Part>
  );
};

/* ---------- How often the AI is wrong ---------- */

const Mistakes = () => (
  <Part data={mistakes}>
    <dl className="desk-scores">
      {mistakes.scores.map(s => (
        <div key={s.name}>
          <dt>{s.name}</dt>
          <dd>
            <Ticks n={100} lit={s.of100} />
            {s.show}
          </dd>
        </div>
      ))}
    </dl>
    <p className="desk-small">
      {mistakes.chartLabel}. {mistakes.note}
    </p>
  </Part>
);

/* ---------- Five papers ---------- */

// What each paper changed, on the screen where it did.
const CHANGED = {
  tables: { name: 'numbers', box: [396, 456, 874, 330] },
  filings: { name: 'overview', box: [1316, 728, 650, 245] },
  think: { name: 'correct', box: [396, 920, 874, 330] },
  trust: { name: 'overview', box: [396, 478, 900, 340] },
  show: { name: 'numbers', box: [396, 740, 874, 330] }
};

// Five sheets on a pile. The one that is picked lies open, the others show their first line.
const Papers = () => {
  const [at, setAt] = useState(0);
  return (
    <Part data={findings}>
      <ul className="desk-papers">
        {findings.items.map((f, i) => (
          <li key={f.id} data-open={flag(i === at)} style={{ '--i': i, '--after': i > at ? 1 : 0 }}>
            <button type="button" aria-expanded={i === at} onClick={() => setAt(i)}>
              <b>{f.paper}</b>
              <span>{f.year}</span>
            </button>
            <div aria-hidden={i !== at}>
              <p>{f.title}</p>
              <figure>
                <Look {...CHANGED[f.id]} alt={f.text} tabIndex={i === at ? undefined : -1} />
                <figcaption>
                  <small>{findings.so}</small> {f.text}
                </figcaption>
              </figure>
            </div>
          </li>
        ))}
      </ul>
    </Part>
  );
};

const Question = () => (
  <Part data={question}>
    <div className="desk-question">
      <p>
        <s>{question.no}</s>
      </p>
      <p>
        <mark data-on="">{question.yes}</mark>
      </p>
    </div>
  </Part>
);

const Research = () => (
  <>
    <Tools />
    <Mistakes />
    <Papers />
    <Question />
  </>
);

export default Research;
