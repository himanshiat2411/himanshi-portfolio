import { JumpLink } from '../case/jump';
import Rich from '../Rich';
import { flag, Ticks, useSeen } from './base';

// The pieces at the top of a case study. In between, a project puts the one thing to play with.

// The logo over the headline, and who did what on the right.
export const Title = ({ data, children }) => (
  <div className="tr-hero-top">
    <h1>
      {children}
      <span className="cs-unseen">: </span>
      {data.headline}
    </h1>
    <dl>
      {data.meta.map(m => (
        <div key={m.label}>
          <dt>{m.label}</dt>
          <dd>{m.value}</dd>
        </div>
      ))}
    </dl>
  </div>
);

// Two short paragraphs, and what to press. A link to another site opens in its own tab.
export const Words = ({ data }) => (
  <div className="tr-hero-words">
    {data.summary.map(t => (
      <p key={t}>
        <Rich text={t} />
      </p>
    ))}
    <div className="tr-hero-actions">
      {data.actions.map((a, i) => {
        const look = { className: 'tr-button', 'data-quiet': flag(i > 0) };
        return a.to.startsWith('#') ? (
          <JumpLink key={a.to} to={a.to.slice(1)} {...look}>
            {a.label}
          </JumpLink>
        ) : (
          <a key={a.to} href={a.to} target="_blank" rel="noopener noreferrer" {...look}>
            {a.label}
          </a>
        );
      })}
    </div>
  </div>
);

// Four large numbers. counts: for each one, how many marks stand under it, and how many of them are lit.
export const Numbers = ({ items, counts }) => {
  const [ref, seen] = useSeen();
  return (
    <ul ref={ref} className="tr-numbers" data-seen={flag(seen)}>
      {items.map((n, i) => {
        const [figure, unit] = n.value.split(' ');
        return (
          <li key={n.name}>
            <strong>
              {figure} <small>{unit}</small>
            </strong>
            <Ticks n={counts[i][0]} lit={counts[i][1]} />
            <span>{n.name}</span>
          </li>
        );
      })}
    </ul>
  );
};
