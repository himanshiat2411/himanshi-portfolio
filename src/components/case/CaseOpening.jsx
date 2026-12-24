import { OPENINGS } from '../../content/openings';
import { Opening } from './parts';
import './CaseOpening.css';

// The opening of the Earnings Season Desk page, on its own, above the case studies that keep their dark
// pages. logo: { src, ratio }, if the project's name isn't enough.
const CaseOpening = ({ id, project, logo }) => (
  <div id={id} className="cs-page cs-top" data-project={project}>
    <Opening project={project} data={OPENINGS[project]} logo={logo} />
  </div>
);

export default CaseOpening;
