import { Fragment } from 'react';

import { PROCESS } from '../../../content/earnings-desk';
import { flag, Part } from './base';

const { stages, rounds, critique } = PROCESS;

// One line through every round of the drawing, turning back wherever a round starts at an earlier stage.
const Rounds = () => (
  <Part data={PROCESS.first}>
    <div className="desk-rounds">
      <ol>
        {stages.map(s => (
          <li key={s.name}>
            <h4>{s.name}</h4>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
      <div>
        {rounds.map((r, i) => {
          const from = r.stops[0];
          return (
            <Fragment key={r.name}>
              {i > 0 && <i className="desk-turn" data-planned={flag(r.planned)} style={{ '--from': from, '--to': rounds[i - 1].stops.at(-1), '--row': i - 1 }} />}
              <p data-planned={flag(r.planned)} style={{ '--from': from, '--to': r.stops.at(-1), '--row': i }}>
                {r.stops.map(s => (
                  <i key={s} style={{ '--at': (s - from) / (r.stops.at(-1) - from || 1) }} aria-hidden="true">
                    {s + 1}
                  </i>
                ))}
                <span>{r.name}</span>
              </p>
            </Fragment>
          );
        })}
      </div>
    </div>
  </Part>
);

const Critique = () => (
  <Part data={critique}>
    <div className="desk-critique">
      <section>
        <h4>{critique.out.heading}</h4>
        <ul>
          {critique.out.items.map(t => (
            <li key={t}>
              <s>{t}</s>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h4>{critique.assumed.heading}</h4>
        <ul>
          {critique.assumed.items.map(t => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </section>
    </div>
  </Part>
);

const Process = () => (
  <>
    <Rounds />
    <Critique />
  </>
);

export default Process;
