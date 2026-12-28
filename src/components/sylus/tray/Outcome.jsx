import { REFLECTION } from '../../../content/sylus';

const Outcome = () => (
  <div className="tr-part">
    <div className="tr-figure">
      <div className="syl-outcome">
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
    </div>
  </div>
);

export default Outcome;
