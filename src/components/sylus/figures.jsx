import './figures.css';

// Figures only the Sylus AI case study uses.

// One setup that splits into two workspaces.
export const ProductMap = ({ start, workspaces }) => (
  <div className="sy-map">
    <div>
      <h4>{start.name}</h4>
      <ol>
        {start.steps.map(s => (
          <li key={s}>{s}</li>
        ))}
      </ol>
    </div>
    <svg className="cs-draw" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <path d="M50 0C50 60 25 40 25 100M50 0C50 60 75 40 75 100" />
    </svg>
    {workspaces.map(w => (
      <div key={w.name}>
        <h4>{w.name}</h4>
        <p className="cs-small">{w.text}</p>
        <ul>
          {w.screens.map(s => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
    ))}
  </div>
);
