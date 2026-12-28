import { TRY } from '../../../content/earnings-desk';
import { Face, flag, Look, More, useSeen } from './base';

const BOXES = { assign: [1490, 0, 510, 408], numbers: [396, 456, 874, 699], views: [396, 200, 940, 752] };

// The three people to follow, each with the part of the app that is theirs.
const TryIt = () => {
  const [ref, seen] = useSeen();
  return (
    <div ref={ref} className="tr-part desk-try" data-seen={flag(seen)}>
      <div className="tr-figure">
        <ol>
          {TRY.steps.map(s => (
            <li key={s.id}>
              <Look name={s.id} box={BOXES[s.id]} alt={`${s.name}: ${s.text}`} />
              <p>
                <Face name={s.name} />
                <span>
                  <b>{s.name}</b>
                  {s.text}
                </span>
              </p>
            </li>
          ))}
        </ol>
        <div>
          <a className="tr-button" href={TRY.link.to} target="_blank" rel="noopener noreferrer">
            {TRY.link.label}
          </a>
          <p>{TRY.hint}</p>
        </div>
      </div>
      <More {...TRY.more} />
    </div>
  );
};

export default TryIt;
