import { METRICS } from '../../../content/grubngrab';
import { flag, More, Tag, useSeen, useTurned } from './base';

const { ways } = METRICS;

const Arrow = ({ way }) => (
  <svg viewBox="0 0 16 16" width="28" height="28" aria-hidden="true">
    <path d={way === 'up' ? 'M8 13V3M3.5 7.5 8 3l4.5 4.5' : 'M8 3v10M3.5 8.5 8 13l4.5-4.5'} />
  </svg>
);

// Five tags with no number on them yet. Turning one over shows what it would answer.
const Metrics = () => {
  const [ref, seen] = useSeen();
  const [turned, turn] = useTurned();
  return (
    <div ref={ref} className="tr-part" data-seen={flag(seen)}>
      <div className="tr-figure">
        <ul className="grub-metrics">
          {METRICS.items.map((m, i) => {
            const over = turned.includes(i);
            return (
              <li key={m.name} style={{ '--i': i }}>
                <button type="button" aria-pressed={over} aria-label={`${m.name}: ${ways[m.way]}. ${m.text}`} onClick={() => turn(i)}>
                  <Tag blank turn={over}>
                    {over ? (
                      m.text
                    ) : (
                      <>
                        <i />
                        <Arrow way={m.way} />
                      </>
                    )}
                  </Tag>
                </button>
                <h4>{m.name}</h4>
              </li>
            );
          })}
        </ul>
        <p className="grub-hint">{METRICS.hint}</p>
      </div>
      <More {...METRICS.more} />
    </div>
  );
};

export default Metrics;
