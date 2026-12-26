import { Dots, share, To } from '../case/figures';
import { cropped, pictures } from '../case/images';
import { JumpLink } from '../case/jump';
import { Shot } from '../case/Shot';
import Sign from '../case/Sign';
import './figures.css';

// The figures only the Takshila case study has. Each takes its words from
// src/content/takshila.js. The figures every case study shares are in src/components/case/figures.jsx.
const pic = pictures('takshila');

// A photo from the product, or a part of one. box: [x, y, width, height] in its own pixels.
const Photo = ({ name, box, alt = '' }) => {
  const image = pic(name);
  const part = box || [0, 0, image.width, image.height];
  return (
    <span className="tl-photo" style={{ '--ratio': `${part[2]} / ${part[3]}` }}>
      <img {...image} alt={alt} loading="lazy" style={cropped(image, part)} />
    </span>
  );
};

/* ---------- What opens the three projects ---------- */

// Design Studio: an idea still on paper. It lies loose on the band, and straightens when pointed at.
export const SketchArt = () => (
  <span className="tl-art tl-art-sketch" aria-hidden="true">
    <Photo name="know-studio" box={[878, 183, 472, 472]} />
  </span>
);

// Product and checkout: the ring from the top of the Shop page, on the page's own sand.
export const RingArt = () => (
  <span className="tl-art tl-art-ring" aria-hidden="true">
    <img {...pic('festive-ring')} alt="" loading="lazy" />
  </span>
);

// Christmas: the photo at the top of the live home page.
export const ChristmasArt = () => (
  <span className="tl-art tl-art-velvet" aria-hidden="true">
    <img {...pic('christmas-ring')} alt="" loading="lazy" />
  </span>
);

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
  <ul className="tl-stickies tl-loose">
    {items.map(t => (
      <li key={t}>
        <span>{t}</span>
      </li>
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

/* ---------- The problem ---------- */

// Two forces push a person towards something new, two hold them back. An item with `to` is a link to the
// part of the page that answers it.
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
              <p key={t.text || t}>{t.to ? <JumpLink to={t.to}>{t.text}</JumpLink> : t}</p>
            ))}
          </li>
        ))}
      </ul>
    ))}
  </div>
);

// Three photos on a jeweller's table, one for each decision. They lie loose, and the one pointed at comes to
// its place. `tl-loose` is what does it, here and further down. See look.css.
const WORK_PHOTOS = {
  studio: ['studio/three', [500, 100, 940, 590]],
  christmas: ['live/hero', [290, 210, 860, 750]],
  buying: ['product-page-new', [55, 113, 744, 700]]
};

export const WorkPrints = ({ items }) => (
  <ol className="tl-work tl-loose">
    {items.map(p => (
      <li key={p.id}>
        <JumpLink to={p.to}>
          <Photo name={WORK_PHOTOS[p.id][0]} box={WORK_PHOTOS[p.id][1]} />
          <h4>{p.title}</h4>
          <p>{p.text}</p>
        </JumpLink>
      </li>
    ))}
  </ol>
);

/* ---------- Design Studio ---------- */

// Three people at a laptop. The one in the middle is who the Studio is for.
export const Prompters = ({ users, focusLabel }) => (
  <ul className="tl-prompters">
    {users.map(u => (
      <li key={u.id}>
        <img {...pic(`prompt-${u.id}`)} alt={u.alt} loading="lazy" />
        <div>
          <h4>{u.title}</h4>
          {u.focus && <p className="cs-tag">{focusLabel}</p>}
        </div>
      </li>
    ))}
  </ul>
);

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

/* ---------- Product and checkout ---------- */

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

/* ---------- Christmas home page ---------- */

// Every way one section of the home page was drawn, in order.
export const Tries = ({ data }) => (
  <ol className="tl-tries tl-loose">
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
