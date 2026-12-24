import { Link } from 'react-router-dom';

import { EXPERIENCE } from '../content/experience';
import { RESUME_DOWNLOAD_URL } from '../links';
import './Experience.css';

// Where I've worked, in short: one line with a dot for each job, newest first. The dot of the job I
// have today is filled. The About page tells each of them in full.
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
      <a className="main-button" href={RESUME_DOWNLOAD_URL}>
        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
          <path d="M8 2.5v8M4.5 7 8 10.5 11.5 7M3 13.5h10" />
        </svg>
        Download resume
      </a>
    </div>
  </section>
);

export default Experience;
