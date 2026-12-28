import { useState } from 'react';

import { DESIGN } from '../../../content/sylus';
import { Aside, flag, Look, Part, useTurned, within } from './base';

const { planner } = DESIGN;
const { brief, mix, often, screens } = planner;

// The four formats, drawn the way the planner draws them.
const FORMS = {
  image: 'M3 4h14v12H3zM3 13l4-4 4 4 2-2 4 4M12.5 7.5h.01',
  carousel: 'M6 4h8v12H6zM3 6v8M17 6v8',
  video: 'M3 4h14v12H3zM8.5 7.5v5l4-2.5z',
  reel: 'M5.5 3h9v14h-9zM8.7 7.8v4.4l3.4-2.2z'
};
const Form = ({ id }) => (
  <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
    <path d={FORMS[id]} />
  </svg>
);

// Shares `posts` out by the mix, so that the parts are whole and add up.
const share = (counts, posts) => {
  const sum = counts.reduce((a, b) => a + b, 0);
  if (!sum) return counts.map(() => 0);
  const exact = counts.map(c => (c * posts) / sum);
  const whole = exact.map(Math.floor);
  const rest = posts - whole.reduce((a, b) => a + b, 0);
  const first = exact.map((e, i) => [e - whole[i], i]).sort((a, b) => b[0] - a[0] || b[1] - a[1]);
  first.slice(0, rest).forEach(([, i]) => (whole[i] += 1));
  return whole;
};

// Every format comes back at an even pace.
const line = parts =>
  parts
    .flatMap((n, i) => Array.from({ length: n }, (_, k) => [(k + 0.5) / n, i]))
    .sort((a, b) => a[0] - b[0] || a[1] - b[1])
    .map(([, i]) => i);

// A small planner that works: three answers on the left, and the month they make on the right.
const Planner = () => {
  const [size, setSize] = useState(2);
  const [counts, setCounts] = useState(mix.items.map(m => m.n));
  const [trends, turn] = useTurned([0]);
  const [lit, setLit] = useState(null);

  const { posts } = often.items[size];
  const parts = share(counts, posts);
  const month = line(parts);
  // A trend goes into about one post a week, each on its own day.
  const trendOn = day => trends.find(t => day < month.length && day % 7 === [1, 4, 6, 2][t]);
  const change = (i, by) => setCounts(c => c.map((n, k) => (k === i ? within(n + by, 9) : n)));

  return (
    <Part id={planner.id} data={planner}>
      <Aside>{planner.why}</Aside>
      <div className="syl-planner">
        <ol>
          <li>
            <h4 id="often">{often.ask}</h4>
            <div className="syl-often" role="group" aria-labelledby="often">
              {often.items.map((o, i) => (
                <button key={o.name} type="button" aria-pressed={i === size} aria-label={`${o.name}: ${planner.posts(o.posts)}`} onClick={() => setSize(i)}>
                  <b>{o.posts}</b>
                  {o.name}
                </button>
              ))}
            </div>
          </li>
          <li>
            <h4>{mix.ask}</h4>
            <ul className="syl-mix">
              {mix.items.map((m, i) => (
                <li key={m.id}>
                  <Form id={m.id} />
                  <span>{m.name}</span>
                  <button type="button" aria-label={`${mix.less}: ${m.name}`} disabled={counts[i] === 0} onClick={() => change(i, -1)}>
                    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                      <path d="M3 8h10" />
                    </svg>
                  </button>
                  <output aria-label={m.name}>{counts[i]}</output>
                  <button type="button" aria-label={`${mix.more}: ${m.name}`} disabled={counts[i] === 9} onClick={() => change(i, 1)}>
                    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                      <path d="M3 8h10M8 3v10" />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>
          </li>
          <li>
            <h4 id="trends">{brief.ask}</h4>
            <div className="syl-weave" role="group" aria-labelledby="trends">
              {brief.items.map((t, i) => (
                <button
                  key={t}
                  type="button"
                  aria-pressed={trends.includes(i)}
                  onClick={() => turn(i)}
                  onPointerEnter={e => e.pointerType === 'mouse' && setLit(i)}
                  onPointerLeave={() => setLit(null)}
                >
                  {t}
                </button>
              ))}
            </div>
          </li>
        </ol>
        <figure aria-label={planner.label}>
          <figcaption aria-live="polite">
            <strong>{month.length}</strong>
            <ul>
              {mix.items.map((m, i) => (
                <li key={m.id} data-none={flag(!parts[i])}>
                  <Form id={m.id} />
                  {parts[i]}
                  <span className="cs-unseen"> {m.name}</span>
                </li>
              ))}
            </ul>
          </figcaption>
          <div className="syl-month" aria-hidden="true">
            {Array.from({ length: planner.days }, (_, day) => {
              const form = mix.items[month[day]];
              const trend = trendOn(day);
              return (
                <span key={day} data-form={form?.id} data-trend={flag(trend !== undefined)} data-lit={flag(trend !== undefined && trend === lit)} style={{ '--i': day }}>
                  {day + 1}
                  {form && <Form key={form.id} id={form.id} />}
                </span>
              );
            })}
          </div>
          <p>{planner.note}</p>
        </figure>
      </div>
      <ul className="syl-pair">
        {screens.map(s => (
          <li key={s.id}>
            <Look name={s.id} box={s.box} alt={s.alt} />
            <p>
              <b>{s.name}</b> {s.text}
            </p>
          </li>
        ))}
      </ul>
    </Part>
  );
};

export default Planner;
