import { Dots, share } from '../case/figures';
import { Name } from '../case/parts';
import Sign from '../case/Sign';
import './figures.css';

// Figures only the Earnings Season Desk case study uses. A yellow highlight always means the same
// thing: a person has checked this.

// Which of the three problems a part of the design solves.
export const Solves = ({ problem }) => (
  <span>
    Solves <strong>{problem.solves}</strong>
  </span>
);

/* ---------- The problem ---------- */

// Every place an analyst opens today, each with a line to the one page that takes over.
export const Places = ({ items, one }) => (
  <div className="ed-places">
    <ul>
      {items.map(p => (
        <li key={p.name}>
          <strong>{p.name}</strong>
          {p.text}
        </li>
      ))}
    </ul>
    <svg className="cs-draw" viewBox={`0 0 100 ${items.length}`} preserveAspectRatio="none" aria-hidden="true">
      {items.map((p, i) => (
        <path key={p.name} d={`M0 ${i + 0.5}C50 ${i + 0.5} 50 ${items.length / 2} 100 ${items.length / 2}`} />
      ))}
    </svg>
    <div>
      <h4>{one.name}</h4>
      <p>{one.text}</p>
    </div>
  </div>
);

/* ---------- The research ---------- */

// What each tool has, as a solid block, and what is missing from it, as an empty one. The last row is mine.
export const Tools = ({ data }) => (
  <div className="cs-figure">
    <table className="ed-tools">
      <thead>
        <tr>
          <td />
          <th scope="col">{data.has}</th>
          <th scope="col">{data.lacks}</th>
        </tr>
      </thead>
      <tbody>
        {[...data.items, { ...data.mine, ours: true }].map(t => (
          <tr key={t.name} data-ours={t.ours ? '' : undefined}>
            <th scope="row">{t.name}</th>
            <td>
              <span>
                <Sign name="tick" />
                {t.has}
              </span>
            </td>
            <td>
              <span>
                <Sign name={t.ours ? 'tick' : 'cross'} />
                {t.lacks}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

// How many answers out of ten each of them got right. scores: [{ name, of10, show }]
export const Scores = ({ label, scores, note }) => (
  <div className="cs-figure ed-scores">
    <dl aria-label={label}>
      {scores.map(s => (
        <div key={s.name}>
          <dt>{s.name}</dt>
          <dd>
            <Dots n={s.of10} of={10} />
            {s.show}
          </dd>
        </div>
      ))}
    </dl>
    <p className="cs-small">
      {label}. {note}
    </p>
  </div>
);

/* ---------- One morning ---------- */

// The case in three facts. bars: two values that share a scale, the first one is the longest.
// away: where the person who would know is.
export const Facts = ({ items }) => (
  <ul className="cs-figure ed-facts">
    {items.map(f => (
      <li key={f.id}>
        <strong>{f.value}</strong>
        <p>{f.name}</p>
        {f.bars && (
          <dl>
            {f.bars.map(b => (
              <div key={b.name}>
                <dt>{b.name}</dt>
                <dd>{b.show}</dd>
                <i className="cs-draw" style={{ width: share(b.value, f.bars[0].value) }} aria-hidden="true" />
              </div>
            ))}
          </dl>
        )}
        {f.away && <p className="ed-away">{f.away}</p>}
      </li>
    ))}
  </ul>
);

// The whole morning to scale, and under it who had the company when.
export const Morning = ({ clock, legs }) => (
  <div className="cs-figure ed-morning">
    <div className="ed-clock" style={{ '--used': share(clock.used, clock.all) }}>
      <p>
        <time>{clock.from}</time>
        {clock.start}
      </p>
      <p>
        <time>{clock.signed}</time>
        {clock.done}
      </p>
      <p>
        <time>{clock.to}</time>
        {clock.end}
      </p>
      <div className="cs-draw">
        <i />
        <span>{clock.spare}</span>
      </div>
    </div>
    <ol>
      {legs.map(l => (
        <li key={l.who}>
          <h4>{l.who}</h4>
          <p className="cs-small">{l.role}</p>
          <ol>
            {l.events.map(e => (
              <li key={e.time} data-checked={e.mark ? '' : undefined}>
                <time>{e.time}</time>
                <span>{e.text}</span>
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ol>
  </div>
);

/* ---------- The design ---------- */

// Bars that start where the one before them ended, and the total under them.
export const Score = ({ data }) => {
  const total = data.parts.reduce((sum, p) => sum + p.value, 0);
  const rows = data.parts.map((p, i) => ({ ...p, from: data.parts.slice(0, i).reduce((sum, q) => sum + q.value, 0) }));
  return (
    <div className="cs-sub">
      <Name>{data.heading}</Name>
      <dl className="cs-figure ed-score">
        {[...rows, { name: data.total, value: total, from: 0, total: true }].map(r => (
          <div key={r.name} data-total={r.total ? '' : undefined}>
            <dt>{r.name}</dt>
            <dd style={{ '--from': share(r.from, total), '--size': share(r.value, total) }}>
              <i className="cs-draw" aria-hidden="true" />
              {r.value.toFixed(1)}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
};

// Two readings of one number on the same scale, and how far each is from the forecast.
const SCALE = { from: 10, to: 13.4 };
const at = value => share(value - SCALE.from, SCALE.to - SCALE.from);

export const Margin = ({ data }) => (
  <div className="cs-sub">
    <Name>{data.heading}</Name>
    <div className="cs-figure ed-margin" style={{ '--forecast': at(data.forecast) }}>
      <p>
        <span>
          {data.forecastName} {data.forecast}%
        </span>
      </p>
      <dl>
        {data.rows.map(r => (
          <div key={r.name} data-checked={r.checked ? '' : undefined}>
            <dt>
              {r.name}
              <span>{r.sum}</span>
            </dt>
            <dd style={{ '--value': at(r.value) }}>
              <strong>{r.value.toFixed(1)}%</strong>
              <span>{r.gap}</span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </div>
);

// The four keys, and the one that isn't there.
export const Keys = ({ items, missing }) => (
  <ul className="ed-keys">
    {items.map(k => (
      <li key={k.key} data-checked={k.checked ? '' : undefined}>
        <kbd>{k.key}</kbd>
        {k.name}
      </li>
    ))}
    <li data-missing="">
      <kbd>
        <del>{missing.name}</del>
      </kbd>
      {missing.text}
    </li>
  </ul>
);

/* ---------- What the review changed ---------- */

const Chip = ({ children }) => <span className="ed-chip">{children}</span>;
const Press = ({ children, look }) => (
  <span className="ed-press" data-look={look}>
    {children}
  </span>
);

const Column = ({ way, items }) => (
  <span className="ed-column" data-way={way}>
    {items.map(t => (
      <span key={t}>{t}</span>
    ))}
  </span>
);

// Each fix the way it looked in version 2 and in version 3, with the words from the wireframes.
const FIXES = {
  button: [
    <Chip key="a">On leave</Chip>,
    <>
      <Chip>On leave</Chip>
      <Press>Assign cover</Press>
    </>
  ],
  align: [
    <Column key="a" way="start" items={['9,200', '85', '8,234']} />,
    <Column key="b" way="end" items={['9,200', '85', '8,234']} />
  ],
  grey: [
    <span key="a" className="ed-grey">
      Lumen Retail
    </span>,
    <span key="b" className="ed-grey" data-fixed="">
      Lumen Retail
    </span>
  ],
  words: [
    <>
      <Chip>AI unsure</Chip>
      <Chip>Low conf.</Chip>
      <Chip>Low confidence</Chip>
    </>,
    <Chip key="b">Low confidence</Chip>
  ],
  blocked: [
    <Press key="a" look="off">
      Set view
    </Press>,
    <ol key="b" className="ed-next">
      <li>Read</li>
      <li data-now="">Check numbers</li>
      <li>Set view</li>
    </ol>
  ],
  black: [
    <span key="a" className="ed-blocks">
      <i data-on="" />
      <i data-on="" />
      <i data-on="" />
      <i data-on="" />
    </span>,
    <span key="b" className="ed-blocks">
      <i />
      <i />
      <i />
      <i data-on="" />
    </span>
  ]
};

// items: [{ id, name }]
export const Fixes = ({ items }) => (
  <ul className="ed-fixes">
    {items.map(f => (
      <li key={f.id}>
        <Name>{f.name}</Name>
        <div>
          {FIXES[f.id].map((look, i) => (
            <div key={i ? 'after' : 'before'}>
              <span className="cs-unseen">{i ? 'Version 3: ' : 'Version 2: '}</span>
              {look}
            </div>
          ))}
          <Sign name="right" />
        </div>
      </li>
    ))}
  </ul>
);

// The six screens for a morning that doesn't go to plan, with the words from the wireframes.
// items: [{ id, name, chip, title, text, share, action, saved }]
export const BadDay = ({ items }) => (
  <ul className="ed-states">
    {items.map(s => (
      <li key={s.id}>
        <div>
          {s.saved ? (
            <p className="ed-saved">
              {s.saved}
              <span>{s.action}</span>
            </p>
          ) : (
            <>
              {s.chip && <Chip>{s.chip}</Chip>}
              {s.title && <p className="ed-title">{s.title}</p>}
              {s.text && <p>{s.text}</p>}
              {s.done && (
                <span className="ed-progress">
                  <i className="cs-draw" style={{ width: share(...s.done) }} />
                </span>
              )}
              {s.action && <Press look="quiet">{s.action}</Press>}
            </>
          )}
        </div>
        <Name>{s.name}</Name>
      </li>
    ))}
  </ul>
);

/* ---------- The outcome ---------- */

// What each person needed, and what the design gives them.
export const Gets = ({ needs, gets, items }) => (
  <div className="cs-figure">
    <table className="ed-gets">
      <thead>
        <tr>
          <td />
          <th scope="col">{needs}</th>
          <th scope="col">{gets}</th>
        </tr>
      </thead>
      <tbody>
        {items.map(p => (
          <tr key={p.name}>
            <th scope="row">{p.name}</th>
            <td>{p.needs}</td>
            <td>
              <Sign name="right" />
              {p.gets}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
