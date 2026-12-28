import { PROCESS } from '../../../content/sylus';

// The line of the project. It runs along the bottom, and for every flow it goes round once, up to the founder
// and back. In pixels, on a sheet WIDE pixels wide.
export const WIDE = 1048;
export const BASE = 214;
export const RISE = 160;
// Where the first loop starts, and how far it is to the next one.
export const FIRST = 246;
export const PITCH = 134;
// How far a loop swings to each side, and the number of points in one.
const REACH = 88;
export const ROUND = 60;

const TURNS = PROCESS.flows.length;
const loop = t => [FIRST + (PITCH / (2 * Math.PI)) * t + REACH * Math.sin(t), BASE - (RISE / 2) * (1 - Math.cos(t))];
const LOOPS = Array.from({ length: ROUND * TURNS + 1 }, (_, i) => loop((i / ROUND) * 2 * Math.PI));
export const POINTS = [[0, BASE], ...LOOPS, [WIDE, BASE]];
export const along = points => `M${points.map(p => p.map(n => n.toFixed(1)).join(' ')).join('L')}`;

// How far along the line each point is, as a part of its whole length.
const SUMS = POINTS.reduce((sums, p, i) => [...sums, i ? sums[i - 1] + Math.hypot(p[0] - POINTS[i - 1][0], p[1] - POINTS[i - 1][1]) : 0], []);
export const PARTS = SUMS.map(s => s / SUMS.at(-1));

// The place on the line at a part of its length.
export const spot = at => {
  const i = Math.max(1, PARTS.findIndex(p => p >= at));
  const [a, b] = [POINTS[i - 1], POINTS[i]];
  const k = (at - PARTS[i - 1]) / (PARTS[i] - PARTS[i - 1]);
  return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
};
