import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

import { EXPERIENCE } from '../content/experience';
import { RESUME_URL } from '../links';
import './Experience.css';

// Where I've worked, in short: one line with a dot for each job, newest first. The dot of the job I
// have today is filled. The line fills as the page scrolls, and each job lights up as it gets there.
const useLine = () => {
  const ref = useRef(null);

  useEffect(() => {
    const list = ref.current;
    if (!list || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const jobs = [...list.children];
    let frame = 0;

    const draw = () => {
      frame = 0;
      const { top, height } = list.getBoundingClientRect();
      const view = window.innerHeight;
      const down = window.matchMedia('(max-width: 860px)').matches;
      // How far along the line is, from 0 to 1. Side by side it fills while the row rises through the
      // middle of the window. On phones its tip stays at one height and the jobs scroll past it.
      const along = down ? (view * 0.65 - top) / height : (view * 0.82 - top) / (view * 0.42);
      const at = Math.min(1, Math.max(0, along)) * (jobs.length - 1);
      jobs.forEach((job, i) => {
        job.style.setProperty('--fill', `${Math.min(1, Math.max(0, at - i)) * 100}%`);
        job.toggleAttribute('data-off', i === 0 ? along <= 0 : at < i - 0.02);
      });
    };
    const ask = () => {
      frame ||= requestAnimationFrame(draw);
    };

    draw();
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', ask);
      window.removeEventListener('resize', ask);
    };
  }, []);

  return ref;
};

const Experience = () => {
  const line = useLine();

  return (
    <section className="experience" id="experience">
      <div className="container">
        <p className="experience-over">Experience</p>
        <h2 className="section-heading">
          Where I’ve <em>worked</em>
        </h2>
        <ol ref={line}>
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
};

export default Experience;
