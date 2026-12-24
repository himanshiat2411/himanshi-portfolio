import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

import CaseNav from '../components/LineSidebar/CaseNav';
import BackToTop from '../components/BackToTop';
import Rich from '../components/Rich';
import SuccessMetrics from '../components/SuccessMetrics';
import UiKit from '../components/UiKit';
import CaseProcess from '../components/CaseProcess';
import Prototype from '../components/prototype/Prototype';
import { SYLUS } from '../content/prototypes';
import FilmIntro from '../components/finworld/FilmIntro';
import sylusFilm from '../assets/sylus/film/intro.mp4';
import sylusFilmPortrait from '../assets/sylus/film/intro-portrait.mp4';
import { ScreenViewerProvider, useOpenScreen } from '../components/takshila/basics';
import { DECISIONS, FEATURES, INTRO, KIT, METHOD, METRICS, NEXT, REFLECTION } from '../content/sylus';
import './Takshila.css';
import './Sylus.css';
import './CaseLight.css';

// Sylus AI case study page (/work/sylus-ai). A plain, editorial layout: one narrow column of short
// paragraphs and large screens. Each feature's screen has tabs underneath to step through its states.
// (Takshila.css is only for the shared full-size screen viewer.)
const SHOTS = import.meta.glob('../assets/sylus/*.webp', { eager: true, import: 'default' });
const shot = key => SHOTS[`../assets/sylus/${key}.webp`];

const NAV = [{ label: 'Overview', selector: '#sy-overview' }, { label: 'Process', selector: '#sy-process' }, { label: 'How I decided', selector: '#sy-method' }, ...FEATURES.map(f => ({ label: f.title, selector: `#${f.id}` })), { label: 'UI kit', selector: '#sy-kit' }, { label: 'Success metrics', selector: '#sy-metrics' }, { label: 'Reflection', selector: '#sy-reflect' }];

const NAV_THEME = { accent: '#ffffff', text: '#8f8a9e', marker: '#3a3446', panel: '#000000' };

// A screen that opens full size on click.
const Screen = ({ img, alt, ratio }) => {
  const open = useOpenScreen();
  const src = shot(img);
  return (
    <a
      className="sy-screen"
      data-fixed={ratio ? '' : undefined}
      style={ratio ? { aspectRatio: ratio } : undefined}
      href={src}
      target="_blank"
      rel="noopener noreferrer"
      aria-haspopup="dialog"
      onClick={e => {
        e.preventDefault();
        open({ src, alt, label: alt });
      }}
    >
      <img src={src} alt={alt} loading="lazy" />
    </a>
  );
};

// One feature's screens as a slideshow: it moves to the next screen on its own while in view, and the
// tabs and arrows let people take over. A manual pick pauses the autoplay for a while; hovering or
// focusing it pauses it too. The caption follows the screen.
const SLIDE_MS = 3600;
const RESUME_MS = 9000;

const Switcher = ({ screens }) => {
  const [i, setI] = useState(0);
  const [held, setHeld] = useState(false);
  const [inView, setInView] = useState(false);
  const pausedUntil = useRef(0);
  const ref = useRef(null);
  const n = screens.length;
  // Screens differ slightly in shape. Load them all up front and size the frame to the tallest, so
  // switching never changes the page height (which made the page jump on phones) or flashes blank.
  const [ratio, setRatio] = useState(null);
  useEffect(() => {
    let alive = true;
    Promise.all(
      screens.map(
        s =>
          new Promise(done => {
            const im = new Image();
            im.onload = () => done(im.naturalWidth / im.naturalHeight);
            im.onerror = () => done(null);
            im.src = shot(s.img);
          })
      )
    ).then(rs => {
      const ok = rs.filter(Boolean);
      if (alive && ok.length) setRatio(Math.min(...ok));
    });
    return () => {
      alive = false;
    };
  }, [screens]);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.4 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (n < 2 || !inView || held || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = setInterval(() => {
      if (Date.now() < pausedUntil.current) return;
      setI(k => (k + 1) % n);
    }, SLIDE_MS);
    return () => clearInterval(id);
  }, [n, inView, held]);

  const pick = k => {
    pausedUntil.current = Date.now() + RESUME_MS;
    setI((k + n) % n);
  };
  const s = screens[i];
  const playing = n > 1 && inView && !held;

  return (
    <figure
      ref={ref}
      className="sy-switch"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <Screen img={s.img} alt={s.alt} ratio={ratio} key={s.img} />
      {n > 1 && (
        <div className="sy-controls">
          <div className="sy-tabs" role="tablist" aria-label="Screens">
            {screens.map((t, k) => (
              <button
                key={t.img}
                type="button"
                role="tab"
                aria-selected={k === i}
                onClick={() => pick(k)}
                style={k === i && playing ? { '--slide': `${SLIDE_MS}ms` } : undefined}
                data-playing={k === i && playing ? '' : undefined}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div className="sy-arrows">
            <button type="button" aria-label="Previous screen" onClick={() => pick(i - 1)}>
              ←
            </button>
            <button type="button" aria-label="Next screen" onClick={() => pick(i + 1)}>
              →
            </button>
          </div>
        </div>
      )}
      <figcaption>{s.alt}</figcaption>
    </figure>
  );
};

// A short zoom walkthrough of the feature, looping silently. It keeps the screen's own shape on
// every device, so on phones it sits at the column width like the screens around it.
const VIDEOS = import.meta.glob('../assets/sylus/video/*.mp4', { eager: true, import: 'default' });

// One decision told as a story: the hook, what was there before, what I chose, and what it changed.
const Decision = ({ d }) =>
  d ? (
    <div className="sy-decision">
      <p className="sy-decision-label">Decision</p>
      <p className="sy-decision-hook">{d.hook}</p>
      <dl>
        <div>
          <dt>Before</dt>
          <dd><Rich text={d.before} /></dd>
        </div>
        <div>
          <dt>Decision</dt>
          <dd><Rich text={d.decision} /></dd>
        </div>
        <div>
          <dt>Result</dt>
          <dd><Rich text={d.result} /></dd>
        </div>
      </dl>
      {d.principle && (
        <p className="sy-principle">
          <span>Principle used · {d.principle.name}</span>
          {d.principle.why}
        </p>
      )}
    </div>
  ) : null;

// Phones (iOS Low Power Mode especially) can refuse to autoplay, which left a blank box. Start it
// when it scrolls into view; if the browser still says no, show the controls so it can be tapped.
const Walkthrough = ({ name, label }) => {
  const src = VIDEOS[`../assets/sylus/video/${name}.mp4`];
  const ref = useRef(null);
  const [blocked, setBlocked] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v) return undefined;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => setBlocked(true));
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  if (!src) return null;
  return (
    <figure className="sy-video">
      <video ref={ref} src={`${src}#t=0.1`} muted loop playsInline preload="auto" controls={blocked} aria-label={label} />
      <figcaption>{label}</figcaption>
    </figure>
  );
};

const Sylus = () => {
  useEffect(() => {
    const previous = document.title;
    document.title = 'Sylus AI - Himanshi';
    return () => {
      document.title = previous;
    };
  }, []);

  return (
    <ScreenViewerProvider>
      <FilmIntro film={sylusFilm} portrait={sylusFilmPortrait} background="#000000" />
      <CaseNav sections={NAV} theme={NAV_THEME} />
      <div className="sy">
        <article className="sy-page">
          <header id="sy-overview" className="sy-head">
            <p className="sy-crumb">
              <Link to="/#work">Work</Link> / Sylus AI
            </p>
            <h1>{INTRO.title}</h1>
            <p className="sy-tags">
              {INTRO.tags.map(t => (
                <span key={t}>{t}</span>
              ))}
            </p>
            <p className="sy-hook">{INTRO.hook}</p>
            <dl className="sy-stats">
              {INTRO.stats.map(st => (
                <div key={st.label}>
                  <dt>{st.value}</dt>
                  <dd>{st.label}</dd>
                </div>
              ))}
            </dl>
            <figure className="sy-cover">
              <Screen img={INTRO.cover.img} alt={INTRO.cover.alt} />
            </figure>
            <div className="sy-overview">
              {INTRO.overview.map(o => (
                <div key={o.label}>
                  <h3>{o.label}</h3>
                  <p>{o.text}</p>
                </div>
              ))}
            </div>
            <section className="sy-context" aria-label="Context">
              <dl>
                {INTRO.context.facts.map(f => (
                  <div key={f.label}>
                    <dt>{f.label}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
              </dl>
              <p>
                <strong>Constraint:</strong> <Rich text={INTRO.context.constraint} />
              </p>
            </section>
            {INTRO.paragraphs.map(p => (
              <p key={p}><Rich text={p} /></p>
            ))}
            <section className="sy-glance" aria-label="Key decisions">
              <h3>Key decisions</h3>
              <div>
                <p className="sy-glance-kind">Strategic</p>
                <ul>
                  {DECISIONS.strategic.map(d => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="sy-glance-kind">Micro</p>
                <ul>
                  {DECISIONS.micro.map(d => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
            </section>
          </header>

          {/* Clickable prototype, right after the overview */}
          <section id="sy-prototype" className="sy-feature">
            <h2>Try the prototype</h2>
            <p>Click through the real screens, the way a user would.</p>
            <Prototype {...SYLUS} device="laptop" title="Sylus AI prototype" />
          </section>

          <CaseProcess
            id="sy-process"
            title="How I went into it"
            intro="1.5 months, no time for user research. The loop that kept the work honest was the founder: every flow went back before I moved on."
            stages={[
              { k: 'Brief', d: 'Ready fast: onboarding, Individual and Agency workspaces' },
              { k: 'Principles', d: 'Proven UX principles and competitor tools in place of research' },
              { k: 'Flows', d: 'Onboarding, post creation, planner, research, agency CRM' },
              { k: 'Screens', d: '30+ screens end to end, as a clickable prototype' },
              { k: 'Founder review', d: 'Regular reviews to check every flow' }
            ]}
            loops={[
              { from: 'Founder review', to: 'Flows', text: 'Every flow was checked with the founder before I moved on to the next one.' },
              { from: 'Screens', to: 'Principles', text: 'With no research, each decision went back to a UX principle or a competitor pattern I could defend.' },
              { from: 'Founder review', to: 'Brief', text: 'Next loop: 3 quick calls with marketers or agency owners in week 1, then test onboarding first.' }
            ]}
          />

          <section id="sy-method" className="sy-feature">
            <h2>{METHOD.title}</h2>
            <p>{METHOD.text}</p>
            <ul className="sy-method">
              {METHOD.items.map(m => (
                <li key={m.label}>
                  <strong>{m.label}</strong> {m.text}
                </li>
              ))}
            </ul>
          </section>

          {FEATURES.map(f => (
            <section key={f.id} id={f.id} className="sy-feature">
              <h2>{f.title}</h2>
              <p><Rich text={f.what} /></p>
              {f.video && <Walkthrough name={f.video} label={f.videoLabel} />}
              <Decision d={f.decision} />
              {f.micro?.length > 0 && (
                <>
                  <h3>Smaller decisions</h3>
                  <ul className="sy-micro">
                    {f.micro.map(m =>
                      typeof m === 'string' ? (
                        <li key={m}>{m}</li>
                      ) : (
                        <li key={m.text}>
                          {m.text} <span className="sy-tag">{m.principle}</span>
                        </li>
                      )
                    )}
                  </ul>
                </>
              )}
              <Switcher screens={f.screens} />
            </section>
          ))}

          <UiKit id="sy-kit" className="sy-feature" kit={KIT} />

          <SuccessMetrics id="sy-metrics" className="sy-feature" intro={METRICS.intro} items={METRICS.items} />

          <section id="sy-reflect" className="sy-feature">
            <h2>{REFLECTION.title}</h2>
            <div className="sy-glance sy-reflect">
              <div>
                <p className="sy-glance-kind">What went well</p>
                <ul>
                  {REFLECTION.well.map(t => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="sy-glance-kind">What I’d do differently</p>
                <ul>
                  {REFLECTION.differently.map(t => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </div>
            <h3>{NEXT.title}</h3>
            {NEXT.paragraphs.map(p => (
              <p key={p}><Rich text={p} /></p>
            ))}
          </section>
          <BackToTop />
        </article>
      </div>
    </ScreenViewerProvider>
  );
};

export default Sylus;
