import { TESTING } from '../../../content/finworld';
import { flag, Part } from './base';

const { first, sheet } = TESTING;
const PEOPLE = sheet.who.flatMap(w => Array.from({ length: w.n }, (_, i) => ({ ...w, id: `${w.name} ${i + 1}` })));

// The results sheet the test would fill in. Nobody has been tested, so every cell is empty.
const Testing = () => (
  <Part data={first}>
    <table className="fin-results">
      <thead>
        <tr>
          <td />
          {sheet.goals.map(g => (
            <th key={g.name} scope="col">
              {g.name}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {PEOPLE.map(p => (
          <tr key={p.id} data-who={p.name}>
            <th scope="row">{p.id}</th>
            {sheet.goals.map((g, i) => (
              <td key={g.name} data-out={flag(!p.fits.includes(i))}>
                {p.fits.includes(i) && <span className="cs-unseen">{sheet.empty}</span>}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr>
          <th scope="row">{sheet.total}</th>
          {sheet.goals.map(g => (
            <td key={g.name}>{g.goal}</td>
          ))}
        </tr>
      </tfoot>
    </table>
  </Part>
);

export default Testing;
