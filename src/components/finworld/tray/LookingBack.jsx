import { REFLECTION } from '../../../content/finworld';

const LookingBack = () => (
  <div className="fin-back">
    {REFLECTION.columns.map(c => (
      <section key={c.heading}>
        <h3>{c.heading}</h3>
        <ul>
          {c.items.map(t => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </section>
    ))}
  </div>
);

export default LookingBack;
