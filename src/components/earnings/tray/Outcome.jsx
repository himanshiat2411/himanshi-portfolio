import { OUTCOME } from '../../../content/earnings-desk';
import { Face, Part } from './base';

const { first, people, reflection } = OUTCOME;

const Outcome = () => (
  <>
    <Part data={first}>
      <ul className="desk-gets">
        {people.map(p => (
          <li key={p.name}>
            <Face name={p.name} />
            <b>{p.name}</b>
            <p>{p.text}</p>
          </li>
        ))}
      </ul>
    </Part>

    <Part data={reflection}>
      <div className="desk-back">
        {reflection.columns.map(c => (
          <section key={c.heading}>
            <h4>{c.heading}</h4>
            <ul>
              {c.items.map(t => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Part>
  </>
);

export default Outcome;
