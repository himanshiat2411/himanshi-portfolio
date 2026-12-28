import back from '../../../assets/earnings-desk/thumb-back.webp';
import device from '../../../assets/earnings-desk/thumb-device.webp';
import { DESIGN, HERO, ITERATIONS, METRICS, MORNING, OUTCOME, PROBLEM, PROCESS, RESEARCH, TRY } from '../../../content/earnings-desk';
import { flag, Ruler, usePic } from './base';
import { ALL } from './Morning';

const HOURS = parseInt(HERO.meta[1].value, 10);

const Picture = ({ name, ...rest }) => <img src={usePic()(name).src} alt="" loading="lazy" draggable="false" {...rest} />;

// What is on the slide that opens each chapter (see src/components/tray/slides.jsx), and what it says.
export const ART = {
  // One tick for every minute of the morning.
  problem: () => (
    <span className="desk-slide-minutes">
      <Ruler n={ALL + 1} tall={i => (i - 2) % 60 === 0} />
      {[PROBLEM.from, PROBLEM.to].map(t => (
        <span key={t.time}>
          <b>{t.time}</b> {t.name}
        </span>
      ))}
    </span>
  ),

  // The line nobody has signed.
  research: () => <span className="desk-slide-line">{RESEARCH.slide}</span>,

  // Two days, a tick for every hour.
  process: () => (
    <span className="desk-slide-days">
      {[0, 24].map(day => (
        <svg key={day} viewBox="-50 -50 100 100">
          {Array.from({ length: HOURS / 2 }, (_, i) => (
            <path key={i} d={`M0 ${i % 6 ? -40 : -35}V-48`} transform={`rotate(${i * 15})`} data-tall={flag(i % 6 === 0)} />
          ))}
        </svg>
      ))}
    </span>
  ),

  'one-morning': () => <span className="desk-slide-gap">{MORNING.facts[0].value}</span>,

  design: () => (
    <span className="desk-slide-cover">
      <img src={back} alt="" loading="lazy" draggable="false" />
      <img src={device} alt="" loading="lazy" draggable="false" />
    </span>
  ),

  // The first wireframe and the finished screen, on one page.
  iterations: () => (
    <span className="desk-slide-halves">
      <Picture name={ITERATIONS.board.items[0].id} />
      <Picture name={ITERATIONS.board.last.id} />
    </span>
  ),

  'try-it': () => (
    <span className="desk-slide-app">
      <Picture name="numbers" />
    </span>
  ),

  // The app's own sign for a check nobody has started yet.
  'success-metrics': () => (
    <span className="desk-slide-open">
      {METRICS.items.map(m => (
        <i key={m.name} />
      ))}
    </span>
  )
};

export const SAYS = {
  problem: PROBLEM,
  research: RESEARCH,
  process: PROCESS,
  'one-morning': MORNING,
  design: DESIGN,
  iterations: ITERATIONS,
  'try-it': TRY,
  'success-metrics': METRICS,
  outcome: OUTCOME
};
