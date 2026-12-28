import { DESIGN } from '../../../content/earnings-desk';
import { Choice, Look, Part, Shown } from './base';

const { signed, record, smaller } = DESIGN;

const SIGN = [
  [404, 432, 440, 200],
  [932, 424, 1000, 180],
  [404, 648, 420, 150],
  [404, 1060, 700, 60]
];
const READ = [
  [404, 216, 620, 56],
  [416, 638, 464, 46],
  [800, 728, 158, 50],
  [404, 860, 880, 380]
];

const Sign = () => (
  <>
    <Part id={signed.id} data={signed}>
      <Shown name="publish" alt={signed.alt} notes={signed.notes} spots={SIGN} look="side" />
      <Choice data={signed.decision} />
    </Part>

    <Part id={record.id} data={record}>
      <Shown name="views" alt={record.alt} notes={record.notes} spots={READ} />
      <Choice data={record.decision} />
    </Part>
  </>
);

const BOXES = {
  board: [1440, 852, 520, 300],
  'board-reader': [1380, 196, 600, 346],
  numbers: [396, 498, 560, 323],
  desk: [396, 480, 780, 450]
};

export const Details = () => (
  <Part data={smaller}>
    <ul className="desk-details">
      {smaller.screens.map(s => (
        <li key={s.id}>
          <Look name={s.id} box={BOXES[s.id]} alt={s.name} />
          <p>
            <b>{s.name}</b>
            {s.text}
          </p>
        </li>
      ))}
    </ul>
  </Part>
);

export default Sign;
