import { DESIGN, ITERATIONS, KIT, LEARNED, METRICS, PROBLEM, PROCESS, RESEARCH, TESTING, TRY } from '../../../content/grubngrab';
import { Dots, Phone, Photo, Tag } from './base';
import Nav from './Nav';

// What is on the slide that opens each chapter (see src/components/tray/slides.jsx), and what it says. The
// chapter without a picture is only words.
export const ART = {
  problem: () => (
    <span className="grub-slide-talk">
      {PROBLEM.slide.map(s => (
        <span key={s}>{s}</span>
      ))}
      <Dots />
    </span>
  ),

  research: () => (
    <span className="grub-slide-sheet">
      <Photo name="research/sheet" />
    </span>
  ),

  // A few of the things the steps made, on the line they hang on further down.
  process: () => (
    <span className="grub-slide-line">
      <svg viewBox="0 0 100 10" preserveAspectRatio="none">
        <path d="M0 1Q50 12 100 1" />
      </svg>
      {['research/sheet', 'research/affinity', 'iterations/home-0', 'iterations/home-1', 'iterations/home-3'].map(name => (
        <Photo key={name} name={name} />
      ))}
    </span>
  ),

  design: () => (
    <span className="grub-slide-phones">
      {['screens/submitted', 'screens/home', 'screens/swaps'].map(id => (
        <Phone key={id} screens={[{ id }]} />
      ))}
    </span>
  ),

  iterations: () => (
    <span className="grub-slide-versions">
      {ITERATIONS.home.items.map(v => (
        <Photo key={v.id} name={v.id} />
      ))}
    </span>
  ),

  'ui-kit': () => (
    <span className="grub-slide-nav">
      <Nav />
    </span>
  ),

  'try-it': () => (
    <span className="grub-slide-hand">
      <Photo name="hand" />
    </span>
  ),

  // Nobody knows the number yet.
  'success-metrics': () => (
    <span className="grub-slide-tag">
      <Tag blank />
    </span>
  ),

  'looking-back': () => (
    <span className="grub-slide-bike">
      <Photo name="photos/bicycle" />
    </span>
  )
};

export const SAYS = {
  problem: PROBLEM,
  research: RESEARCH,
  process: PROCESS,
  design: DESIGN,
  iterations: ITERATIONS,
  'ui-kit': KIT,
  'try-it': TRY,
  testing: TESTING,
  'success-metrics': METRICS,
  'looking-back': LEARNED
};
