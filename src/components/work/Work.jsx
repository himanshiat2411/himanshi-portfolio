import { Link } from 'react-router-dom';

import { PROJECTS } from '../../content/projects';
import Scene from '../case/Scene';
import SpinText from '../SpinText/SpinText';
import './Work.css';

// The projects on the home page, one to a row: its screens on a card, and beside them the same lines in
// the same order every time. The button is the link; the picture opens the case study as well.
const Project = ({ project: p }) => (
  <article className="work-row">
    <Link className="work-picture" to={p.to} style={{ '--stage': p.color }} tabIndex={-1} aria-hidden="true">
      <Scene id={p.id} standing />
    </Link>
    <div>
      <p className="work-what">{p.what}</p>
      <p>
        {p.role} · <span>{p.when}</span>
      </p>
      <h3>{p.name}</h3>
      <p className="work-did">{p.did}</p>
      <Link className="main-button" to={p.to} aria-label={`Read case study: ${p.name}`}>
        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
          <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
        </svg>
        <SpinText>Read case study</SpinText>
      </Link>
      <p className="work-time">{p.minutes} min read</p>
    </div>
  </article>
);

const Work = () => (
  <section className="work" id="work">
    <div className="container">
      <p className="work-over">Work</p>
      <h2 className="section-heading">
        Projects I’ve <em>designed</em>
      </h2>
      {PROJECTS.map(p => (
        <Project key={p.id} project={p} />
      ))}
    </div>
  </section>
);

export default Work;
