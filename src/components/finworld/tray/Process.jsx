import { PROCESS } from '../../../content/finworld';
import { flag, Part } from './base';

// The five steps in one row of cells, with an arrow from every step that led back to an earlier one.
const Process = () => (
  <Part data={{ ...PROCESS.part, more: PROCESS.more }}>
    <div className="fin-process">
      <ol>
        {PROCESS.stages.map(s => (
          <li key={s.name}>
            <h4>{s.name}</h4>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
      {PROCESS.loops.map(l => (
        <div key={l.name} className="fin-loop" data-planned={flag(l.planned)} style={{ '--from': l.to + 1, '--to': l.from + 2 }}>
          <i aria-hidden="true" />
          <p>
            <b>{l.name}</b> {l.text}
          </p>
        </div>
      ))}
    </div>
  </Part>
);

export default Process;
