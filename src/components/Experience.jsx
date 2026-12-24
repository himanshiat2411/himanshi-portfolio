import { Link } from 'react-router-dom';

import { EXPERIENCE } from '../content/experience';
import { RESUME_URL } from '../links';
import './Experience.css';

// Where I've worked, in short: one line with a dot for each job, newest first. The dot of the job I
// have today is filled.
const Experience = () => (
  <section className="experience" id="experience">
    <div className="container">
      <p className="experience-over">Experience</p>
      <h2 className="section-heading">
        Where I’ve <em>worked</em>
      </h2>
      <ol>
        {EXPERIENCE.map(job => (
          <li key={job.name} data-now={job.now ? '' : undefined}>
            <h3>
              <img src={job.mark} alt="" width="40" height="40" loading="lazy" />
              {job.to ? <Link to={job.to}>{job.name}</Link> : job.name}
            </h3>
            <p className="experience-area">{job.area}</p>
            <p>{job.role}</p>
            <p className="experience-dates">{job.dates}</p>
          </li>
        ))}
      </ol>
      <a className="nav-resume" href={RESUME_URL} target="_blank" rel="noopener noreferrer">
        Resume
      </a>
    </div>
  </section>
);

export default Experience;
