import { useRef, useState } from 'react';

import { PROCESS } from '../../../content/sylus';
import { Aside, Drag, flag, Part, still, useShow, View } from './base';
import { along, BASE, FIRST, PARTS, PITCH, POINTS, RISE, ROUND, spot, WIDE } from './coil';
import Principles from './Principles';

const { end, flows, start, top } = PROCESS;

// The part of a screen of each flow that hangs under its loop.
const SCREENS = [
  { name: 'workspace', box: [300, 206, 762, 508] },
  { name: 'post-preview', box: [262, 240, 830, 553] },
  { name: 'planner-mix', box: [395, 290, 900, 600] },
  { name: 'trends', box: [280, 90, 1130, 753] },
  { name: 'agency-overview', box: [190, 88, 1136, 757] }
];

// Where each thing is on the line: the two at the start, the times it is up at the founder, and where it comes
// down again. As parts of its whole length.
const STARTS = [0, 126];
const AT_START = STARTS.map(x => (x / FIRST) * PARTS[1]);
const AT_TOP = flows.map((_, i) => PARTS[1 + ROUND * (i + 0.5)]);
const AT_END = flows.map((_, i) => PARTS[1 + ROUND * (i + 1)]);

const STEPS = 100;

// The dotted line on top, over all five loops.
const FOUNDER = place => along([FIRST - 12, FIRST + PITCH * flows.length + 12].map(x => place([x, BASE - RISE])));

// upright: the same line for a narrow page, going down instead of along. Its x and y change places.
const Line = ({ at, up, upright }) => {
  const place = ([x, y]) => (upright ? [BASE - y, x] : [x, y]);
  const size = upright ? [BASE + 8, WIDE + 8] : [WIDE, BASE + 8];
  const d = along(POINTS.map(place));
  const [x, y] = place(spot(at));
  const put = p => {
    const [left, top_] = place(p);
    return { left: `${(left / size[0]) * 100}%`, top: `${(top_ / size[1]) * 100}%` };
  };
  return (
    <div className="syl-coil" data-upright={flag(upright)} style={{ aspectRatio: size.join(' / ') }}>
      <svg viewBox={`0 0 ${size.join(' ')}`} aria-hidden="true">
        <path d={FOUNDER(place)} data-top="" data-on={flag(up)} />
        <path d={d} />
        <path d={d} pathLength="1" strokeDasharray={`${at} 1`} data-done="" />
        <circle cx={x} cy={y} r="7" />
      </svg>
      {start.map((s, i) => (
        <span key={s.name} className="syl-stop" style={put([STARTS[i], BASE])} data-on={flag(at >= AT_START[i])}>
          <b>{s.name}</b> {s.text}
        </span>
      ))}
      {flows.map((f, i) => (
        <span key={f} className="syl-flow" style={put([FIRST + PITCH * (i + 0.5), BASE - RISE / 2])} data-on={flag(at >= AT_TOP[i])}>
          {f}
        </span>
      ))}
      <ul className="syl-prints" aria-hidden="true">
        {SCREENS.map((s, i) => (
          <li key={s.name} style={put([FIRST + PITCH * (i + 0.5), upright ? 0 : BASE])} data-on={flag(at >= AT_END[i])}>
            <View {...s} />
          </li>
        ))}
      </ul>
      <span className="syl-stop" data-end="" style={put([WIDE, BASE])} data-on={flag(at >= 1)}>
        <b>{end.name}</b> {end.text}
      </span>
    </div>
  );
};

const Steps = () => {
  const box = useRef(null);
  const [at, setAt] = useState(() => (still() ? 1 : 0));
  const stop = useShow(box, STEPS, 45, n => setAt(n / STEPS));
  // The founder is asked whenever the line is up there.
  const up = AT_TOP.some(t => Math.abs(at - t) < 0.022);
  const said = [...start.map(s => s.name), ...flows, end.name][[...AT_START, ...AT_TOP, 1].findLastIndex(p => at >= p - 0.001)];
  return (
    <Part data={PROCESS.steps}>
      <Aside>{PROCESS.hint}</Aside>
      <div ref={box} className="syl-steps">
        <p className="syl-founder" data-on={flag(up)}>
          <b>{top.name}</b> {top.text}
        </p>
        <Line at={at} up={up} />
        <Line at={at} up={up} upright />
        <Drag
          label={PROCESS.drag}
          value={Math.round(at * STEPS)}
          said={said}
          min={0}
          max={STEPS}
          onStart={stop}
          onChange={v => setAt(v / STEPS)}
        />
      </div>
      <p className="syl-small">{PROCESS.next}</p>
    </Part>
  );
};

const Process = () => (
  <>
    <Steps />
    <Principles />
  </>
);

export default Process;
