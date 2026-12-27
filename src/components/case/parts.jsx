import { Children, createContext, useContext, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

import { PROJECTS } from '../../content/projects';
import BackToTop from '../BackToTop';
import Rich from '../Rich';
import { cropped, ringed } from './images';
import { isJumping, JumpLink } from './jump';
import { useReveal } from './reveal';
import Scene from './Scene';
import { ViewerProvider } from './Shot';
import SideMenu from './SideMenu';
import Sign from './Sign';
import './case.css';

// The layout every case study shares: an opening, a bar of chapters, and chapters made of beats.
// A beat is a name, one line and one picture. What a picture can't say waits in a closed row under it.
// Each project only brings its own words, pictures and colours (the colours are at the top of case.css).

// The page's chapters in order, [{ id, label }], and where a beat sits in its chapter, { id, at, of }.
const Chapters = createContext([]);
const Place = createContext(null);

// hero: the opening's words. logo: the project's logo, if its name isn't enough. intro: a film that plays
// before the page.
export const CasePage = ({ project, hero, logo, intro, chapters, children }) => {
  const pageRef = useRef(null);
  useReveal(pageRef);

  useEffect(() => {
    const previous = document.title;
    document.title = `${hero.title} | Himanshi`;
    return () => {
      document.title = previous;
    };
  }, [hero.title]);

  return (
    <ViewerProvider>
      {intro}
      <article ref={pageRef} className="cs-page" data-project={project}>
        <Opening project={project} data={hero} logo={logo} />
        <ChapterBar chapters={chapters} />
        <Chapters.Provider value={chapters}>{children}</Chapters.Provider>
        <MoreProjects project={project} />
        <BackToTop />
      </article>
    </ViewerProvider>
  );
};

export const Words = ({ text = [] }) =>
  text.map(t => (
    <p key={t}>
      <Rich text={t} />
    </p>
  ));

// A link that is a button. to: a chapter on this page (#id) or another site.
export const Button = ({ to, quiet, children }) => {
  const look = { className: 'cs-button', 'data-quiet': quiet ? '' : undefined };
  return to.startsWith('#') ? (
    <JumpLink to={to.slice(1)} {...look}>
      {children}
    </JumpLink>
  ) : (
    <a href={to} target="_blank" rel="noopener noreferrer" {...look}>
      {children}
    </a>
  );
};

// A part of a picture that isn't there to be opened. box: [x, y, width, height] in its own pixels.
// mark: the one thing to look at in it, like box.
export const Crop = ({ src, width, height, box = [0, 0, width, height], mark, alt = '' }) => (
  <span className="cs-crop" style={{ '--ratio': `${box[2]} / ${box[3]}` }}>
    <img src={src} alt={alt} loading="lazy" style={cropped({ width, height }, box)} />
    {mark && <span className="cs-ring" style={ringed(mark, box)} />}
  </span>
);

// Things in one row, each a picture with one line under it. items: [{ label, text }]
// pictures: one for each of them, as Crop takes it.
export const Brief = ({ items, pictures }) => (
  <ol className="cs-brief">
    {items.map((s, i) => (
      <li key={s.label}>
        <Crop {...pictures[i]} />
        <div>
          <p className="cs-small">{s.label}</p>
          <p>{s.text}</p>
        </div>
      </li>
    ))}
  </ol>
);

// The whole story in four cards, from the problem to the result, for someone who reads nothing else.
// items: [{ label, text }]
const Story = ({ items }) => (
  <ol className="cs-story">
    {items.map(s => (
      <li key={s.label}>
        <p className="cs-small">{s.label}</p>
        <p>{s.text}</p>
      </li>
    ))}
  </ol>
);

// What came of the project in the largest words on the page, then what it is, who did it and when,
// one picture, and the whole story in four cards.
const Opening = ({ project, data, logo }) => (
  <header className="cs-hero">
    <h1>
      <span
        className={logo ? 'cs-logo' : 'cs-name'}
        style={logo && { '--logo': `url(${logo.src})`, '--ratio': logo.ratio }}
      >
        {data.title}
        <span className="cs-unseen">: </span>
      </span>
      <span className="cs-headline">{data.headline}</span>
    </h1>
    <div className="cs-hero-words">
      <div className="cs-summary">
        <Words text={data.summary} />
        <div className="cs-actions">
          {data.actions.map((a, i) => (
            <Button key={a.to} to={a.to} quiet={i > 0}>
              {a.label}
            </Button>
          ))}
        </div>
      </div>
      <dl className="cs-facts">
        {data.meta.map(m => (
          <div key={m.label}>
            <dt>{m.label}</dt>
            <dd>{m.value}</dd>
          </div>
        ))}
      </dl>
    </div>
    <Scene id={project} alt={data.alt} />
    <Story items={data.story} />
    <Numbers items={data.numbers} />
  </header>
);

export const Numbers = ({ items }) => (
  <ul className="cs-numbers" data-count={items.length}>
    {items.map(n => (
      <li key={n.name}>
        <strong>{n.value}</strong>
        <span>{n.name}</span>
        {n.text && <span className="cs-small">{n.text}</span>}
      </li>
    ))}
  </ul>
);

// Opens on a full-width band: the chapter's name, what it is about, and the beats inside it in order.
// data.heading: one sentence that says more than the name. Beats are found by the name in their data.
// A chapter that is a single picture can have data.more itself, see Detail.
// art: a picture for the band. look: what a project calls this kind of band, for its own styles. dark: light words on it.
export const Chapter = ({ id, data, art, look, dark, children }) => {
  const chapters = useContext(Chapters);
  const at = chapters.findIndex(c => c.id === id);
  const blocks = Children.toArray(children);
  const beats = blocks
    .filter(b => b.props.data?.name)
    .map(({ key, props }, i) => ({ key, id: props.id || props.data.id || `${id}-${i + 1}`, name: props.data.name }));

  return (
    <section className="cs-chapter" id={id} aria-labelledby={`${id}-heading`}>
      <header className="cs-opener" data-look={look} data-dark={dark ? '' : undefined}>
        {art}
        <div>
          <p className="cs-small">
            Section {at + 1} of {chapters.length}
          </p>
          <h2 id={`${id}-heading`}>{chapters[at].title || chapters[at].label}</h2>
          {data.heading && <p className="cs-lead">{data.heading}</p>}
          <Words text={data.text} />
        </div>
        {beats.length > 1 && (
          <nav className="cs-inside" aria-label={`Inside ${chapters[at].label}`}>
            <p className="cs-small">In this section</p>
            <ol style={{ '--half': Math.ceil(beats.length / 2) }}>
              {beats.map(b => (
                <li key={b.id}>
                  <JumpLink to={b.id}>{b.name}</JumpLink>
                </li>
              ))}
            </ol>
          </nav>
        )}
      </header>
      {blocks.map(block => {
        const i = beats.findIndex(b => b.key === block.key);
        if (i < 0) return block;
        return (
          <Place.Provider key={block.key} value={{ id: beats[i].id, at: i + 1, of: beats.length }}>
            {block}
          </Place.Provider>
        );
      })}
      {data.more && <Detail {...data.more} />}
    </section>
  );
};

// What the pictures leave out, closed until someone asks for it. label: what is inside.
// items: [{ name, text }], one row each.
const Detail = ({ label, text, items = [] }) => (
  <details className="cs-detail">
    <summary>
      {label}
      <Sign name="open" />
    </summary>
    <div>
      <Words text={text} />
      {items.length > 0 && (
        <dl>
          {items.map(i => (
            <div key={i.name}>
              <dt>{i.name}</dt>
              <dd>
                <Rich text={i.text} />
              </dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  </details>
);

// One part of a chapter. data.name: what it is, in a word or two. data.heading: what it says, in one line.
// data.more: what is behind the closed row, see Detail. `band` puts it on a full-width dark panel.
// solves: which of the problems from earlier it is for, drawn the way it was there.
// weight: how much it matters next to the others, for a project's own styles.
export const Beat = ({ data, band, solves, weight, children }) => {
  const { id, at, of } = useContext(Place);
  return (
    <div className="cs-beat" id={id} data-band={band ? '' : undefined} data-weight={weight}>
      <header className="cs-words">
        <div>
          <h3>{data.name}</h3>
          <p className="cs-small">
            {at} of {of}
          </p>
        </div>
        {data.heading && <p className="cs-lead">{data.heading}</p>}
        <Words text={data.text} />
        {solves && <p className="cs-solves">{solves}</p>}
      </header>
      {children}
      {data.more && <Detail {...data.more} />}
    </div>
  );
};

// The name of a piece inside a beat. In a chapter without beats it is one level higher for screen readers,
// so no level is skipped.
export const Name = ({ as: Tag = 'h4', children }) => (
  <Tag aria-level={useContext(Place) ? undefined : Tag[1] - 1}>{children}</Tag>
);

export const Sub = ({ heading, children }) => (
  <div className="cs-sub">
    <Name>{heading}</Name>
    {children}
  </div>
);

// Two short lists side by side, like what went well next to what I'd change.
// items: [{ heading, sign, items }]
export const Columns = ({ items }) => (
  <div className="cs-columns">
    {items.map(c => (
      <div key={c.heading}>
        <Name>{c.heading}</Name>
        <ul>
          {c.items.map(t => (
            <li key={t}>
              <Sign name={c.sign} />
              {t}
            </li>
          ))}
        </ul>
      </div>
    ))}
  </div>
);

// Sticks to the top of the window. On wide ones it is a menu down the left edge instead, see SideMenu.
// It marks the chapter being read and how far into it the reader is, and ticks the ones they have read. Jumping past a chapter doesn't tick it.
// wheel: see SideMenu.
export const ChapterBar = ({ chapters, wheel }) => {
  // A chapter's id, 'opening' above the first chapter, or nothing past the last one.
  const [active, setActive] = useState('opening');
  const [read, setRead] = useState([]);
  const navRef = useRef(null);
  const listRef = useRef(null);

  useEffect(() => {
    const sections = chapters.map(c => document.getElementById(c.id));
    const done = new Set();
    const skipped = new Set();
    // Opening the page halfway down counts as a jump too.
    let jumped = true;
    let frame = 0;
    const look = () => {
      frame = 0;
      // The chapter that crosses a line a fifth of the way down. Any lower, and a short last chapter never does.
      const line = window.innerHeight * 0.2;
      const edges = [...sections.map(s => s.getBoundingClientRect().top), sections.at(-1).getBoundingClientRect().bottom];
      const at = edges.filter(y => y <= line).length - 1;
      const inside = at >= 0 && at < chapters.length;
      navRef.current.style.setProperty('--read', inside ? (line - edges[at]) / (edges[at + 1] - edges[at]) : 0);
      setActive(at < 0 ? 'opening' : inside ? chapters[at].id : '');

      if (isJumping()) {
        jumped = true;
        return;
      }
      const behind = chapters.slice(0, Math.max(0, at)).map(c => c.id);
      if (jumped) behind.filter(id => !done.has(id)).forEach(id => skipped.add(id));
      jumped = false;
      if (inside) skipped.delete(chapters[at].id);
      const before = done.size;
      behind.filter(id => !skipped.has(id)).forEach(id => done.add(id));
      if (done.size > before) setRead([...done]);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(look);
    };
    look();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [chapters]);

  // On phones the bar scrolls sideways, so keep the current chapter in view, and the first one before it.
  useEffect(() => {
    const list = listRef.current;
    const link = list.querySelector('[aria-current]');
    if (link) list.scrollTo({ left: link.offsetLeft - (list.clientWidth - link.offsetWidth) / 2 });
    else if (active === 'opening') list.scrollTo({ left: 0 });
  }, [active]);

  return (
    <>
      <nav ref={navRef} className="cs-bar" aria-label="Chapters">
        <ul ref={listRef}>
          {chapters.map((c, i) => {
            const done = read.includes(c.id);
            return (
              <li key={c.id}>
                <JumpLink to={c.id} aria-current={active === c.id ? 'true' : undefined} data-read={done ? '' : undefined}>
                  <span className="cs-bar-mark" aria-hidden="true">
                    {done ? (
                      <svg viewBox="0 0 20 20" width="20" height="20">
                        <path d="M5.5 10.5l3 3 6-7" pathLength="1" />
                      </svg>
                    ) : (
                      i + 1
                    )}
                  </span>
                  {c.label}
                  {done && <span className="cs-unseen">, done</span>}
                </JumpLink>
              </li>
            );
          })}
        </ul>
      </nav>
      <SideMenu chapters={chapters} active={active} wheel={wheel} />
    </>
  );
};

/* ---------- Explaining a decision ---------- */

// A decision at a glance: what there was and what there is now, then what that gives, what it costs and
// the rule behind it. Each is a few words, and the full reasoning is behind the closed row.
// instead: what it could have been, when there was nothing before it.
export const Decision = ({ before, instead, now, why, cost, law }) => (
  <div className="cs-decision">
    {(before || instead) && (
      <dl className="cs-switch">
        <div>
          <dt>{before ? 'Before' : 'Instead of'}</dt>
          <dd>{before || instead}</dd>
        </div>
        <div>
          <dt>
            <Sign name="right" />
            {before ? 'Now' : 'I chose'}
          </dt>
          <dd>{now}</dd>
        </div>
      </dl>
    )}
    <dl className="cs-weigh">
      {[
        ['Why', 'plus', why],
        ['Trade-off', 'minus', cost],
        ['Principle', 'tick', law]
      ].map(
        ([name, sign, text]) =>
          text && (
            <div key={name}>
              <dt>
                <Sign name={sign} />
                {name}
              </dt>
              <dd>{text}</dd>
            </div>
          )
      )}
    </dl>
  </div>
);

// One part of a product: its screens (children) and the decision behind it. `after` goes below both.
// split: a wide window puts the decision beside the first screen, so both are seen at once. It can be the
// grid columns to use, when a third of the row isn't right for the decision.
// under: a row of screens is wide already, so the decision goes under it, beside the notes.
export const Feature = ({ data, band, solves, split, under, children, after }) => (
  <Beat data={data} band={band} solves={solves}>
    <div
      className="cs-feature"
      data-split={split ? '' : undefined}
      data-under={under ? '' : undefined}
      style={typeof split === 'string' ? { '--split': split } : undefined}
    >
      {children}
      <Decision {...data.decision} />
    </div>
    {after}
  </Beat>
);

// What the project came down to, a few words to a card. Each links to the place on the page that explains it.
// items: [{ id, to, title, text }]
export const Cards = ({ items }) => (
  <ol className="cs-cards" data-count={items.length}>
    {items.map(c => (
      <li key={c.id}>
        <JumpLink to={c.to}>
          <Name>{c.title}</Name>
          {c.text && <p>{c.text}</p>}
          <Sign name="down" />
        </JumpLink>
      </li>
    ))}
  </ol>
);

// The big decisions as cards, and the smaller ones as links under them.
export const Decisions = ({ data }) => (
  <>
    <Cards items={data.big} />
    <div className="cs-sub">
      <Name>{data.smallerHeading}</Name>
      <ul className="cs-links" style={{ '--n': data.smaller.length }}>
        {data.smaller.map(d => (
          <li key={d.text}>
            <JumpLink to={d.to}>{d.text}</JumpLink>
          </li>
        ))}
      </ul>
    </div>
  </>
);

/* ---------- The end ---------- */

// The next two projects, in the order of the home page. Each stands on its own colour, like it does there.
export const MoreProjects = ({ project }) => {
  const at = PROJECTS.findIndex(p => p.id === project);
  const next = [1, 2].map(n => PROJECTS[(at + n) % PROJECTS.length]);
  return (
    <section className="cs-more" aria-labelledby="more-heading">
      <header>
        <h2 id="more-heading" data-feedback-nudge="">
          More projects
        </h2>
        <Link to="/#work">Back to all work</Link>
      </header>
      <ul>
        {next.map(p => (
          <li key={p.id}>
            <Link to={p.to} style={{ '--stage': p.color }}>
              <Scene id={p.id} standing />
              <h3>{p.name}</h3>
              <p className="cs-small">{p.headline}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};
