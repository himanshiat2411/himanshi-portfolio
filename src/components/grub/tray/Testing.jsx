import { TESTING } from '../../../content/grubngrab';
import { flag, Heads, useSeen } from './base';

const { who, goals } = TESTING;

// A stopwatch with a tick for every second.
const Dial = ({ minutes }) => (
  <svg className="grub-dial" viewBox="-50 -50 100 100" aria-hidden="true">
    {Array.from({ length: minutes * 60 }, (_, i) => (
      <path key={i} d={`M0 ${i % 10 ? -41 : -36}V-48`} transform={`rotate(${i * (6 / minutes)})`} style={{ '--i': i }} />
    ))}
  </svg>
);

const Testing = () => {
  const [ref, seen] = useSeen();
  return (
    <div ref={ref} className="tr-part" data-seen={flag(seen)}>
      <div className="tr-figure">
        <div className="grub-plan">
          <p>
            <strong>{who.n}</strong>
            <b>{who.name}</b> {who.text}
          </p>
          <ol>
            {goals.map(g => (
              <li key={g.name}>
                {g.n ? <Heads n={g.n} of={g.of} /> : <Dial minutes={g.minutes} />}
                <h4>{g.name}</h4>
                <p>{g.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
};

export default Testing;
