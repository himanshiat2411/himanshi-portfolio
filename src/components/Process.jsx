import { Link } from 'react-router-dom';

import ProcessCards from './ProcessCards';
import './Process.css';

const Process = () => {
  return (
    <section className="process" id="process">
      <div className="container">
        <h2 className="process-heading">How I design</h2>
        <p className="process-lede">
          Before diving into my work, here’s how I usually design. It’s never a straight line - most of the time is
          spent <em>looping</em>.
        </p>

        <ProcessCards />

        <Link className="process-more" to="/how-i-design">
          See how I design, step by step
        </Link>
      </div>
    </section>
  );
};

export default Process;
