import { Fragment } from 'react';

import { ringed } from './images';
import { Name } from './parts';
import { Shot } from './Shot';
import Sign from './Sign';
import './figures.css';

// The figures the case studies share. Each takes its words from the project's content file, a few at a
// time, because the drawing does the explaining. A number in a ring marks every point worth looking at.

export const Pin = ({ n, style }) => (
  <span className="cs-pin" style={style} aria-hidden="true">
    {n}
  </span>
);

export const share = (part, whole) => `${(part / whole) * 100}%`;

// So many out of so many, as dots. A hollow dot is one that isn't counted. group: which of the groups in a
// Headcount they are, so they keep its colour.
export const Dots = ({ n, of = n, group = 1 }) => (
  <span className="cs-dots cs-draw" data-group={group} aria-hidden="true">
    {Array.from({ length: of }, (_, i) => (
      <i key={i} data-on={i < n ? '' : undefined} />
    ))}
  </span>
);

// The arrow from one drawing to the next. On phones the drawings are under each other, and so it points down.
export const To = () => (
  <span className="cs-to">
    <Sign name="right" />
  </span>
);

/* ---------- Small drawings ---------- */

// A line drawing. What a shape looks like comes from its class, see figures.css.
export const Drawing = ({ children }) => (
  <svg className="cs-drawing" viewBox="7 4 106 80" aria-hidden="true">
    {children}
  </svg>
);

// Three or four things side by side, each drawn, so it is clear before the words are read.
// items: [{ id, name, text }], and a role when they are people. drawings: the shapes of each, by id.
// to: the one thing they all lead to.
export const Drawn = ({ items, drawings, to }) => (
  <div className="cs-figure cs-drawn">
    <ul data-count={items.length}>
      {items.map(i => (
        <li key={i.id}>
          <Drawing>{drawings[i.id]}</Drawing>
          <div>
            <Name>{i.name}</Name>
            {i.role && <p className="cs-small">{i.role}</p>}
            <p className={i.role ? 'cs-need' : 'cs-small'}>{i.text}</p>
          </div>
        </li>
      ))}
    </ul>
    {to && (
      <div className="cs-drawn-to">
        <svg className="cs-draw" viewBox="0 0 90 10" preserveAspectRatio="none" aria-hidden="true">
          <path d="M15 0C15 6 45 4 45 10M45 0V10M75 0C75 6 45 4 45 10" />
        </svg>
        <To />
        <p>{to}</p>
      </div>
    )}
  </div>
);

/* ---------- Things in order ---------- */

// A line that leaves the row of steps and comes back down at another one. from, to: steps, counted from 0.
// high: how far above the row it goes. shift: how far its left and right ends sit from the start of their steps.
// pin: where its number sits, from 0 at the left end to 1 at the right.
const Arc = ({ from, to, high, shift = [0, 0], pin = 0.5, planned, children }) => {
  const first = Math.min(from, to);
  const last = Math.max(from, to);
  return (
    <span
      className="cs-arc"
      data-way={to > from ? 'on' : 'back'}
      data-planned={planned ? '' : undefined}
      style={{
        gridColumn: `${first + 1} / ${last + 2}`,
        '--of': last - first + 1,
        '--high': `${high}px`,
        '--a': `${shift[0]}px`,
        '--b': `${shift[1]}px`,
        '--pin': pin
      }}
      aria-hidden="true"
    >
      {children}
    </span>
  );
};

// Lines that touch the same stage each get a spot of their own, 20 pixels apart, so they never cross. The
// ones from the left are first, then a loop on the stage itself, then the ones from the right. Among those
// from the right the longest is first, because it goes over the others, and from the left it is last.
const spotsOf = (loops, stage) =>
  loops
    .flatMap(l => [
      { l, side: 0, at: Math.min(l.from, l.to), other: Math.max(l.from, l.to) },
      { l, side: 1, at: Math.max(l.from, l.to), other: Math.min(l.from, l.to) }
    ])
    .filter(e => e.at === stage)
    .sort((a, b) => Math.sign(a.other - stage) - Math.sign(b.other - stage) || b.other - a.other || a.side - b.side);

const endsOf = l => [Math.min(l.from, l.to), Math.max(l.from, l.to)];

// How high each line goes: the short ones stay low, and a line that shares part of the row with another one
// goes above it.
const levelsOf = loops => {
  const levels = new Map();
  [...loops]
    .sort((a, b) => Math.abs(a.from - a.to) - Math.abs(b.from - b.to) || endsOf(a)[0] - endsOf(b)[0])
    .forEach(l => {
      const [a, b] = endsOf(l);
      const below = [...levels].filter(([o]) => endsOf(o)[0] < b && a < endsOf(o)[1]).map(([, level]) => level + 1);
      levels.set(l, Math.max(0, ...below));
    });
  return levels;
};

// stages: [{ name, text }]. loops: [{ from, to, text }], counted from 0. A loop with `planned` hasn't
// happened yet, so its line is dotted.
export const Process = ({ stages, loops }) => {
  const spots = stages.map((_, i) => spotsOf(loops, i));
  const levels = levelsOf(loops);
  // A line's number sits in its middle, unless a higher line comes down there.
  const pin = loop => {
    const middle = (loop.from + loop.to) / 2;
    return loops.some(l => levels.get(l) > levels.get(loop) && endsOf(l).includes(middle)) ? 0.25 : 0.5;
  };
  const shift = (loop, side) =>
    spots[Math[side ? 'max' : 'min'](loop.from, loop.to)].findIndex(e => e.l === loop && e.side === side) * 20;
  return (
    <div className="cs-figure cs-process" style={{ '--n': stages.length }}>
      <div className="cs-row cs-draw">
        {loops.map((l, i) => (
          <Arc key={l.text} {...l} high={40 + levels.get(l) * 44} shift={[shift(l, 0), shift(l, 1)]} pin={pin(l)}>
            <Pin n={i + 1} />
          </Arc>
        ))}
        <ol>
          {stages.map((s, i) => (
            <li key={s.name} style={{ '--node': `${16 + Math.max(0, spots[i].length - 1) * 20}px` }}>
              <Name>{s.name}</Name>
              <p className="cs-small">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
      <ol className="cs-loops">
        {loops.map((l, i) => (
          <li key={l.text}>
            <Pin n={i + 1} />
            <p>{l.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
};

// Numbered steps on one line. items: names, or { name, text, flag }. A flag marks where something was wrong.
// skip: the step people can pass over, and `note` says when.
export const Steps = ({ items, skip, note }) => {
  const list = items.map(s => (typeof s === 'string' ? { name: s } : s));
  const at = list.findIndex(s => s.name === skip);
  return (
    <div
      className="cs-figure cs-steps"
      data-long={list.length > 5 ? '' : undefined}
      data-skip={at > 0 ? '' : undefined}
      style={{ '--n': list.length }}
    >
      <div className="cs-row cs-draw">
        {at > 0 && (
          <Arc from={at - 1} to={at + 1} high={36}>
            <span className="cs-arc-note">{note}</span>
          </Arc>
        )}
        <ol>
          {list.map((s, i) => (
            <li key={s.name} data-hollow={i === at ? '' : undefined} data-flag={s.flag ? '' : undefined}>
              <span className="cs-step">{i + 1}</span>
              <Name>{s.name}</Name>
              {s.text && <p className="cs-small">{s.text}</p>}
              {i === at && <p className="cs-small cs-only-phone">{note}</p>}
              {s.flag && <p className="cs-flag">{s.flag}</p>}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
};

// The same job done two ways, one above the other, so the shorter one shows at a glance.
// lines: [{ name, count, ours, steps: [name] }]
export const Flows = ({ lines }) => {
  const most = Math.max(...lines.map(l => l.steps.length));
  return (
    <div className="cs-figure cs-flows" style={{ '--n': most }}>
      {lines.map(l => (
        <div key={l.name} data-ours={l.ours ? '' : undefined}>
          <h4>
            {l.name} <span>{l.count}</span>
          </h4>
          <ol className="cs-draw">
            {l.steps.map(s => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
};

/* ---------- Numbers ---------- */

// Everyone we spoke to, one dot each. groups: [{ n, name }]
export const Headcount = ({ groups }) => (
  <ul className="cs-headcount">
    {groups.map((g, i) => (
      <li key={g.name}>
        <Dots n={g.n} group={i + 1} />
        {g.n} {g.name}
      </li>
    ))}
  </ul>
);

// A plan for trying something with people: who, then what they have to manage. Each goal is so many of
// them ({ n, of, group }) or a time limit ({ time }). who: [{ n, name }], like Headcount.
export const Trial = ({ who, goals }) => (
  <div className="cs-figure cs-trial">
    <Headcount groups={who} />
    <To />
    <ul>
      {goals.map(g => (
        <li key={g.name}>
          {g.time ? <span className="cs-timer">{g.time}</span> : <Dots n={g.n} of={g.of} group={g.group} />}
          <Name>{g.name}</Name>
          <p className="cs-small">{g.text}</p>
        </li>
      ))}
    </ul>
  </div>
);

// Which way a number should move, as a line that goes there.
const Way = ({ to }) => (
  <svg className="cs-way cs-draw" viewBox="0 0 112 72" aria-hidden="true">
    <circle cx="8" cy={to === 'same' ? 36 : to === 'up' ? 58 : 14} r="4" />
    {to === 'same' ? (
      <path d="M8 36h96M94 29l10 7-10 7" />
    ) : (
      <path d="M8 58C42 56 72 44 104 14M91 17l13-3-4 13" transform={to === 'down' ? 'translate(0 72) scale(1 -1)' : undefined} />
    )}
  </svg>
);

const WAYS = { up: 'Should go up', down: 'Should go down', same: 'Should stay the same' };

// What to look at once people use it, sorted by the way it should move. items: [{ way, metric, text }]
export const Watch = ({ items }) => (
  <div className="cs-figure cs-watch">
    {Object.keys(WAYS)
      .map(way => [way, items.filter(m => m.way === way)])
      .filter(([, metrics]) => metrics.length)
      .map(([way, metrics]) => (
        <div key={way}>
          <Way to={way} />
          <Name>{WAYS[way]}</Name>
          <dl>
            {metrics.map(m => (
              <div key={m.metric}>
                <dt>{m.metric}</dt>
                <dd>{m.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
  </div>
);

export const Key = ({ words }) => (
  <ul className="cs-key" aria-hidden="true">
    {Object.entries(words).map(([mark, name]) => (
      <li key={mark} data-mark={mark}>
        {name}
      </li>
    ))}
  </ul>
);

// Who has what. columns: names, in groups of { name, columns } when they have any. rows: { name, marks, gap },
// with one letter for each column. gap: the row matters, true or a few words on why. ours: the column the
// table is about.
export const Marks = ({ label, columns, ours, rows, words }) => {
  const groups = typeof columns[0] === 'string' ? [{ columns }] : columns;
  const names = groups.flatMap(g => g.columns);
  const used = Object.fromEntries(Object.entries(words).filter(([mark]) => rows.some(r => r.marks.includes(mark))));
  return (
    <div className="cs-figure">
      <table className="cs-marks" aria-label={label} style={{ '--n': names.length }} data-many={names.length > 6 ? '' : undefined}>
        <thead>
          {groups.length > 1 && (
            <tr>
              <td />
              {groups.map(g => (
                <th key={g.name} scope="colgroup" colSpan={g.columns.length}>
                  {g.name}
                </th>
              ))}
            </tr>
          )}
          <tr>
            <td />
            {names.map(c => (
              <th key={c} scope="col" data-ours={c === ours ? '' : undefined}>
                <span>{c}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(r => (
            <tr key={r.name} data-gap={r.gap ? '' : undefined}>
              <th scope="row">
                {r.name}
                {typeof r.gap === 'string' && <span>{r.gap}</span>}
              </th>
              {[...r.marks].map((m, i) => (
                <td key={names[i]} data-mark={m} data-ours={names[i] === ours ? '' : undefined}>
                  <span className="cs-unseen">{words[m]}</span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <Key words={used} />
    </div>
  );
};

/* ---------- People ---------- */

// Two people at the two ends of one line, what is between them, and the same things as each of them sees it.
// ends: [{ name, text }]. pairs: [{ name, a: [word], b: [word] }]
export const Ends = ({ ends, middle, pairs }) => (
  <div className="cs-figure cs-ends">
    <div className="cs-ends-line cs-draw" aria-hidden="true">
      <i />
      <span>{middle}</span>
      <i />
    </div>
    {ends.map(e => (
      <div key={e.name}>
        <h4>{e.name}</h4>
        <p className="cs-small">{e.text}</p>
      </div>
    ))}
    {pairs.map(p => (
      <dl key={p.name}>
        <dt>{p.name}</dt>
        {[p.a, p.b].map((side, i) => (
          <dd key={ends[i].name}>
            <span className="cs-unseen">{ends[i].name}: </span>
            {side.map(t => (
              <span key={t} className="cs-word">
                {t}
              </span>
            ))}
          </dd>
        ))}
      </dl>
    ))}
  </div>
);

// The question that was left behind, and the one asked instead.
export const Asking = ({ no, yes }) => (
  <ul className="cs-asking">
    <li>
      <Sign name="cross" />
      <span className="cs-unseen">Not: </span>
      {no}
    </li>
    <li>
      <Sign name="tick" />
      <span className="cs-unseen">But: </span>
      {yes}
    </li>
  </ul>
);

// Speech bubbles. items: [{ from, id, said, of, text, so }]. so: what it changed. said, of: how many of the
// people said it. drawings: a small drawing for each, by id.
export const Quotes = ({ items, drawings }) => (
  <ul className="cs-quotes" data-count={items.length}>
    {items.map(q => (
      <li key={q.text}>
        {q.from && (
          <div className="cs-from">
            {drawings && <Drawing>{drawings[q.id]}</Drawing>}
            <Name>{q.from}</Name>
            {q.said && (
              <p className="cs-small">
                <Dots n={q.said} of={q.of} />
                {q.said} of {q.of}
              </p>
            )}
          </div>
        )}
        <blockquote>{q.text}</blockquote>
        {q.so && (
          <p>
            <Sign name="right" />
            {q.so}
          </p>
        )}
      </li>
    ))}
  </ul>
);

/* ---------- Screens ---------- */

// How one screen changed, the first version first, with a ring around what changed in each.
//   items: [{ id, name, text }]. pic: gives the picture for an id. last: what the last version is called.
//   boxes: the part of each picture to show, and marks: what its ring goes around, both by id as
//     [x, y, width, height] in the picture's own pixels
//   phones: phone screens, all in one row
export const Versions = ({ items, pic, boxes = {}, marks = {}, last, phones }) => (
  <ol
    className="cs-versions"
    data-count={items.length}
    data-phones={phones ? '' : undefined}
    style={phones && { '--n': items.length }}
  >
    {items.map((v, i) => {
      const image = pic(v.id);
      const box = boxes[v.id] || [0, 0, image.width, image.height];
      const end = i === items.length - 1;
      return (
        <li key={v.id} data-last={end ? '' : undefined}>
          <div className="cs-version">
            <span className="cs-step">{i + 1}</span>
            <Name>{v.name}</Name>
            {end && last && <span className="cs-tag">{last}</span>}
          </div>
          <div className="cs-pinned">
            <Shot {...image} box={box} alt={`Version ${i + 1}, ${v.name}: ${v.text}`} />
            {marks[v.id] && <span className="cs-ring" style={ringed(marks[v.id], box)} />}
          </div>
          <p>{v.text}</p>
        </li>
      );
    })}
  </ol>
);

// A screen with numbered pins, and a few words for each. Phones show the part of the screen each note is
// about instead, because pins would cover a screen that small.
// pins: [{ title, text, at: [x, y], box: [x, y, width, height] }] in the screen's own pixels.
export const Walkthrough = ({ shot, alt, pins }) => (
  <>
    <div className="cs-pinned">
      <Shot {...shot} alt={alt} />
      {pins.map((p, i) => (
        <Pin key={p.title} n={i + 1} style={{ left: share(p.at[0], shot.width), top: share(p.at[1], shot.height) }} />
      ))}
    </div>
    <ol className="cs-notes" data-count={pins.length}>
      {pins.map((p, i) => (
        <li key={p.title}>
          <div className="cs-only-phone">
            <Shot {...shot} box={p.box} alt={`${p.title}: ${alt}`} />
          </div>
          <Pin n={i + 1} />
          <div>
            <h4>{p.title}</h4>
            <p>{p.text}</p>
          </div>
        </li>
      ))}
    </ol>
  </>
);

// Notes, each with the number of its pin. Phones show the part of the screen a note is about.
// near: the picture, the part of it to show and what it is, or nothing.
const Notes = ({ items }) => (
  <ol className="cs-notes" data-count={items.length}>
    {items.map((n, i) => (
      <li key={n.text}>
        {n.near && (
          <div className="cs-only-phone">
            <Shot {...n.near} />
          </div>
        )}
        <Pin n={i + 1} />
        <p>{n.text}</p>
      </li>
    ))}
  </ol>
);

// The screens of one part of the product, each with its name, and pins for the notes under them.
//   items: [{ id, name, text }]. pic: gives the picture for an id. notes: [{ text }]
//   layout.spans: how much of a row of six a screen takes, three if not said, by id
//   layout.pairs: phones show the pictures that take a third two to a row, or all of them if it says 'all'
//   layout.across: how many screens a wide window puts in a row, when they all have the same size
//   layout.boxes: the part of a screen to show, [x, y, width, height] in its own pixels, by id
//   layout.pins: where each note points, in the notes' order: { on: id, at: [x, y], near: a box }.
//     near is the part to show on phones; leave it out when the screen itself is a close-up
//   layout.marks: a ring around a part of a screen, by id, like boxes
//   phones: phone screens, all in one row. beside: puts the notes next to them, as grid columns.
//   steps: the screens follow each other, so each has its number and a line to the next.
export const Screens = ({ items, notes = [], pic, layout = {}, phones, beside, steps }) => {
  const { spans = {}, pairs, across, boxes = {}, marks = {}, pins = [] } = layout;
  const alt = s => (s.text ? `${s.name}: ${s.text}` : s.name);
  const screens = (
    <ul
      className={phones ? 'cs-phones' : 'cs-gallery'}
      data-pairs={pairs}
      data-across={across}
      style={{ '--n': phones ? items.length : across }}
    >
      {items.map((s, n) => {
        const image = pic(s.id);
        const box = boxes[s.id] || [0, 0, image.width, image.height];
        return (
          <li key={s.id} style={spans[s.id] && { '--span': spans[s.id] }}>
            {steps && (
              <div className="cs-version">
                <span className="cs-step">{n + 1}</span>
                <Name>{s.name}</Name>
              </div>
            )}
            <div className="cs-pinned" data-keep="">
              <Shot {...image} box={boxes[s.id]} alt={alt(s)} />
              {marks[s.id] && <span className="cs-ring" style={ringed(marks[s.id], box)} />}
              {pins.map(
                (p, i) =>
                  p.on === s.id && (
                    <Pin key={i} n={i + 1} style={{ left: share(p.at[0] - box[0], box[2]), top: share(p.at[1] - box[1], box[3]) }} />
                  )
              )}
            </div>
            {!steps && <Name>{s.name}</Name>}
            {s.text && <p className="cs-small">{s.text}</p>}
          </li>
        );
      })}
    </ul>
  );
  if (!notes.length) return screens;
  const about = notes.map((n, i) => {
    const { on, near } = pins[i];
    return { ...n, near: near && { ...pic(on), box: near, alt: alt(items.find(s => s.id === on)) } };
  });
  const Group = beside ? 'div' : Fragment;
  return (
    <Group {...(beside && { className: 'cs-beside', style: { '--columns': beside } })}>
      {screens}
      <Notes items={about} />
    </Group>
  );
};

/* ---------- UI kit ---------- */

// kit: { colors, components, contrast }. A component's `span` is its share of a row of six and `rows` how
// many rows it takes. `half` means half a row is enough in a narrow window. `wide` is a strip of small text,
// which a phone shows at a readable size and lets people swipe. `density` is how many picture pixels make
// one pixel on screen, so every part shows at its real size. contrast: [{ what, pair, ratio, result }], each
// shown on the two colours it is about.
export const Kit = ({ kit, pic, density = 1 }) => {
  const parts = kit.components.map(c => ({ ...c, ...pic(`kit/${c.img}`) }));
  const small = parts.filter(c => c.width / density < 200);
  return (
    <>
      <ul className="cs-colors">
        {kit.colors.map(c => (
          <li key={c.hex}>
            <span style={{ background: c.hex }} aria-hidden="true" />
            <Name>{c.name}</Name>
            <p className="cs-small">{c.hex}</p>
          </li>
        ))}
      </ul>
      <ul className="cs-components">
        {parts.map(c => (
          <li
            key={c.label}
            style={{ '--span': c.span, '--rows': c.rows }}
            data-half={c.half ? '' : undefined}
            data-small={small.length > 1 && small.includes(c) ? '' : undefined}
            data-wide={c.wide ? '' : undefined}
          >
            <div>
              <img
                src={c.src}
                alt={c.label}
                width={Math.round(c.width / density)}
                height={Math.round(c.height / density)}
                loading="lazy"
              />
            </div>
            <p>{c.label}</p>
          </li>
        ))}
      </ul>
      <div className="cs-sub">
        <Name>Contrast, measured on the screens</Name>
        <ul className="cs-contrast">
          {kit.contrast.map(c => (
            <li key={c.what}>
              <p style={{ color: c.pair[0], background: c.pair[1] }}>
                <span aria-hidden="true">Aa</span>
                {c.ratio}
              </p>
              <p>{c.what}</p>
              <p className="cs-small">{c.result}</p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};
