import { DESIGN, ITERATIONS, KIT, MEASURE, PROBLEM, PROCESS, REFLECTION, TRY } from '../../../content/sylus';
import { Arrow, Dusk, View } from './base';
import { along, BASE, POINTS, RISE, WIDE } from './coil';

// What is on the slide that opens each chapter (see src/components/tray/slides.jsx), and what it says. The last
// chapter is only words. Every slide has the setup's thin bar at the bottom, filled up to its own chapter.
export const ART = {
  // The same empty field, again and again.
  problem: () => (
    <span className="syl-slide-asks">
      {[0, 1, 2, 3, 4].map(i => (
        <span key={i}>{PROBLEM.slide}</span>
      ))}
    </span>
  ),

  process: () => (
    <svg className="syl-slide-coil" viewBox={`0 0 ${WIDE} ${BASE + 8}`}>
      <path d={`M190 ${BASE - RISE}H972`} />
      <path d={along(POINTS)} />
    </svg>
  ),

  design: () => (
    <span className="syl-slide-dusk">
      <Dusk />
      <View name="thumb-device" />
    </span>
  ),

  iterations: () => (
    <span className="syl-slide-windows">
      {ITERATIONS.rounds[0].items.map(v => (
        <View key={v.id} name={v.id} box={v.box} />
      ))}
    </span>
  ),

  'ui-kit': () => (
    <span className="syl-slide-go">
      {KIT.pieces.steps.next}
      <Arrow />
    </span>
  ),

  'try-it': () => (
    <span className="syl-slide-dusk" data-board="">
      <Dusk />
      <View name="workspace" box={[71, 55, 1222, 728]}>
        <svg viewBox="0 0 24 24">
          <path d="M5 2.5v17.2l4.6-4.3 2.9 6.4 3-1.3-2.9-6.4h6.2z" />
        </svg>
      </View>
    </span>
  ),

  // One of the five cards, with nothing on it yet.
  'success-metrics': () => (
    <span className="syl-slide-stat">
      {MEASURE.items[0].metric}
      <b>–</b>
    </span>
  )
};

export const SAYS = {
  problem: PROBLEM,
  process: PROCESS,
  design: DESIGN,
  iterations: ITERATIONS,
  'ui-kit': KIT,
  'try-it': TRY,
  'success-metrics': MEASURE,
  'looking-back': REFLECTION
};
