import { METRICS } from '../../../content/grubngrab';
import { flag, More, Tag, useSeen } from './base';

// Five tags on a line, each with the question its number would answer.
const Metrics = () => {
  const [ref, seen] = useSeen();
  return (
    <div ref={ref} className="tr-part" data-seen={flag(seen)}>
      <div className="tr-figure">
        <ul className="grub-metrics">
          {METRICS.items.map((m, i) => (
            <li key={m.name} style={{ '--i': i }}>
              <Tag blank>{m.text}</Tag>
              <h4>{m.name}</h4>
            </li>
          ))}
        </ul>
        <p className="grub-hint">{METRICS.hint}</p>
      </div>
      <More {...METRICS.more} />
    </div>
  );
};

export default Metrics;
