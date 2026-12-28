import { useLayoutEffect, useRef, useState } from 'react';

import { DESIGN } from '../../../content/sylus';
import { Aside, flag, fly, Part, Sub, View } from './base';

const { research } = DESIGN;
const { rivals, stories } = research;

// Four stories, made like the cards on the real screen. Post on any of them puts its headline into the brief of
// a new post.
const Stories = () => {
  const [at, setAt] = useState(null);
  const from = useRef(null);
  const words = useRef(null);
  const story = stories[at];
  useLayoutEffect(() => {
    if (from.current) fly(words.current, from.current);
  }, [at]);
  return (
    <>
      <ul className="syl-stories" aria-label={research.label}>
        {stories.map((s, i) => (
          <li key={s.source} style={{ '--middle': s.middle }}>
            <View name="trends" box={s.box} />
            <p>
              <b>{s.source}</b>
              <span>{s.ago}</span>
            </p>
            <h4>{s.title}</h4>
            <ul>
              {s.tags.map(t => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <p>
              <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
                <path d="m1.5 11 4-4 2.5 2.5L14 4M10 4h4v4" />
              </svg>
              {s.reach} {research.reach}
            </p>
            <button
              type="button"
              aria-pressed={i === at}
              aria-label={`${research.post.long}: ${s.title}`}
              onClick={e => {
                from.current = e.currentTarget.closest('li').querySelector('h4').getBoundingClientRect();
                setAt(i);
              }}
            >
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                <path d="M8 3v10M3 8h10" />
              </svg>
              {research.post.label}
            </button>
          </li>
        ))}
      </ul>
      <div className="syl-idea" data-on={flag(story)}>
        <h4>{research.ask}</h4>
        <div aria-live="polite">
          {story ? (
            <p key={story.source} ref={words}>
              {story.title}
              <span>
                {research.from} {story.source}
              </span>
            </p>
          ) : (
            <p>{research.empty}</p>
          )}
        </div>
      </div>
    </>
  );
};

const { columns, rows } = rivals;
const most = id => Math.max(...rows.map(r => r[id]));

// The competitors in one table. A column that is pressed puts its leader on top, and the rows change places.
const Rivals = () => {
  const [by, setBy] = useState(null);
  const body = useRef(null);
  const before = useRef(null);
  const order = by ? [...rows].sort((a, b) => b[by] - a[by]) : rows;
  const sort = id => {
    before.current = new Map([...body.current.children].map(r => [r.dataset.row, r.getBoundingClientRect()]));
    setBy(id);
  };
  useLayoutEffect(() => {
    if (before.current) [...body.current.children].forEach(r => fly(r, before.current.get(r.dataset.row)));
  }, [by]);
  return (
    <Sub heading={rivals.heading}>
      <table className="syl-rivals">
        <thead>
          <tr>
            <td />
            {columns.map(c => (
              <th key={c.id} scope="col" aria-sort={by === c.id ? 'descending' : undefined}>
                <button type="button" onClick={() => sort(c.id)} title={`${rivals.sort} ${c.name.toLowerCase()}`}>
                  {c.name}
                  <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
                    <path d="M6 2v8M2.5 6.5 6 10l3.5-3.5" />
                  </svg>
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody ref={body}>
          {order.map((r, i) => (
            <tr key={r.name} data-row={r.name} data-you={flag(r.you)}>
              <th scope="row">
                {r.name} {r.you && <span>{r.you}</span>}
              </th>
              {columns.map(c => (
                <td key={c.id} data-first={flag(by === c.id && i === 0)}>
                  {r[c.id]}
                  {c.unit}
                  <i aria-hidden="true" style={{ '--part': r[c.id] / most(c.id) }} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="syl-small">{rivals.note}</p>
    </Sub>
  );
};

const Research = () => (
  <Part id={research.id} data={research}>
    <Aside>{research.why}</Aside>
    <Stories />
    <Rivals />
  </Part>
);

export default Research;
