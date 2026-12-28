import { METRICS } from '../../../content/finworld';
import { Part, Plus, Way } from './base';

// Five numbers, which way each should go, and in a closed row how it is counted.
const Metrics = () => (
  <Part data={METRICS.part}>
    <ul className="fin-metrics">
      {METRICS.items.map(m => (
        <li key={m.name}>
          <details>
            <summary>
              <Way to={m.way} />
              <b>{m.name}</b>
              <span>{m.text}</span>
              <Plus />
            </summary>
            <p>{m.full}</p>
          </details>
        </li>
      ))}
    </ul>
    <p className="fin-hint">{METRICS.note}</p>
  </Part>
);

export default Metrics;
