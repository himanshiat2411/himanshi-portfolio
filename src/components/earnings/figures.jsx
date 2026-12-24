import { Dots, Drawing, Drawn, share } from '../case/figures';
import { Name } from '../case/parts';
import Sign from '../case/Sign';
import './figures.css';

// Figures only the Earnings Season Desk case study uses. A yellow highlight always means the same
// thing: a person has checked this.

/* ---------- Small drawings ---------- */

// The three problems. Each part of the design repeats the drawing of the one it solves.
const PROBLEMS = {
  // One person, and a line to each of the five places: a page, a terminal, a sheet, a chat and a tracker.
  scattered: (
    <>
      <path className="d-faint" d="M60 52L24 24M60 52L96 24M60 52L24 70M60 52L96 70M60 52V20" />
      <path className="d-sheet" d="M8 6h18l6 6v24H8zM46 6h28v20H46zM88 8h24v26H88zM8 58h24v16H20l-6 6v-6H8zM88 56h24v24H88z" />
      <path d="M14 18h12M14 24h12M14 30h7M51 20l6-7 5 4 7-6M96 8v26M104 8v26M88 17h24M88 25h24M14 66h12M94 63h.1M94 68h.1M94 73h.1M99 63h8M99 68h8M99 73h8" />
      <circle className="d-full" cx="60" cy="52" r="8" />
    </>
  ),
  // Two people on one company, and nobody on the next.
  missed: (
    <>
      <path className="d-sheet" d="M8 44h44v36H8zM68 44h44v36H68z" />
      <path d="M16 54h20M16 62h28M16 70h16M76 54h20M76 62h28M76 70h16" />
      <circle className="d-full" cx="20" cy="22" r="9" />
      <circle className="d-full" cx="42" cy="22" r="9" />
      <circle cx="90" cy="22" r="9" strokeDasharray="4 4.5" />
    </>
  ),
  // A list of numbers. One is wrong, and nothing on it says so.
  unchecked: (
    <>
      <path className="d-sheet" d="M8 8h104v72H8z" />
      <path className="d-faint" d="M8 32h104M8 56h104" />
      <path d="M18 20h22M18 44h30M18 68h18M62 20h18M62 68h18" />
      <rect className="d-full" x="58" y="37" width="26" height="14" rx="3" />
      <path strokeDasharray="3.5 3.5" d="M93 20a6 6 0 1 1 12 0a6 6 0 1 1-12 0M93 44a6 6 0 1 1 12 0a6 6 0 1 1-12 0M93 68a6 6 0 1 1 12 0a6 6 0 1 1-12 0" />
    </>
  )
};

export const Problems = ({ items }) => <Drawn items={items} drawings={PROBLEMS} />;

export const Solves = ({ problem }) => (
  <>
    <Drawing>{PROBLEMS[problem.id]}</Drawing>
    <span>
      Solves <strong>{problem.solves}</strong>
    </span>
  </>
);

// The four words the page can't do without.
const WORDS = {
  // Every broker's forecast, and the line through their middle.
  consensus: (
    <>
      <path className="d-line" d="M8 44h104" />
      <circle cx="20" cy="28" r="5" />
      <circle cx="40" cy="58" r="5" />
      <circle cx="60" cy="33" r="5" />
      <circle cx="80" cy="62" r="5" />
      <circle cx="100" cy="39" r="5" />
    </>
  ),
  // The bar stops short of the line it was expected to reach.
  surprise: (
    <>
      <path className="d-faint" d="M8 80h104" />
      <path strokeDasharray="5 5" d="M8 16h104" />
      <path className="d-full" d="M24 80V48a4 4 0 0 1 4-4h28a4 4 0 0 1 4 4v32z" />
      <path className="d-line" d="M84 20v20M78 26l6-6 6 6M78 34l6 6 6-6" />
    </>
  ),
  // What has happened, and what the company says comes next.
  guidance: (
    <>
      <path className="d-faint" d="M60 8v72" />
      <path className="d-line" d="M8 68l26-16 26-20" />
      <path strokeDasharray="5 5" d="M66 30l46-8" />
      <path className="d-line" strokeDasharray="5 5" d="M66 34l46 18" />
      <circle className="d-full" cx="60" cy="32" r="6" />
    </>
  ),
  // News about one company that lands on another.
  'read-across': (
    <>
      <rect className="d-full" x="8" y="40" width="36" height="40" rx="4" />
      <rect className="d-sheet" x="76" y="40" width="36" height="40" rx="4" />
      <path d="M84 52h20M84 60h20M84 68h12" />
      <path className="d-line" d="M26 32C32 8 84 8 92 28M85 24l8 6 5-9" />
    </>
  )
};

export const Terms = ({ items }) => <Drawn items={items} drawings={WORDS} />;

// What each of the four people needs, not what they look like.
const NEEDS = {
  // A quarter past six.
  Priya: (
    <>
      <circle className="d-sheet" cx="60" cy="44" r="35" />
      <path className="d-faint" d="M60 14v6M60 68v6M30 44h6M84 44h6" />
      <path className="d-line" strokeWidth="3" d="M60 44h20M60 44l-2 15" />
      <circle className="d-full" cx="60" cy="44" r="3.5" />
    </>
  ),
  // Looking closely at a page that isn't his.
  Karan: (
    <>
      <path className="d-sheet" d="M24 8h42l12 12v60H24zM66 8v12h12" />
      <path className="d-faint" d="M34 30h30M34 40h18M34 62h20" />
      <circle className="d-open" cx="72" cy="50" r="17" />
      <path className="d-line" strokeWidth="4" d="M85 63l15 15" />
      <path d="M64 47h16M64 54h10" />
    </>
  ),
  // The news about one company reaches the one she looks after.
  Anita: (
    <>
      <path className="d-sheet" d="M8 26h38v36H8zM74 26h38v36H74z" />
      <path className="d-line" d="M15 36l7 7 5-4 11 12M38 45v6h-6M46 44h22M62 38l6 6-6 6" />
      <path d="M82 38h16M82 46h22M82 54h12" />
      <circle className="d-full" cx="112" cy="26" r="8" />
    </>
  ),
  // Ten seconds.
  David: (
    <>
      <circle className="d-sheet" cx="60" cy="50" r="31" />
      <path className="d-line" d="M53 8h14M60 8v11M84 24l5-5" />
      <path className="d-line" strokeWidth="4" d="M60 19a31 31 0 0 1 26.8 15.5" />
      <text className="d-dark" x="60" y="56" fontSize="18" style={{ fontSize: 18 }}>
        10 s
      </text>
    </>
  )
};

export const People = ({ items }) => <Drawn items={items.map(p => ({ id: p.name, ...p }))} drawings={NEEDS} />;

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

// Everyone around the work, as rings that share their lowest point, so each one has a band of its own to
// point at. rings: from the outside in, [{ name, who, gets }]
export const Rings = ({ rings }) => (
  <div className="cs-figure ed-rings">
    <svg viewBox="0 0 520 400" aria-hidden="true">
      {rings.map((r, i) => (
        <circle key={r.name} cx="200" cy={200 + i * 50} r={196 - i * 50} />
      ))}
      {rings.map((r, i) => (
        <g key={r.name}>
          <path d={`M200 ${50 + i * 100}H520`} />
          <circle cx="200" cy={50 + i * 100} r="5" />
        </g>
      ))}
    </svg>
    <ul>
      {rings.map(r => (
        <li key={r.name}>
          <div>
            <h4>{r.name}</h4>
            <p className="cs-small">{r.who}</p>
          </div>
          <p>{r.gets}</p>
        </li>
      ))}
    </ul>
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
// away: the empty chair of the person who would know.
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
        {f.away && (
          <p className="ed-away">
            <svg viewBox="0 0 56 56" width="56" height="56" aria-hidden="true">
              <circle cx="28" cy="28" r="26" />
              <path d="M36 22a8 8 0 1 1-16 0a8 8 0 1 1 16 0M14 43c2-8 7-11 14-11s12 3 14 11" />
            </svg>
            {f.away}
          </p>
        )}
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
