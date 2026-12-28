import { PROCESS, RESEARCH, TESTING } from '../../../content/grubngrab';
import { flag, Heads, Look, Photo, useSeen } from './base';

const { route } = PROCESS;

// What hangs on the line at each step, and the part of it that shows.
const PRINTS = {
  interviews: { name: 'research/sheet', box: [560, 0, 1060, 1325] },
  grouping: { name: 'research/affinity', box: [580, 40, 1060, 1325] },
  wireframes: { name: 'iterations/home-0', box: [0, 70, 742, 928] },
  screens: { name: 'iterations/home-1', box: [0, 0, 780, 975] },
  'version-2': { name: 'iterations/home-3', box: [0, 0, 786, 982] }
};

const LOGOS = RESEARCH.others.apps.filter(a => a.id !== 'grub');

const OWN = {
  comparing: () => (
    <span data-print="logos">
      {LOGOS.map(a => (
        <Photo key={a.id} name={`logos/${a.id}`} alt={a.name} />
      ))}
    </span>
  ),
  // Nothing to show yet.
  test: () => (
    <span data-print="blank">
      <Heads n={0} of={TESTING.who.n} />
    </span>
  )
};

// Seven pegs, 150 apart, and a line that hangs a little between them.
const LINE = `M0 116Q38 122 75 120${[1, 2, 3, 4, 5, 6].map(i => `Q${150 * i} 142 ${75 + 150 * i} 120`).join('')}Q1012 122 1050 116`;
// From version 2 back to the interviews.
const BACK = 'M825 104C800 8 100 8 75 100M66 88L75 102L87 91';

const Process = () => {
  const [ref, seen] = useSeen();
  return (
    <div ref={ref} className="tr-part" data-seen={flag(seen)}>
      <div className="tr-figure">
        <div className="grub-line" role="group" aria-label={route.label} tabIndex={0}>
          <div>
            <svg viewBox="0 0 1050 144" preserveAspectRatio="none" aria-hidden="true">
              <path d={LINE} pathLength="1" />
              <path d={BACK} />
            </svg>
            <p>{route.back}</p>
            <ol>
              {route.steps.map((s, i) => {
                const Own = OWN[s.id];
                return (
                  <li key={s.id} style={{ '--i': i }}>
                    <div>{Own ? <Own /> : <Look {...PRINTS[s.id]} alt={`${s.name}: ${s.text}`} />}</div>
                    <h4>{s.name}</h4>
                    <p>{s.text}</p>
                    {i === route.steps.length - 1 && <p data-then="">{route.then}</p>}
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Process;
