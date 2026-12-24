import { Dots, Pin, share, To } from '../case/figures';
import { pictures } from '../case/images';
import { Shot } from '../case/Shot';
import Sign from '../case/Sign';
import './figures.css';

// The figures only the Takshila case study has, in page order. Each takes its words from
// src/content/takshila.js. The figures every case study shares are in src/components/case/figures.jsx.
const pic = pictures('takshila');

/* ---------- Product ---------- */

// Three people, and the piece that goes from one to the next.
export const People = ({ items }) => (
  <ol className="tl-people">
    {items.map((p, i) => (
      <li key={p.id}>
        <span>
          <img {...pic(`user-${p.id}`)} alt={p.alt} loading="lazy" />
          {i < items.length - 1 && <To />}
        </span>
        <div>
          <h4>{p.title}</h4>
          <p className="cs-small">{p.text}</p>
        </div>
      </li>
    ))}
  </ol>
);

/* ---------- Research ---------- */

// What we didn't know: an empty outline each.
export const Unknowns = ({ items }) => (
  <ul className="tl-unknowns">
    {items.map(q => (
      <li key={q}>{q}</li>
    ))}
  </ul>
);

// How many people, notes, shops and papers.
export const Methods = ({ items }) => (
  <ul className="cs-figure tl-methods">
    {items.map(m => (
      <li key={m.name}>
        <strong>{m.n}</strong>
        <span>{m.name}</span>
      </li>
    ))}
  </ul>
);

// From anyone who buys jewelry, through our checks, to the people we spoke to.
export const Screener = ({ data }) => (
  <div className="cs-figure tl-screener">
    <div>
      <h4>{data.everyone}</h4>
      <Dots n={0} of={40} />
    </div>
    <To />
    <div>
      <h4>{data.checksHeading}</h4>
      <ul>
        {data.checks.map(c => (
          <li key={c}>
            <Sign name="tick" />
            {c}
          </li>
        ))}
      </ul>
    </div>
    <To />
    <div>
      <h4>{data.peopleHeading}</h4>
      <ul>
        {data.people.map(g => (
          <li key={g.name}>
            {g.n} {g.name}
            <Dots n={g.n} />
          </li>
        ))}
      </ul>
    </div>
  </div>
);

const INCOME = { from: 50, to: 300, ticks: [100, 150, 200, 250] };
const onScale = v => share(v - INCOME.from, INCOME.to - INCOME.from);

export const IncomeChart = ({ profiles }) => (
  <div className="cs-figure tl-income">
    <div aria-hidden="true">
      {INCOME.ticks.map(t => (
        <span key={t} style={{ left: onScale(t) }}>
          <i>${t}K</i>
        </span>
      ))}
    </div>
    <ul>
      {profiles.map(p => (
        <li key={p.name}>
          <div>
            <h5>{p.name}</h5>
            <p className="cs-small">{p.text}</p>
          </div>
          <div>
            <span
              className="cs-draw"
              data-open={p.to ? undefined : ''}
              style={{ left: onScale(p.from), right: p.to ? onScale(INCOME.from + INCOME.to - p.to) : 0 }}
            >
              {p.income}
            </span>
          </div>
        </li>
      ))}
    </ul>
  </div>
);

export const Stickies = ({ items }) => (
  <ul className="tl-stickies">
    {items.map(t => (
      <li key={t}>{t}</li>
    ))}
  </ul>
);

// Each job reads across: when I'm …, I want …, so …
export const Jobs = ({ head, groups }) => (
  <div className="cs-figure tl-jobs">
    <p aria-hidden="true">
      {head.map(h => (
        <span key={h}>{h}</span>
      ))}
    </p>
    {groups.map(g => (
      <div key={g.kind}>
        <h4>{g.kind}</h4>
        <ul>
          {g.items.map(job => (
            <li key={job[0]}>
              {job.map((part, i) => (
                <span key={part}>
                  <span className="cs-unseen">{head[i]}: </span>
                  {part}
                </span>
              ))}
            </li>
          ))}
        </ul>
      </div>
    ))}
  </div>
);

// Two forces push a person towards something new, two hold them back.
export const Forces = ({ data }) => (
  <div className="tl-forces">
    <p>
      <span>{data.from}</span>
      <i />
      <span>{data.to}</span>
    </p>
    {['towards', 'back'].map(way => (
      <ul key={way} data-way={way}>
        {data[way].map(f => (
          <li key={f.name} data-focus={f.focus ? '' : undefined}>
            <h4>{f.name}</h4>
            {f.items.map(t => (
              <p key={t}>{t}</p>
            ))}
          </li>
        ))}
      </ul>
    ))}
  </div>
);

/* ---------- Competitors ---------- */

// The darker the names, the closer they are to what we do.
export const Tiers = ({ tiers }) => (
  <ul className="tl-tiers">
    {tiers.map(t => (
      <li key={t.tier}>
        <h4>{t.tier}</h4>
        <p className="cs-small">{t.text}</p>
        <ul>
          {t.names.map(n => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </li>
    ))}
  </ul>
);

export const Score = ({ value }) => (
  <span className="tl-score">
    <Dots n={value} of={5} />
    {value} of 5
  </span>
);

const Bar = ({ part, whole }) => (
  <span className="tl-track" aria-hidden="true">
    <i className="cs-draw" style={{ width: share(part, whole) }} />
  </span>
);

// One competitor through all eight lenses.
export const ReportCard = ({ tiles }) => (
  <ul className="tl-report">
    {tiles.map(t => (
      <li key={t.name}>
        <h4>{t.name}</h4>
        {t.score && <Score value={t.score} />}
        {t.figure && <strong>{t.figure}</strong>}
        {t.bar && <Bar part={t.bar[0]} whole={t.bar[1]} />}
        {t.lacks?.map(l => (
          <p key={l}>
            <Sign name="cross" />
            <span className="cs-unseen">No </span>
            {l}
          </p>
        ))}
        {t.text && <p className={t.figure && 'cs-small'}>{t.text}</p>}
      </li>
    ))}
  </ul>
);

export const Feelings = ({ data }) => (
  <div className="cs-figure tl-feelings">
    <ul>
      {data.scores.map((s, i) => (
        <li key={s.name}>
          <h4>{s.name}</h4>
          <p className="cs-small">{s.about}</p>
          <span className="tl-track">
            <i className="cs-draw" style={{ width: share(s.value, 5) }} aria-hidden="true" />
            <strong>{s.value.toFixed(1)}</strong>
          </span>
          {i === data.scores.length - 1 && <p>{data.gap}</p>}
        </li>
      ))}
    </ul>
    <p className="cs-small">{data.scale}</p>
  </div>
);

// Up is what buyers need more, right is what competitors already do well.
export const BuildGrid = ({ axes, cells }) => (
  <div className="tl-build">
    <p>
      <span>{axes.up}</span>
    </p>
    <ul>
      {cells.map(c => (
        <li key={c.name} data-lead={c.lead ? '' : undefined}>
          <h4>{c.name}</h4>
          {c.items.map(i => (
            <p key={i}>{i}</p>
          ))}
        </li>
      ))}
    </ul>
    <p>
      <span>{axes.across}</span>
    </p>
  </div>
);

/* ---------- North Star ---------- */

// frame: this photo has a frame drawn into it, so zoom past it.
const Ring = ({ name, frame }) => (
  <span className="tl-ring" data-frame={frame ? '' : undefined}>
    <img {...pic(name)} alt="" loading="lazy" />
  </span>
);

const RINGS = [
  { name: 'opt-main' },
  { name: 'opt-white', frame: true },
  { name: 'opt-rose', frame: true },
  { name: 'opt-yellow-3', frame: true }
];

// Four designs on screen, and the fifth one that only exists in someone's head.
export const Guess = ({ data }) => (
  <div className="cs-figure tl-guess">
    <h4>{data.label}</h4>
    <ol>
      <li>
        <span className="tl-guess-rings">
          {RINGS.map(r => (
            <Ring key={r.name} {...r} />
          ))}
        </span>
        <p>{data.shown}</p>
      </li>
      <li>
        <To />
        <p className="tl-guess-none">{data.fifth}</p>
      </li>
      <li>
        <To />
        <p>{data.end}</p>
      </li>
    </ol>
  </div>
);

export const OptionCounts = ({ counts, directions }) => (
  <ul className="tl-options">
    {counts.map(c => (
      <li key={c.name} data-chosen={c.chosen ? '' : undefined}>
        <div>
          {RINGS.slice(0, c.n).map((ring, i) =>
            c.chosen ? (
              <figure key={ring.name}>
                <Ring {...ring} />
                <figcaption>{directions[i]}</figcaption>
              </figure>
            ) : (
              <Ring key={ring.name} {...ring} />
            )
          )}
        </div>
        <h4>{c.name}</h4>
        <p className="cs-small">{c.text}</p>
      </li>
    ))}
  </ul>
);

// The community feed, cropped around its Load More button. All numbers are pixels of the screenshot.
const FEED = { box: [0, 0, 1075, 795], button: [494, 421, 87, 47] };

export const Checkpoint = ({ alt, mark }) => {
  const [, top, w, h] = FEED.box;
  const [x, y, bw, bh] = FEED.button;
  return (
    <div className="cs-pinned">
      <Shot {...pic('screen-checkpoint')} box={FEED.box} alt={alt} />
      <span
        className="cs-ring"
        style={{ left: share(x, w), top: share(y - top, h), width: share(bw, w), height: share(bh, h) }}
      >
        <span>{mark}</span>
      </span>
    </div>
  );
};

/* ---------- Festive season ---------- */

// The old and the new product page. A number marks the place of the same choice on both.
export const ProductPages = ({ data }) => (
  <div className="cs-pair">
    {[
      { side: 'before', label: 'Before', picture: pic('product-page-old'), alt: data.beforeAlt },
      { side: 'after', label: 'After', picture: pic('product-page-new'), alt: data.afterAlt }
    ].map(({ side, label, picture, alt }) => (
      <figure key={side}>
        <figcaption>{label}</figcaption>
        <div className="cs-pinned" data-keep="">
          <Shot {...picture} ratio="4 / 5" alt={alt} />
          {data.choices.map(
            (c, i) => c[side] && <Pin key={c.title} n={i + 1} style={{ left: share(c[side][0], 1440), top: share(c[side][1], 1800) }} />
          )}
        </div>
      </figure>
    ))}
  </div>
);

export const ProductChoices = ({ choices }) => (
  <ol className="tl-choices">
    {choices.map((c, i) => (
      <li key={c.title} id={c.id}>
        <Shot {...pic('product-page-new')} box={c.box} alt={`${c.title}, on the new product page`} />
        <Pin n={i + 1} />
        <div>
          <h4>{c.title}</h4>
          <p className="cs-small">{c.text}</p>
        </div>
      </li>
    ))}
  </ol>
);

// One dot per click. Hollow dots are the clicks only some people needed.
export const Clicks = ({ rows }) => (
  <ul className="cs-figure tl-clicks">
    {rows.map(r => (
      <li key={r.label} data-after={r.after ? '' : undefined}>
        <span>{r.label}</span>
        <strong>{r.value}</strong>
        <span className="cs-dots cs-draw" aria-hidden="true">
          {Array.from({ length: r.clicks }, (_, i) => (
            <i key={i} data-on={i < r.sure ? '' : undefined} />
          ))}
        </span>
      </li>
    ))}
  </ul>
);

// What each space is for, before and after.
export const Split = ({ data }) => (
  <div className="cs-figure tl-split">
    {[
      ['Before', data.before],
      ['Now', data.now]
    ].map(([when, spaces]) => (
      <div key={when}>
        <h4>{when}</h4>
        {when === 'Now' && <To />}
        <ul>
          {spaces.map(s => (
            <li key={s.name} data-fresh={s.fresh ? '' : undefined}>
              <h5>{s.name}</h5>
              <p>
                {s.items.map(i => (
                  <span key={i}>{i}</span>
                ))}
              </p>
            </li>
          ))}
        </ul>
      </div>
    ))}
  </div>
);

/* ---------- Redesign ---------- */

// The kind of gaps I found between a design and its build. Each pair is drawn in figures.css.
export const Gaps = ({ data }) => (
  <div className="cs-figure tl-gaps">
    <ul>
      {data.gaps.map(g => (
        <li key={g.id}>
          <h4>{g.name}</h4>
          <dl>
            {['designed', 'built'].map(side => (
              <div key={side}>
                <dd data-gap={`${g.id}-${side}`} aria-hidden="true">
                  {g.id === 'font' ? 'Aa' : <Sign name="tick" />}
                </dd>
                <dt className="cs-small">{data.labels[side]}</dt>
              </div>
            ))}
          </dl>
        </li>
      ))}
    </ul>
    <p className="cs-small">{data.note}</p>
    <div>
      <Sign name="again" />
      <h4>{data.sync.name}</h4>
      <ul>
        {data.sync.items.map(i => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </div>
  </div>
);

/* ---------- Iterations ---------- */

// Every way one section of the home page was drawn, in order.
export const Tries = ({ data }) => (
  <ol className="tl-tries">
    {data.items.map((name, i) => (
      <li key={name} data-picked={name === data.picked ? '' : undefined}>
        <Shot {...pic(`iterations/rings-${i + 1}`)} ratio="8 / 5" alt={`The engagement ring section, version ${i + 1}: ${name}`} />
        <h4>
          {i + 1}. {name}
        </h4>
        {name === data.picked && <p className="cs-small">{data.note}</p>}
      </li>
    ))}
  </ol>
);
