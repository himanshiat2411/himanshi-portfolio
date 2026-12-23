import { Link } from 'react-router-dom';

import './Timeline.css';

// Jobs or degrees in order, newest first, joined by one line down the left side.
// items: { name, to, mark, role, text, dates }. mark: the company's logo, or a plain dot without one.
const Timeline = ({ items }) => (
  <ol className="timeline">
    {items.map(item => (
      <li key={item.name} data-plain={item.mark ? undefined : ''}>
        <span className="timeline-mark" aria-hidden="true">
          {item.mark && <img src={item.mark} alt="" width="64" height="64" />}
        </span>
        <div>
          <h3>{item.to ? <Link to={item.to}>{item.name}</Link> : item.name}</h3>
          <p className="timeline-role">{item.role}</p>
          {item.text && <p>{item.text}</p>}
          <p className="timeline-dates">{item.dates}</p>
        </div>
      </li>
    ))}
  </ol>
);

export default Timeline;
