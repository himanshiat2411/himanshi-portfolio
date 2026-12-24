import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

import beforeCommunity from '../assets/takshila/before-community.webp';
import beforeEdit from '../assets/takshila/before-edit.webp';
import beforeOrders from '../assets/takshila/before-orders.webp';
import beforeProfile from '../assets/takshila/before-profile.webp';
import beforeTracking from '../assets/takshila/before-tracking.webp';
import heroChain from '../assets/takshila/hero-chain.webp';
import interviewAmanda from '../assets/takshila/interview-amanda.webp';
import knowCommunity from '../assets/takshila/know-community.webp';
import knowProfile from '../assets/takshila/know-profile.webp';
import knowStudio from '../assets/takshila/know-studio.webp';
import interviewGazi from '../assets/takshila/interview-gazi.webp';
import interviewJessica from '../assets/takshila/interview-jessica.webp';
import logoMask from '../assets/takshila/logo-mask.png';
import screenCommunity from '../assets/takshila/screen-community.webp';
import screenEditProduct from '../assets/takshila/screen-edit-product.webp';
import screenMaterial from '../assets/takshila/screen-material.webp';
import screenMyActivity from '../assets/takshila/screen-my-activity.webp';
import screenOrderTracking from '../assets/takshila/screen-order-tracking.webp';
import productPageNew from '../assets/takshila/product-page-new.webp';
import shopPage from '../assets/takshila/shop-page-top.webp';
import productPageOld from '../assets/takshila/product-page-old.webp';
import screenProfileFeed from '../assets/takshila/screen-profile-feed.webp';
import teamFunDay from '../assets/takshila/team-fun-day.webp';
import teamCall from '../assets/takshila/goodbye-call.webp';
import userArtisan from '../assets/takshila/user-artisan.webp';
import userCustomer from '../assets/takshila/user-customer.webp';
import userDesigner from '../assets/takshila/user-designer.webp';
import CompetitorMap from '../components/CompetitorMap';
import { CompetitorMethod, InterviewNotes, ProcessOverview, Recruiting, ResearchPlan, SecondaryResearch, Synthesis } from '../components/takshila/Research';
import BackToTop from '../components/BackToTop';
import StudioDecision from '../components/takshila/StudioDecision';
import Rich from '../components/Rich';
import SuccessMetrics from '../components/SuccessMetrics';
import UiKit from '../components/UiKit';
import CaseNav from '../components/LineSidebar/CaseNav';
import StakeholderMap from '../components/StakeholderMap';
import { ScreenViewerProvider, SectionLabel, useOpenScreen, useReveal } from '../components/takshila/basics';
import FilmIntro from '../components/finworld/FilmIntro';
import takshilaFilm from '../assets/takshila/film/intro.mp4';
import takshilaFilmPortrait from '../assets/takshila/film/intro-portrait.mp4';
import { ChoiceRow, CompareStack, DecisionBlock, InsightCard, PhaseCards } from '../components/takshila/cards';
import { NodeStrip, RoundsStrip, VisualCheckpoint } from '../components/takshila/visuals';
import { APPROACH, BUILD, CONTEXT, DECISIONS, FUN, HERO, IMPACT, KIT, METRICS, PHASE_1, PHASE_2, PHASE_3, REFLECTION, RESEARCH, WORK } from '../content/takshila';
import '../components/takshila/takshila-parts.css';
import './Takshila.css';


// Context: an illustration for each of the three kinds of users.
// Context: the screen for each part of Takshila introduced before the decisions.
const KNOW_IMAGES = { Community: knowCommunity, 'Design Studio': knowStudio, Profile: knowProfile };

const USER_IMAGES = {
  Customers: { src: userCustomer, alt: 'A customer prompting the AI for a gold leaf pendant' },
  Designers: { src: userDesigner, alt: 'A designer sketching the leaf pendant' },
  Artisans: { src: userArtisan, alt: 'An artisan making the pendant by hand at the bench' }
};

// Redesign: the redesigned screens next to their old versions (frames from recordings of the old
// takshila.cloud site), stacked one after another.
const COMPARED = [
  { name: 'My Orders', before: beforeOrders, after: screenMyActivity },
  { name: 'Order tracking', before: beforeTracking, after: screenOrderTracking, ratio: '2000 / 1730' },
  { name: 'Edit product', before: beforeEdit, after: screenEditProduct },
  { name: 'Community', before: beforeCommunity, after: screenCommunity },
  { name: 'Profile', before: beforeProfile, after: screenProfileFeed }
].map(c => ({
  name: c.name,
  ratio: c.ratio,
  caption: `${c.name}: old website vs redesign · drag to compare`,
  before: { src: c.before, alt: `The old ${c.name} screen on takshila.cloud` },
  after: { src: c.after, alt: `The redesigned ${c.name} screen` }
}));

const INTERVIEWS = [
  { src: interviewJessica, label: 'Interview · Jessica', alt: 'Google Meet interview with Jessica, led by Himanshi Meena' },
  { src: interviewAmanda, label: 'Interview · Amanda', alt: 'Google Meet interview with Amanda, led by Himanshi Meena' },
  { src: interviewGazi, label: 'Interview · Ghazanfar', alt: 'Google Meet interview with Ghazanfar, led by Himanshi Meena' }
];

const Interviews = () => {
  const open = useOpenScreen();
  return (
    <ul className="tk-calls">
      {INTERVIEWS.map(call => (
        <li key={call.src}>
          <a
            href={call.src}
            target="_blank"
            rel="noopener noreferrer"
            aria-haspopup="dialog"
            onClick={e => {
              e.preventDefault();
              open(call);
            }}
          >
            <img src={call.src} alt={call.alt} width="1167" height="562" />
          </a>
          <span className="tk-call-label">{call.label}</span>
        </li>
      ))}
    </ul>
  );
};

// Product page: the previous and new versions side by side; each opens full size on click.
// The highlight on the After screen: the choice's box, with breathing room around it (in screen pixels).
const MARK_PAD = 28;
const Mark = ({ box: [x, y, w, h], width, height }) => {
  const left = Math.max(0, x - MARK_PAD);
  const top = Math.max(0, y - MARK_PAD);
  const right = Math.min(width, x + w + MARK_PAD);
  const bottom = Math.min(height, y + h + MARK_PAD);
  return (
    <span
      className="tk-pair-mark"
      aria-hidden="true"
      style={{
        left: `${(left / width) * 100}%`,
        top: `${(top / height) * 100}%`,
        width: `${((right - left) / width) * 100}%`,
        height: `${((bottom - top) / height) * 100}%`
      }}
    />
  );
};

const BeforeAfter = ({ before, after, highlight }) => {
  const open = useOpenScreen();
  return (
    <div className="tk-pair">
      {[
        ['Before', before],
        ['After', after]
      ].map(([label, shot]) => (
        <figure key={label} data-side={label.toLowerCase()}>
          <figcaption>{label}</figcaption>
          <a
            href={shot.src}
            target="_blank"
            rel="noopener noreferrer"
            aria-haspopup="dialog"
            onClick={e => {
              e.preventDefault();
              open({ ...shot, label: `Product page · ${label}` });
            }}
          >
            <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" />
            {label === 'After' && highlight && <Mark box={highlight} width={shot.width} height={shot.height} />}
          </a>
        </figure>
      ))}
    </div>
  );
};

// A very tall screen in a window you scroll inside; click to open it full size.
const ScrollShot = ({ src, alt, width, height, label }) => {
  const open = useOpenScreen();
  return (
    <div className="tk-scrollshot" data-lenis-prevent="">
      <a
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        aria-haspopup="dialog"
        onClick={e => {
          e.preventDefault();
          open({ src, alt, label });
        }}
      >
        <img src={src} alt={alt} width={width} height={height} loading="lazy" />
      </a>
    </div>
  );
};

// Product page choices: pick one in the row of tabs; its chose / why / trade-off sit side by side,
// and the After screen highlights where it is.
const Choices = ({ items, active, setActive }) => {
  const c = items[active];
  return (
    <div className="tk-choices">
      <div className="tk-choices-tabs" role="tablist" aria-label="Product page choices">
        {items.map((item, i) => (
          <button
            key={item.title}
            type="button"
            role="tab"
            aria-selected={i === active}
            className="tk-choices-tab"
            onClick={() => setActive(i)}
          >
            <span>{String(i + 1).padStart(2, '0')}</span>
            {item.title}
          </button>
        ))}
      </div>
      <ChoiceRow choice={c} role="tabpanel" key={active} />
    </div>
  );
};

const ProductPageCompare = () => {
  const [active, setActive] = useState(0);
  const { choices } = PHASE_2.productPage;
  return (
    <>
      <Choices items={choices} active={active} setActive={setActive} />
      <BeforeAfter
        before={{ src: productPageOld, alt: PHASE_2.productPage.beforeAlt, width: 1440, height: 3503 }}
        after={{ src: productPageNew, alt: PHASE_2.productPage.alt, width: 1440, height: 3375 }}
        highlight={choices[active].box}
      />
    </>
  );
};

// Sidebar sections, in page order.
const NAV = [
  { label: 'Overview', selector: '#tk-overview' },
  { label: 'Process', selector: '#tk-process' },
  { label: 'Research', selector: '#tk-research-plan' },
  { label: 'Interviews', selector: '#tk-research' },
  { label: 'JTBD', selector: '#tk-synthesis' },
  { label: 'Competitors', selector: '#tk-competitors' },
  { label: 'Papers', selector: '#tk-papers' },
  { label: 'What I worked on', selector: '#tk-work' },
  { label: 'Project North Star', selector: '#phase-3' },
  { label: 'Design Studio', selector: '#tk-studio' },
  { label: 'US festive season', selector: '#phase-2' },
  { label: 'Redesign', selector: '#phase-1' },
  { label: 'Build', selector: '#tk-build' },
  { label: 'UI kit', selector: '#tk-kit' },
  { label: 'Impact', selector: '#tk-impact' },
  { label: 'Success metrics', selector: '#tk-metrics' },
  { label: 'Reflection', selector: '#tk-reflection' }
];

const NAV_THEME = { accent: '#c6ff3d', text: 'rgba(255, 255, 255, 0.6)', marker: 'rgba(255, 255, 255, 0.22)' };

// Takshila case study page (/work/takshila), with the site nav above and footer below.
const Takshila = () => {
  const pageRef = useRef(null);
  useReveal(pageRef);

  useEffect(() => {
    const previous = document.title;
    document.title = 'Takshila - Himanshi';
    return () => {
      document.title = previous;
    };
  }, []);

  return (
    <ScreenViewerProvider>
      <FilmIntro film={takshilaFilm} portrait={takshilaFilmPortrait} background="#1a0b0e" coverUntil={6.3} />
      <CaseNav sections={NAV} theme={NAV_THEME} />
      <div className="tk">
        <article className="tk-page" ref={pageRef}>
          {/* Hero */}
          <header id="tk-overview" className="tk-hero tk-band" data-band="blush">
            <Link className="tk-back" to="/#work">
              ← Back to work
            </Link>
            <div className="tk-logo" role="img" aria-label="Takshila" style={{ '--tk-logo': `url(${logoMask})` }} />
            <h1 className="tk-title">
              {HERO.headline} <strong>{HERO.headlineEmphasis}</strong>
            </h1>
            <p className="tk-lead"><Rich text={HERO.intro} /></p>
            <dl className="tk-meta">
              {HERO.meta.map(m => (
                <div key={m.label}>
                  <dt>{m.label}</dt>
                  <dd>{m.value}</dd>
                </div>
              ))}
            </dl>
            {/* Hero banner: the chain photo under a dark veil, the logo, and screens rising from below. */}
            <div className="tk-hero-banner" style={{ '--tk-hero-photo': `url(${heroChain})` }}>
              <div className="tk-hero-logo" role="img" aria-label="Takshila" style={{ '--tk-logo': `url(${logoMask})` }} />
              <div className="tk-hero-screens">
                <img src={screenCommunity} alt="Takshila community screen" data-pos="side" />
                <img src={screenProfileFeed} alt="Takshila profile and feed screen" data-pos="centre" />
                <img src={screenMaterial} alt="Takshila material selection screen" data-pos="side" />
              </div>
            </div>
          </header>

          {/* Context: what Takshila is and its users */}
          <section className="tk-section" id="tk-context">
            <h2>{CONTEXT.heading}</h2>
            <p><Rich text={CONTEXT.what} /></p>
            <ul className="tk-users">
              {CONTEXT.users.map((u, i) => (
                <li key={u.title} data-reveal style={{ '--i': i }}>
                  <img className="tk-user-img" src={USER_IMAGES[u.title].src} alt={USER_IMAGES[u.title].alt} loading="lazy" />
                  <h3>{u.title}</h3>
                  <p>{u.text}</p>
                </li>
              ))}
            </ul>
            <div className="tk-subsection">
              <h3 className="tk-subhead">{CONTEXT.know.heading}</h3>
              <ul className="tk-know">
                {CONTEXT.know.screens.map((k, i) => (
                  <li key={k.name} data-reveal style={{ '--i': i }}>
                    <img src={KNOW_IMAGES[k.name]} alt={k.alt} width="1440" height="830" loading="lazy" />
                    <h4>{k.name}</h4>
                    <p>{k.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <ProcessOverview />
          <ResearchPlan />
          <Recruiting />

          {/* Research: JTBD and the interviews */}
          <section className="tk-section" id="tk-research">
            <SectionLabel>{RESEARCH.label}</SectionLabel>
            <h2>{RESEARCH.heading}</h2>
            <p><Rich text={RESEARCH.text} /></p>
            <p className="tk-interviewed">{RESEARCH.interviewed}</p>
            <Interviews />
            <p className="tk-calls-note">{RESEARCH.callsNote}</p>
          </section>

          <InterviewNotes />
          <Synthesis />

          <section className="tk-section tk-band" data-band="blush">
            <h2>{RESEARCH.learnedHeading}</h2>
            <ol className="tk-insights">
              {RESEARCH.insights.map((ins, i) => (
                <InsightCard key={ins.id} index={i + 1} {...ins} />
              ))}
            </ol>
          </section>

          {/* Stakeholders: who else Takshila depends on */}
          <section className="tk-section">
            <p className="tk-leadin">{CONTEXT.stakeholderLead}</p>
            <h2>Stakeholder map</h2>
            <StakeholderMap />
          </section>

          <section className="tk-section" id="tk-competitors">
            <h2>Competitor analysis</h2>
            <CompetitorMethod />
            <h3 className="tk-subhead">Where they sit: threat vs. what we can learn</h3>
            <CompetitorMap />
          </section>

          <SecondaryResearch />

          {/* Design principles */}
          <section className="tk-section">
            <h2>{APPROACH.heading}</h2>
            <ol className="tk-principles">
              {APPROACH.principles.map(p => (
                <li key={p.id} id={p.id}>
                  <strong>{p.name}</strong>
                  <span>{p.text}</span>
                </li>
              ))}
            </ol>
            <p className="tk-principles-sum">
              {APPROACH.closing} <strong>{APPROACH.closingEmphasis}</strong>
            </p>
          </section>

          {/* What I worked on */}
          <section className="tk-section tk-problems" id="tk-work">
            <h2>{WORK.heading}</h2>
            <p className="tk-problems-sub">{WORK.sub}</p>
            <PhaseCards phases={WORK.phases} />
          </section>

          {/* Project North Star (project 1) */}
          <section className="tk-section" id="phase-3">
            <SectionLabel>{PHASE_3.label}</SectionLabel>
            <h2>{PHASE_3.heading}</h2>
            <p><Rich text={PHASE_3.intro} /></p>
            <p className="tk-interviewed">{PHASE_3.sub}</p>
            <div className="tk-subsection">
              <h3 className="tk-subhead">{PHASE_3.decisionsHeading}</h3>
              {/* Key decision 01: the whole Design Studio, as visual panels */}
              <div id="tk-studio" className="tk-studio">
                <p className="tk-studio-num">Key decision 01 · Design Studio</p>
                <h3>Ask before you generate</h3>
                <StudioDecision />
              </div>
              {DECISIONS.filter(d => d.id === 'decision-d').map(d => (
                <DecisionBlock key={d.id} {...d} num="02" visual={<VisualCheckpoint />} />
              ))}
            </div>
          </section>

          {/* US festive season (project 2) */}
          <section className="tk-section" id="phase-2">
            <SectionLabel>{PHASE_2.label}</SectionLabel>
            <h2>{PHASE_2.heading}</h2>
            <p>{PHASE_2.intro}</p>
            <NodeStrip items={PHASE_2.audit} />
            <div className="tk-subsection">
              <h3 className="tk-subhead">{PHASE_2.decisionsHeading}</h3>

              {/* Decision 1: the product page */}
              <div className="tk-decision">
                <p className="tk-decision-label">01</p>
                <h3>{PHASE_2.productPage.title}</h3>
                <p><Rich text={PHASE_2.productPage.text} /></p>
                <ProductPageCompare />
              </div>

              {/* Decision 2: guest checkout with OTP */}
              <div className="tk-decision" data-reveal>
                <p className="tk-decision-label">02</p>
                <h3>{PHASE_2.checkout.title}</h3>
                <p><Rich text={PHASE_2.checkout.problem} /></p>
                <p className="tk-clicks" aria-label={`Checkout clicks: ${PHASE_2.checkout.clicks.before} before, ${PHASE_2.checkout.clicks.after} after`}>
                  <span>
                    <strong>{PHASE_2.checkout.clicks.before}</strong> clicks before
                  </span>
                  <span aria-hidden="true">→</span>
                  <span data-after="">
                    <strong>{PHASE_2.checkout.clicks.after}</strong> clicks after
                  </span>
                </p>
                <ChoiceRow choice={PHASE_2.checkout} />
              </div>

              {/* Decision 3: a dedicated Shop, separate from the Community */}
              <div className="tk-decision" data-reveal>
                <p className="tk-decision-label">03</p>
                <h3>{PHASE_2.keyDecision.title}</h3>
                <p><Rich text={PHASE_2.keyDecision.text} /></p>
                <p><Rich text={PHASE_2.keyDecision.separate} /></p>
                <img className="tk-shop-shot" src={shopPage} alt={PHASE_2.keyDecision.alt} width="1440" height="900" loading="lazy" />
              </div>
            </div>
          </section>

          {/* Redesign (project 3) */}
          <section className="tk-section" id="phase-1">
            <SectionLabel>{PHASE_1.label}</SectionLabel>
            <h2>{PHASE_1.heading}</h2>
            <p>{PHASE_1.intro}</p>
            <CompareStack items={COMPARED} />
            <RoundsStrip rounds={PHASE_1.rounds} caption={PHASE_1.roundsCaption} />
          </section>

          {/* Build */}
          <section className="tk-section" id="tk-build">
            <SectionLabel>{BUILD.label}</SectionLabel>
            <h2>{BUILD.heading}</h2>
            <div className="tk-build" data-reveal>
              <div className="tk-build-card">
                <p className="tk-points-label">Problem</p>
                <p><Rich text={BUILD.problem} /></p>
              </div>
              <span className="tk-build-arrow" aria-hidden="true">
                →
              </span>
              <div className="tk-build-card" data-changed="">
                <p className="tk-points-label">What I changed</p>
                <p><Rich text={BUILD.changed} /></p>
              </div>
            </div>
          </section>

          <UiKit id="tk-kit" className="tk-section" kit={KIT} />

          {/* Impact */}
          <section className="tk-section" id="tk-impact">
            <SectionLabel>{IMPACT.label}</SectionLabel>
            <h2>{IMPACT.heading}</h2>
            <ul className="tk-impact">
              {IMPACT.numbers.map((item, i) => (
                <li key={item.text} data-reveal style={{ '--i': i }}>
                  <span className="tk-impact-num">{item.value}</span>
                  <span className="tk-impact-text">{item.text}</span>
                </li>
              ))}
            </ul>
            <h3 className="tk-subhead">{IMPACT.pushedHeading}</h3>
            <ul className="tk-checks">
              {IMPACT.pushed.map(t => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <p className="tk-honesty"><Rich text={IMPACT.honesty} /></p>
          </section>

          <SuccessMetrics id="tk-metrics" className="tk-section" intro={METRICS.intro} items={METRICS.items} />

          {/* Reflection */}
          <section className="tk-section tk-band" data-band="blush" id="tk-reflection">
            <SectionLabel>{REFLECTION.label}</SectionLabel>
            <h2>{REFLECTION.heading}</h2>
            <div className="tk-reflect">
              <div data-reveal>
                <h3>What went well</h3>
                <ul>
                  {REFLECTION.well.map(t => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
              <div data-reveal style={{ '--i': 1 }}>
                <h3>What I’d do differently</h3>
                <ul>
                  {REFLECTION.differently.map(t => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="tk-closing" data-feedback-nudge="">
              {REFLECTION.closing}
            </p>
          </section>

          {/* My journey at Takshila */}
          <section className="tk-section tk-funday">
            <h2>{FUN.heading}</h2>
            <p>{FUN.text}</p>
            {/* The two photos cross-fade on a loop, with no controls. */}
            <figure className="tk-funday-photo tk-funday-loop">
              <img src={teamFunDay} alt={FUN.alt} width="1913" height="734" loading="lazy" />
              <img src={teamCall} alt="A video call with Sisanda Bulose from the Takshila team, both of us smiling" width="1838" height="835" loading="lazy" />
            </figure>
          </section>
          <BackToTop />
        </article>
      </div>
    </ScreenViewerProvider>
  );
};

export default Takshila;
