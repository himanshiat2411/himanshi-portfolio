import { useState } from 'react';

import { COMPETITORS } from '../../../content/takshila';
import Sign from '../../case/Sign';
import { flag, Look, Panel, Part, Sub, Switch, Tabs, Ticks } from './base';
import './competitors.css';

// The ten we compared, set large. Point at a group, and the other two step back.
const Field = ({ tiers }) => (
  <dl className="tak-field">
    {tiers.map(t => (
      <div key={t.tier}>
        <dt>
          <b>{t.tier}</b> {t.text}
        </dt>
        <dd>
          {t.names.map(n => (
            <span key={n}>{n}</span>
          ))}
        </dd>
      </div>
    ))}
  </dl>
);

// Six of them on one line, as far from Takshila as they are no threat to it. Pick one to read why.
const Threats = ({ items, label, caption }) => {
  const [at, setAt] = useState(0);
  return (
    <div className="tak-threats" style={{ '--gap': 5 - items[at].threat }}>
      <Tabs id="threats" className="tak-flags" label={label} items={items} at={at} onPick={setAt}>
        {(t, on, i) => (
          <span style={{ '--gap': 5 - t.threat, '--row': items.length - i }} onPointerEnter={e => e.pointerType === 'mouse' && setAt(i)}>
            {t.name}
          </span>
        )}
      </Tabs>
      <p>
        <span className="tak-logo" />
        <span className="tak-threats-line" aria-hidden="true" />
      </p>
      <Panel id="threats" at={at} className="tak-threats-note">
        <p>{items[at].note.join(' ')}</p>
        <p>
          <Ticks n={5} lit={items[at].threat} />
          <span className="cs-unseen">Threat {items[at].threat} out of 5. </span>
          {caption}
        </p>
      </Panel>
    </div>
  );
};

// Eight lenses on a string, one of them held up to Etsy.
const Lenses = ({ tiles, how }) => {
  const [at, setAt] = useState(0);
  return (
    <ol className="tak-string">
      {tiles.map((t, i) => (
        <li key={t.name} data-on={flag(i === at)}>
          <button type="button" aria-expanded={i === at} aria-controls={`lens-${i}`} onClick={() => setAt(i)}>
            <i />
            <span>{t.name}</span>
          </button>
          <div id={`lens-${i}`} hidden={i !== at}>
            <div>
              {t.score && (
                <>
                  <strong>
                    {t.score}
                    <small> of 5</small>
                  </strong>
                  <Ticks n={5} lit={t.score} />
                </>
              )}
              {t.figure && <strong data-long={flag(t.figure.length > 5)}>{t.figure}</strong>}
              {t.bar && <Ticks n={t.bar[1]} lit={t.bar[0]} />}
              {t.lacks?.map(l => (
                <p key={l}>
                  <Sign name="cross" />
                  <span className="cs-unseen">No </span>
                  {l}
                </p>
              ))}
              {t.text && <p>{t.text}</p>}
            </div>
            {t.how && (
              <p>
                <b>{how}</b> {t.how}
              </p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
};

// The part of each sheet that shows, all in one shape.
const SHEETS = {
  features: { name: 'research/sheet-feature-matrix', box: [0, 0, 1251, 1668] },
  competitors: { name: 'research/sheet-competitors', box: [0, 0, 1500, 2000] },
  feelings: { name: 'research/sheet-emotional-scores', box: [0, 0, 794, 1058] },
  opportunities: { name: 'research/sheet-opportunity-matrix', box: [0, 0, 1080, 1440] }
};

const Sheets = ({ items }) => (
  <ul className="tak-sheets">
    {items.map((s, i) => (
      <li key={s.id} style={{ '--i': i }}>
        <Look {...SHEETS[s.id]} alt={`The ${s.name} sheet`} />
        <p>
          <b>{s.name}</b> {s.text}
        </p>
      </li>
    ))}
  </ul>
);

// One dot for every competitor on every feature. The four rows that are nearly empty come first.
const Matrix = ({ data, tiers }) => {
  const [all, setAll] = useState(false);
  const names = tiers.flatMap(t => t.names);
  return (
    <div className="tak-matrix">
      <table data-all={flag(all)}>
        <thead>
          <tr>
            <td />
            {names.map(n => (
              <th key={n} scope="col">
                <span>{n}</span>
              </th>
            ))}
            <td />
          </tr>
        </thead>
        <tbody>
          {data.rows.map(row => (
            <tr key={row.name} data-gap={flag(row.gap)}>
              <th scope="row">{row.name}</th>
              {[...row.marks].map((m, i) => (
                <td key={names[i]}>
                  <i data-mark={m} />
                  <span className="cs-unseen">{data.words[m]}</span>
                </td>
              ))}
              <td>{row.gap}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div>
        <Switch label={data.switch.label} words={data.switch.words} on={all} onChange={setAll} />
        <ul aria-hidden="true">
          {Object.entries(data.words).map(([m, word]) => (
            <li key={m}>
              <i data-mark={m} />
              {word}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

// Six feelings as six columns, filled up to their score. The emptiest one is ours to fill.
const Feelings = ({ data }) => {
  const last = data.scores.length - 1;
  return (
    <>
      <ul className="tak-levels">
        {data.scores.map((s, i) => (
          <li key={s.name} style={{ '--value': s.value, '--i': i }} data-on={flag(i === last)}>
            <strong>{s.value.toFixed(1)}</strong>
            <i />
            <b>{s.name}</b>
            <span>{i === last ? data.gap : s.about}</span>
          </li>
        ))}
      </ul>
      <p className="tak-levels-scale">{data.scale}</p>
    </>
  );
};

// Up is what buyers need more, right is what competitors already do well. The corner picked opens up.
const Build = ({ axes, cells }) => {
  const lead = cells.findIndex(c => c.lead);
  const [at, setAt] = useState(lead);
  return (
    <div className="tak-build" style={{ '--cols': at % 2 ? '1fr 1.9fr' : '1.9fr 1fr', '--rows': at > 1 ? '1fr 1.5fr' : '1.5fr 1fr' }}>
      <p>
        <span>{axes.up}</span>
      </p>
      <ul>
        {cells.map((c, i) => (
          <li key={c.name}>
            <button
              type="button"
              aria-pressed={i === at}
              data-lead={flag(i === lead)}
              onClick={() => setAt(i)}
              onPointerEnter={e => e.pointerType === 'mouse' && setAt(i)}
            >
              <b>{c.name}</b>
              <span>
                {c.items.map(t => (
                  <span key={t}>{t}</span>
                ))}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <p>
        <span>{axes.across}</span>
      </p>
    </div>
  );
};

const Competitors = () => {
  const { first, tiers, threats, lenses, sheets, matrix, feelings, build } = COMPETITORS;
  return (
    <>
      <Part id="competitors-1" data={first}>
        <Field tiers={tiers} />
      </Part>
      <Part id="competitors-2" data={threats}>
        <Threats items={threats.items} label={threats.heading} caption={threats.near} />
      </Part>
      <Part id="competitors-3" data={lenses}>
        <Lenses tiles={lenses.tiles} how={lenses.how} />
        <Sub heading={sheets.heading}>
          <Sheets items={sheets.items} />
        </Sub>
      </Part>
      <Part id="competitors-4" data={matrix}>
        <Matrix data={matrix} tiers={tiers} />
      </Part>
      <Part id="competitors-5" data={feelings}>
        <Feelings data={feelings} />
      </Part>
      <Part id="competitors-6" data={build}>
        <Build axes={build.axes} cells={build.cells} />
      </Part>
    </>
  );
};

export default Competitors;
