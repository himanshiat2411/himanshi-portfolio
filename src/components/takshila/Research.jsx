// Research-first sections for the Takshila case study: plan → recruit → interviews → synthesis → JTBD
// → competitors → secondary research. All content comes from the team's research files and FigJam board.
import affinityBudget from '../../assets/takshila/research/affinity-budget.webp';
import affinityTrust from '../../assets/takshila/research/affinity-trust.webp';
import interviewBoard from '../../assets/takshila/research/interview-board.webp';
import jtbdMap from '../../assets/takshila/research/jtbd-map.webp';
import sheetCompetitors from '../../assets/takshila/research/sheet-competitors.webp';
import sheetEmotion from '../../assets/takshila/research/sheet-emotional-scores.webp';
import sheetFeatures from '../../assets/takshila/research/sheet-feature-matrix.webp';
import sheetOpps from '../../assets/takshila/research/sheet-opportunity-matrix.webp';
import { SectionLabel, useOpenScreen } from './basics';
import './Research.css';

const Proof = ({ src, alt, caption, width, height }) => {
  const open = useOpenScreen();
  return (
    <figure className="rs-proof">
      <a
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        aria-haspopup="dialog"
        onClick={e => {
          e.preventDefault();
          open?.({ src, alt });
        }}
      >
        <img src={src} alt={alt} width={width} height={height} loading="lazy" />
      </a>
      <figcaption>{caption}</figcaption>
    </figure>
  );
};

/* ---------- 1. Why research, and what we set out to learn ---------- */
const QUESTIONS = [
  { q: 'Who buys custom luxury online, and why?', why: 'Takshila was new, so we had no data to copy and nobody to benchmark against.' },
  { q: 'What stops them from buying?', why: 'Custom jewelry is costly and can’t be returned like a T-shirt. We needed to know where trust breaks.' },
  { q: 'How do people actually work with AI and designers?', why: 'The Design Studio was the core of the product, and we had only assumed people could prompt.' }
];

const METHODS = [
  { name: 'In-depth interviews', n: '15', note: '60-min JTBD interviews over Google Meet' },
  { name: 'Affinity mapping', n: '9', note: 'Interview notes clustered into themes in FigJam' },
  { name: 'Competitor analysis', n: '10', note: 'Scored on threat, learning, features and emotion' },
  { name: 'Research papers', n: '15', note: 'HCI and behavioural studies behind key decisions' }
];

export const ResearchPlan = () => (
  <section className="tk-section" id="tk-research-plan">
    <SectionLabel>Research</SectionLabel>
    <h2>Why we started with research</h2>
    <p>
      Takshila is a new kind of marketplace, so there was no playbook to borrow. Before designing anything, we wrote
      down the three things we didn’t know, and picked a method for each.
    </p>
    <ol className="rs-questions">
      {QUESTIONS.map((x, i) => (
        <li key={x.q}>
          <span className="rs-n">0{i + 1}</span>
          <strong>{x.q}</strong>
          <span>{x.why}</span>
        </li>
      ))}
    </ol>
    <h3 className="tk-subhead">What we did</h3>
    <ul className="rs-methods">
      {METHODS.map(m => (
        <li key={m.name}>
          <span className="rs-big">{m.n}</span>
          <strong>{m.name}</strong>
          <span>{m.note}</span>
        </li>
      ))}
    </ul>
  </section>
);

/* ---------- 2. Who we talked to ---------- */
const PERSONAS = [
  { name: 'The Collector', hhi: '$250K+', note: 'Buys fine jewelry and furniture, $5,000+ orders' },
  { name: 'The Gifter', hhi: '$150K+', note: 'Shops for others: jewelry, fashion, fragrance' },
  { name: 'The Aspirational', hhi: '$80–150K', note: 'Digital-first, saves up for one special piece' },
  { name: 'The Home Curator', hhi: '$120K+', note: 'Furniture and décor, buys to express taste' },
  { name: 'The Design Explorer', hhi: '$100K+', note: 'Wants to make things, AI Studio’s natural user' }
];

const CRITERIA = [
  'Household income and luxury spend in the last 12 months',
  'Where they buy luxury today, and how they research',
  'How often they shop online, and how they feel about AI',
  'Interest in customising, and in knowing the maker',
  'Gifting habits: how often, for whom, what budget',
  'Hard exclusions, e.g. anyone below the price point, or working in the industry'
];

export const Recruiting = () => (
  <section className="tk-section" id="tk-recruit">
    <h2>Choosing who to talk to</h2>
    <p>
      Talking to “anyone who buys jewelry” would have told us little. We built a screener on <strong>14 criteria</strong>{' '}
      to find US buyers who could actually afford and judge a luxury custom piece, plus the designers and artisans on
      the other side.
    </p>
    <div className="rs-two">
      <div>
        <h3 className="tk-subhead">What we screened for</h3>
        <ul className="rs-list">
          {CRITERIA.map(c => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="tk-subhead">Five buyer profiles we recruited for</h3>
        <ul className="rs-personas">
          {PERSONAS.map(p => (
            <li key={p.name}>
              <strong>{p.name}</strong>
              <span className="rs-tag">{p.hhi}</span>
              <span>{p.note}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

/* ---------- 3. One interview, as captured ---------- */
export const InterviewNotes = () => (
  <section className="tk-section" id="tk-notes">
    <h2>From each interview, one board</h2>
    <p>
      After every call, the interviewer turned their notes into one FigJam board: shopping habits, decision factors,
      pain points, customising, AI and gifting, plus the lines that stuck. Here’s one of them.
    </p>
    <Proof
      src={interviewBoard}
      alt="FigJam board for one interviewee: shopping behaviour, decision factors, pain points, customisation, AI tools and gifting, with six quotes"
      caption="One interviewee’s board. Name hidden for privacy."
      width={2400}
      height={1525}
    />
    <ul className="rs-quotes">
      <li>“AI is like the dumb kid trying to become the smart kid.”</li>
      <li>“I don’t care about speed as much as I do about accuracy.”</li>
      <li>“You cannot replicate exactly what’s in your brain to somebody.”</li>
    </ul>
  </section>
);

/* ---------- 4. Synthesis: affinity map → JTBD ---------- */
const THEMES = [
  'Budget & checkout',
  'Trust',
  'Customisation',
  'Gifting',
  'Returns',
  'Delivery',
  'Designer collaboration',
  'AI behaviour',
  'Buying intent'
];

const JOBS = [
  {
    kind: 'Functional',
    about: 'Getting the task done',
    items: [
      ['I’m ready to buy', 'to know the full cost upfront', 'extra charges don’t make me reconsider'],
      ['customising a product', 'a guided process that understands my idea', 'I create something close to what I imagined'],
      ['I order a piece for an occasion', 'a clear delivery date and early notice of delays', 'it arrives when it matters']
    ]
  },
  {
    kind: 'Emotional',
    about: 'How they want to feel',
    items: [
      ['buying something valuable online', 'transparency and proof it’s genuine', 'I trust who I’m buying from'],
      ['sharing my idea with a designer', 'to feel heard', 'I feel like a collaborator, not just giving instructions']
    ]
  },
  {
    kind: 'Social',
    about: 'How they want to be seen',
    items: [
      ['gifting someone I love', 'something handmade or custom', 'they feel truly special and valued'],
      ['deciding what to buy', 'to see what’s trending', 'my choice feels validated by others']
    ]
  }
];

const FORCES = [
  { k: 'Push', d: 'What’s wrong today', t: 'Photos don’t match the product. Fake reviews. Too many options to narrow down.' },
  { k: 'Pull', d: 'What draws them to Takshila', t: 'Something personal and one-of-a-kind, made for an occasion that matters.' },
  { k: 'Anxiety', d: 'What holds them back', t: 'Can’t touch it. Will it arrive on time? Will the AI get my idea? Can I return it?' },
  { k: 'Habit', d: 'What keeps them where they are', t: 'Ready-made is familiar. Expensive pieces get bought in a store.' }
];

export const Synthesis = () => (
  <section className="tk-section" id="tk-synthesis">
    <SectionLabel>Synthesis</SectionLabel>
    <h2>From 15 conversations to a few clear jobs</h2>
    <p>
      We put every observation on a sticky note, then grouped them until themes appeared. Nine themes held up across
      buyers, designers and artisans.
    </p>
    <ul className="rs-chips">
      {THEMES.map(t => (
        <li key={t}>{t}</li>
      ))}
    </ul>
    <div className="rs-two rs-two--even">
      <Proof
        src={affinityBudget}
        alt="Affinity cluster on budget and checkout, with sticky notes from interviews"
        caption="Budget & checkout cluster"
        width={2376}
        height={992}
      />
      <Proof
        src={affinityTrust}
        alt="Affinity cluster on trust behaviour, with sticky notes from interviews"
        caption="Trust cluster"
        width={1808}
        height={1104}
      />
    </div>

    <h3 className="tk-subhead">Writing them as jobs</h3>
    <p>
      Each cluster became a job statement: <em>When [situation], I want [motivation], so I can [outcome].</em> This kept
      us on what people are trying to get done, not on features. We wrote 29, then grouped them by functional,
      emotional and social jobs.
    </p>
    <div className="rs-jobs">
      {JOBS.map(g => (
        <div key={g.kind} className="rs-jobcol" data-kind={g.kind.toLowerCase()}>
          <h4>
            {g.kind}
            <span>{g.about}</span>
          </h4>
          <ul>
            {g.items.map(([when, want, so]) => (
              <li key={when}>
                <p><b>When</b>{when},</p>
                <p><b>I want</b>{want},</p>
                <p><b>So</b>{so}.</p>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>

    <h3 className="tk-subhead">The forces behind a switch</h3>
    <p>
      People only switch to something new when the push and pull beat their anxiety and habits. Mapping the four forces
      showed us that our real job wasn’t adding features. It was <strong>lowering anxiety</strong>.
    </p>
    <ul className="rs-forces">
      {FORCES.map(f => (
        <li key={f.k} data-force={f.k.toLowerCase()}>
          <strong>{f.k}</strong>
          <span className="rs-d">{f.d}</span>
          <span>{f.t}</span>
        </li>
      ))}
    </ul>
    <Proof
      src={jtbdMap}
      alt="Full FigJam map of job statements, each with the sticky notes that support it"
      caption="The full JTBD map. Every job statement sits above the sticky notes that support it."
      width={2400}
      height={1089}
    />
  </section>
);

/* ---------- 5. Competitor analysis: how we chose, how we scored ---------- */
const TIERS = [
  {
    n: '1',
    tier: 'Direct',
    why: 'Sell custom or handmade jewelry to the same buyer.',
    names: ['Etsy', 'Brilliant Earth', 'CustomMade', 'Arcade.ai']
  },
  {
    n: '2',
    tier: 'Category',
    why: 'Win on a pattern we need: social selling, AR try-on, authentication.',
    names: ['Depop', 'With Clarity', 'StockX']
  },
  {
    n: '3',
    tier: 'Tool layer',
    why: 'Power the tools or AI a seller could use instead of us.',
    names: ['Shopify', 'Thyne.ai', 'Tashvi.ai']
  }
];

// One competitor (Etsy), read through each lens, straight from the spreadsheet.
const LENSES = [
  { lens: 'Business model', scale: 'Notes', etsy: '6.5% fee per sale + listing and ad fees' },
  { lens: 'Scale', scale: 'Notes', etsy: '$2.7B revenue, ~90M buyers' },
  { lens: 'Threat to us', scale: '1–5', etsy: '4', score: 4 },
  { lens: 'What we can learn', scale: '1–5', etsy: '2', score: 2 },
  { lens: 'Features', scale: '21 × present / partial / absent', etsy: 'No AI design tool, no named artisan' },
  { lens: 'UX audit', scale: '11 areas, onboarding to post-purchase', etsy: 'Fast 3–4 step checkout, no maker story after' },
  { lens: 'Emotional score', scale: '6 × 1–5', etsy: '12 / 30, lowest on anticipation, authorship and permanence' },
  { lens: 'Customer complaints', scale: 'Reviews and forums', etsy: 'Buyers no longer trust that items are really handmade' }
];

const COMPETITOR_NAMES = ['Etsy', 'Brilliant Earth', 'CustomMade', 'Arcade.ai', 'StockX', 'Shopify', 'Thyne.ai', 'Tashvi.ai', 'With Clarity', 'Depop'];
// Y = present, P = partial, N = absent. From the Feature Matrix sheet.
const FEATURES = [
  { f: 'AI design tool for buyers', v: 'NPNYNNPYNN' },
  { f: 'Buyer co-directs the design', v: 'NPYPNNPNPN' },
  { f: 'Customer + designer + artisan network', v: 'NNNNNNNNNN', gap: true },
  { f: 'Named artisan on every piece', v: 'NNNNNNNNNN', gap: true },
  { f: 'Full cost breakdown for the buyer', v: 'NNPNPNYNNN', gap: true },
  { f: 'Live updates while it’s being made', v: 'NNNNNNPNNN', gap: true },
  { f: 'Guest checkout', v: 'YYYYYNPNYN' },
  { f: 'AR / 3D preview', v: 'NYYPNNNPYN' },
  { f: 'Social feed / community', v: 'PPNNPNNPNY' }
];
const MARK = { Y: ['●', 'Present'], P: ['◐', 'Partial'], N: ['○', 'Absent'] };

const EMOTION = [
  { k: 'Trust', v: 3.8 },
  { k: 'Authorship', v: 2.4 },
  { k: 'Belonging', v: 2.2 },
  { k: 'Permanence', v: 2.2 },
  { k: 'Storytelling', v: 2.0 },
  { k: 'Anticipation', v: 1.9 }
];

const OPPS = [
  { k: 'Build first', d: 'High need, competitors weak', items: ['Named artisan on every piece', 'Live making updates', 'Full cost shown upfront'] },
  { k: 'Match', d: 'High need, competitors strong', items: ['Guest checkout', 'Order tracking', 'Mobile-first', 'AI design quality'] },
  { k: 'Defer', d: 'Low need for now', items: ['Resale marketplace', 'Perfume and other categories'] },
  { k: 'Ignore', d: 'Not our battle', items: ['Flash sales', 'Print-on-demand'] }
];

const SHEETS = [
  { src: sheetFeatures, w: 2256, h: 1668, cap: 'Feature Matrix: 21 features across 10 competitors' },
  { src: sheetCompetitors, w: 2960, h: 3000, cap: 'Competitors: tier, threat, learning, strengths, gaps and our response' },
  { src: sheetEmotion, w: 1872, h: 1058, cap: 'Emotional Scores: six feelings, scored 1–5' },
  { src: sheetOpps, w: 1447, h: 1440, cap: 'Opportunity Matrix: build first, match, defer, ignore' }
];

export const CompetitorMethod = () => (
  <>
    <p>
      We picked competitors by <strong>who our buyer would otherwise use</strong>, not just who sells jewelry. That
      gave us 10 competitors in three tiers.
    </p>
    <ul className="rs-tiers">
      {TIERS.map(t => (
        <li key={t.tier}>
          <span className="rs-tier-n">Tier {t.n}</span>
          <strong>{t.tier}</strong>
          <span>{t.why}</span>
          <ul>
            {t.names.map(n => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </li>
      ))}
    </ul>

    <h3 className="tk-subhead">What we compared: every competitor, through eight lenses</h3>
    <p className="rs-small">Here’s how one competitor, Etsy, reads through each lens.</p>
    <div className="rs-lenses" role="table" aria-label="Lenses used to compare competitors, with Etsy as the example">
      <div className="rs-lens rs-lens--head" role="row">
        <span role="columnheader">Lens</span>
        <span role="columnheader">How we measured</span>
        <span role="columnheader">Etsy</span>
      </div>
      {LENSES.map((l, i) => (
        <div className="rs-lens" role="row" key={l.lens}>
          <span role="cell">
            <i>{String(i + 1).padStart(2, '0')}</i>
            {l.lens}
          </span>
          <span role="cell" className="rs-scale">{l.scale}</span>
          <span role="cell">
            {l.score ? (
              <span className="rs-dots" aria-label={`${l.score} out of 5`}>
                {[1, 2, 3, 4, 5].map(d => (
                  <b key={d} className={d <= l.score ? 'on' : undefined} />
                ))}
              </span>
            ) : null}
            {l.etsy}
          </span>
        </div>
      ))}
    </div>

    <h3 className="tk-subhead">Side by side: what each competitor offers</h3>
    <div className="rs-matrix-wrap">
      <table className="rs-matrix">
        <thead>
          <tr>
            <th scope="col">Feature</th>
            {COMPETITOR_NAMES.map(n => (
              <th scope="col" key={n}>
                <span>{n}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {FEATURES.map(row => (
            <tr key={row.f} className={row.gap ? 'is-gap' : undefined}>
              <th scope="row">
                {row.f}
                {row.gap && <em>No one does this</em>}
              </th>
              {[...row.v].map((c, i) => (
                <td key={COMPETITOR_NAMES[i]} data-v={c} title={`${COMPETITOR_NAMES[i]}: ${MARK[c][1]}`}>
                  <span aria-hidden="true">{MARK[c][0]}</span>
                  <span className="rs-sr">{MARK[c][1]}</span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <p className="rs-legend">
      <span>● Present</span>
      <span>◐ Partial</span>
      <span>○ Absent</span>
    </p>

    <div className="rs-two">
      <div>
        <h3 className="tk-subhead">Where everyone falls short</h3>
        <p className="rs-small">Average emotional score across the 10 competitors, out of 5.</p>
        <ul className="rs-bars">
          {EMOTION.map(e => (
            <li key={e.k}>
              <span>{e.k}</span>
              <span className="rs-bar">
                <i style={{ width: `${(e.v / 5) * 100}%` }} />
              </span>
              <span className="rs-v">{e.v.toFixed(1)}</span>
            </li>
          ))}
        </ul>
      </div>
      <p className="rs-callout">
        Everyone earns trust. Almost no one makes the wait exciting, or makes the buyer feel they made something.
        <strong> That gap became our pitch.</strong>
      </p>
    </div>

    <h3 className="tk-subhead">What it told us to build</h3>
    <ul className="rs-opps">
      {OPPS.map(o => (
        <li key={o.k}>
          <strong>{o.k}</strong>
          <span className="rs-d">{o.d}</span>
          <ul>
            {o.items.map(i => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </li>
      ))}
    </ul>

    <h3 className="tk-subhead">The spreadsheet behind it</h3>
    <p className="rs-small">Straight from our competitor analysis file. Click any sheet to read it in full.</p>
    <div className="rs-sheets">
      {SHEETS.map(x => (
        <Proof key={x.cap} src={x.src} alt={x.cap} caption={x.cap} width={x.w} height={x.h} />
      ))}
    </div>
  </>
);

/* ---------- 6. Secondary research ---------- */
const PAPERS = [
  { t: 'Adaptive Prompt Elicitation for Text-to-Image Generation', a: 'Wen', use: 'Ask before you generate' },
  { t: 'Promptify: Interactive Prompt Exploration with LLMs', a: 'Brade et al.', use: 'Ask before you generate' },
  { t: 'The Effects of Generative AI on Design Fixation', a: 'Wadinambiarachchi et al.', use: 'Ask before you generate' },
  { t: 'Choice Overload: A Conceptual Review and Meta-Analysis', a: 'Chernev, Böckenholt, Goodman', use: 'Three options' },
  { t: 'The Paradox of Choice', a: 'Schwartz', use: 'Three options' },
  { t: 'Pagination vs Infinite Scrolling in Leisure Browsing', a: 'Campbell, Chin, Lee', use: 'Feed checkpoint' },
  { t: 'Infinite Scrolling Is Not for Every Website', a: 'Loranger, NN/g', use: 'Feed checkpoint' }
];

export const SecondaryResearch = () => (
  <section className="tk-section" id="tk-papers">
    <h2>Checking our ideas against research</h2>
    <p>
      For Project North Star, interviews told us <em>what</em> people struggled with. For the <em>how</em>, I read{' '}
      <strong>15 HCI and behavioural papers</strong> and wrote a hypothesis before each big Design Studio decision. A
      few that shaped the work:
    </p>
    <ul className="rs-papers">
      {PAPERS.map(p => (
        <li key={p.t}>
          <span>
            <strong>{p.t}</strong>
            <em>{p.a}</em>
          </span>
          <span className="rs-tag">{p.use}</span>
        </li>
      ))}
    </ul>
    <blockquote className="rs-hypo">
      <span>My hypothesis</span>
      Show many AI designs and people stop choosing one. They start building an imaginary fifth from parts of each,
      which today’s AI can’t make, so they end up less satisfied.
    </blockquote>
  </section>
);

/* ---------- 0. How we worked: the process, and where it looped ---------- */
const STAGES = [
  { k: 'Discover', d: 'Research plan, screener, 15 interviews, 10 competitors' },
  { k: 'Define', d: 'Affinity map, JTBD statements, four insights' },
  { k: 'Ideate', d: 'FigJam ideation, design principles, research papers' },
  { k: 'Design', d: 'Flows and IA, then wireframes, then high fidelity' },
  { k: 'Review & build', d: 'Team reviews, dev handoff, live-site checks' }
];

const LOOPS = [
  { from: 'Design', to: 'Design', text: 'Every redesigned screen went through 2–3 rounds before sign-off.' },
  { from: 'Ideate', to: 'Discover', text: 'Design Studio questions sent us back to papers and a written hypothesis before we chose three options.' },
  { from: 'Review & build', to: 'Design', text: 'The live Orders page didn’t match the design, so it came back, and we set up a weekly sync with tech.' }
];

export const ProcessOverview = () => (
  <section className="tk-section" id="tk-process">
    <SectionLabel>Process</SectionLabel>
    <h2>How we went into it</h2>
    <p>
      We didn’t start with screens. We started with what we didn’t know. The work moved through five stages, but never
      in a straight line. Below is where it looped back.
    </p>
    <ol className="rs-stages">
      {STAGES.map((s, i) => (
        <li key={s.k}>
          <span className="rs-n">0{i + 1}</span>
          <strong>{s.k}</strong>
          <span>{s.d}</span>
        </li>
      ))}
    </ol>
    <ul className="rs-loops">
      {LOOPS.map(l => (
        <li key={l.text}>
          <span className="rs-loop-tag">
            ↺ {l.from === l.to ? `Within ${l.from}` : `${l.from} → back to ${l.to}`}
          </span>
          <span>{l.text}</span>
        </li>
      ))}
    </ul>
  </section>
);
