import device from '../../../assets/finworld/thumb-device.webp';
import { DESIGN, HERO, ITERATIONS, KIT, METRICS, PROBLEM, PROCESS, REFLECTION, TASK, TESTING, TRY } from '../../../content/finworld';
import { usePic, View, Way } from './base';

const HOURS = parseInt(HERO.meta[1].value, 10);
const ANALYSTS = TESTING.sheet.who.flatMap(w => Array.from({ length: w.n }, (_, i) => `${w.name}-${i}`));

const Picture = ({ name, className }) => <img className={className} src={usePic()(name).src} alt="" loading="lazy" draggable="false" />;

// What is on the slide that opens each chapter (see src/components/tray/slides.jsx), and what it says.
export const ART = {
  // What a spreadsheet says when a formula has lost its cells.
  problem: () => (
    <span className="fin-slide-error">
      #REF!
      <i />
    </span>
  ),

  'one-task': () => <View className="fin-slide-chart" name="screens/dashboard" box={[1296, 176, 466, 348]} />,

  // One cell for every hour.
  process: () => (
    <span className="fin-slide-hours">
      {Array.from({ length: HOURS }, (_, i) => (
        <i key={i} />
      ))}
    </span>
  ),

  design: () => <img className="fin-slide-laptop" src={device} alt="" loading="lazy" draggable="false" />,

  iterations: () => (
    <span className="fin-slide-versions">
      {ITERATIONS.dashboard.items.map((v, i) => (
        <span key={v.id} style={{ '--i': i }}>
          <Picture name={v.id} />
        </span>
      ))}
    </span>
  ),

  'ui-kit': () => (
    <span className="fin-slide-kit">
      {['progress-bars', 'stepper', 'mapping-rows', 'buttons', 'search', 'status-legend'].map(k => (
        <Picture key={k} name={`kit/${k}`} />
      ))}
    </span>
  ),

  'try-it': () => <Picture className="fin-slide-live" name="live" />,

  testing: () => (
    <span className="fin-slide-people">
      {ANALYSTS.map(a => (
        <i key={a} data-who={a.split('-')[0]} />
      ))}
    </span>
  ),

  // Five cells still waiting for their numbers, and which way each one should go.
  'success-metrics': () => (
    <span className="fin-slide-cells">
      {METRICS.items.map(m => (
        <span key={m.name}>
          <Way to={m.way} />
        </span>
      ))}
    </span>
  )
};

export const SAYS = {
  problem: PROBLEM,
  'one-task': TASK,
  process: PROCESS,
  design: DESIGN,
  iterations: ITERATIONS,
  'ui-kit': KIT,
  'try-it': TRY,
  testing: TESTING,
  'success-metrics': METRICS,
  'looking-back': REFLECTION
};
