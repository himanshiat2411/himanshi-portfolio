import { DESIGN } from '../../../content/earnings-desk';
import { Look, Part, Shown } from './base';

const { draft } = DESIGN;
const { desk } = draft;

const SPOTS = [
  [404, 474, 880, 150],
  [404, 624, 880, 100],
  [1316, 800, 640, 420]
];

const Draft = () => (
  <Part id={draft.id} data={draft}>
    <Shown name="overview" alt={draft.alt} notes={draft.notes} spots={SPOTS} />
    <figure className="desk-line">
      <figcaption>
        <h4>{desk.name}</h4>
        <p>{desk.heading}</p>
        <small>{desk.text}</small>
      </figcaption>
      <Look name="desk" box={[1190, 480, 800, 760]} alt={`${desk.name}: ${desk.text}`} />
    </figure>
  </Part>
);

export default Draft;
