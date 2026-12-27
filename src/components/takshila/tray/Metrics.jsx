import { METRICS } from '../../../content/takshila';
import { flag, Part, useTurned } from './base';
import './outcome.css';

// Six cards. The ones that should go up hang higher than the ones that should go down. On the back is how each
// one would be measured.
const Cards = ({ items, ways }) => {
  const [turned, turn] = useTurned();
  return (
    <ul className="tak-turns">
      {items.map((m, i) => {
        const on = turned.includes(i);
        return (
          <li key={m.name} data-way={m.way}>
            <button type="button" aria-expanded={on} data-on={flag(on)} onClick={() => turn(i)}>
              <span aria-hidden={on}>
                <svg viewBox="0 0 64 160" role="img" aria-label={ways[m.way]}>
                  <path d="M32 158V4M6 30L32 4l26 26" />
                </svg>
                <b>{m.name}</b>
                <span>{m.text}</span>
              </span>
              <span aria-hidden={!on}>
                <b>{m.name}</b>
                <span>{m.back}</span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
};

const Metrics = () => (
  <Part id="success-metrics-1" data={{ heading: METRICS.hint }}>
    <Cards items={METRICS.items} ways={METRICS.ways} />
  </Part>
);

export default Metrics;
