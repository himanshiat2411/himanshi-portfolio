import { METRICS } from '../../../content/earnings-desk';
import { flag, useSeen } from './base';

const WAYS = { up: 'M8 13V3M3.5 7.5L8 3l4.5 4.5', down: 'M8 3v10M3.5 8.5L8 13l4.5-4.5', same: 'M2.5 5.5h11M2.5 10.5h11' };

// Five things to watch, and which way each should go.
const Metrics = () => {
  const [ref, seen] = useSeen();
  return (
    <div ref={ref} className="tr-part" data-seen={flag(seen)}>
      <ul className="tr-figure desk-metrics">
        {METRICS.items.map(m => (
          <li key={m.name}>
            <svg viewBox="0 0 16 16" width="32" height="32" role="img" aria-label={METRICS.ways[m.way]}>
              <path d={WAYS[m.way]} />
            </svg>
            <h3>{m.name}</h3>
            <p>{m.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Metrics;
