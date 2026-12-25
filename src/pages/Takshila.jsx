import filmPortrait from '../assets/takshila/film/intro-portrait.mp4';
import film from '../assets/takshila/film/intro.mp4';
import logo from '../assets/takshila/logo-mask.png';
import { Asking, Dots, Kit, Marks, Points, Quotes, Steps, Versions, Walkthrough, Watch } from '../components/case/figures';
import { pictures } from '../components/case/images';
import { Beat, Brief, Cards, CasePage, Chapter, Columns, Decision, Feature, Sub } from '../components/case/parts';
import { Process } from '../components/case/Process';
import { RingMap } from '../components/case/RingMap';
import { Shot } from '../components/case/Shot';
import FilmIntro from '../components/finworld/FilmIntro';
import {
  BuildGrid,
  Checkpoint,
  Clicks,
  Feelings,
  Forces,
  Gaps,
  Guess,
  IncomeChart,
  Jobs,
  Methods,
  OptionCounts,
  People,
  ProductChoices,
  ProductPages,
  ReportCard,
  Screener,
  Split,
  Stickies,
  Tiers,
  Tries,
  Unknowns
} from '../components/takshila/figures';
import { ThreatMap } from '../components/takshila/ThreatMap';
import { CHAPTERS, COMPETITORS, FESTIVE, HERO, ITERATIONS, KIT, NORTH_STAR, OUTCOME, PRODUCT, REDESIGN, RESEARCH, WORK } from '../content/takshila';

const pic = pictures('takshila');

// Every box below is a part of a picture, [x, y, width, height] in its own pixels.

// The old and new version of each redesigned screen. The new ones are tall, so ratio shows their top part.
// The first two sit side by side, so they share the shape of the second, which is a strip.
const REDESIGNED = {
  orders: { before: 'before-orders', after: 'screen-my-activity', ratio: '2000 / 828' },
  tracking: { before: 'before-tracking', after: 'order-tracking-steps', ratio: '2000 / 828' },
  edit: { before: 'before-edit', after: 'screen-edit-product' },
  community: { before: 'before-community', after: 'screen-community' },
  profile: { before: 'before-profile', after: 'screen-profile-feed' },
  material: { after: 'screen-material', box: [0, 250, 1440, 960] }
};

// What to show of each version, and the ring around what changed in it.
const STUDIO = {
  boxes: { 'iterations/studio-1': [0, 0, 1440, 900], 'iterations/studio-2': [0, 0, 1440, 900], 'iterations/studio-3': [0, 0, 1440, 900] },
  marks: {
    'iterations/studio-1': [44, 494, 883, 272],
    'iterations/studio-2': [44, 286, 571, 207],
    'iterations/studio-3': [44, 256, 807, 316],
    'iterations/studio-4': [120, 143, 375, 591]
  }
};
const PAGE = {
  boxes: {
    'iterations/page-1': [0, 0, 1440, 1200],
    'product-page-old': [0, 200, 1440, 1200],
    'iterations/page-3': [0, 60, 1440, 1200],
    'product-page-new': [0, 60, 1440, 1200]
  },
  marks: {
    'iterations/page-1': [935, 167, 445, 235],
    'product-page-old': [719, 684, 685, 696],
    'iterations/page-3': [736, 570, 664, 450],
    'product-page-new': [55, 113, 744, 1127]
  }
};
const HOME = {
  boxes: { 'iterations/home-1': [0, 0, 1440, 1800], 'iterations/home-2': [0, 0, 1440, 1800], 'iterations/home-3': [0, 0, 1440, 1800] },
  marks: {
    'iterations/home-1': [40, 1010, 1350, 500],
    'iterations/home-2': [10, 250, 1080, 360],
    'iterations/home-3': [238, 1410, 960, 280]
  }
};

// What came out of it, in the order of OUTCOME.results. Photos from Unsplash (unsplash.com/photos/…):
// wewzzx11ShI, O-9A6oE7Lkw, dWYU3i-mqEo and 9Foi-h8zmIU.
const RESULTS = ['shop', 'orders', 'team', 'bench'].map(id => pic(`outcome-${id}`));

const LOGO = { src: logo, ratio: '346 / 64' };

const SHEETS = {
  features: 'research/sheet-feature-matrix',
  competitors: 'research/sheet-competitors',
  feelings: 'research/sheet-emotional-scores',
  opportunities: 'research/sheet-opportunity-matrix'
};

// Takshila case study (/work/takshila).
const Takshila = () => {
  const { parts, stakeholders, process, principles } = PRODUCT;
  const { who, interviews, board, themes, jobs, forces, insights } = RESEARCH;
  const { tiers, lenses, matrix, feelings, threats, build, sheets } = COMPETITORS;
  const { fixation, papers, ask, steps, options, feed } = NORTH_STAR;
  const { audit, product, checkout, shop } = FESTIVE;
  const { rounds, studio, page, home, tries } = ITERATIONS;
  const { metrics, reflection, journey } = OUTCOME;

  return (
    <CasePage
      project="takshila"
      hero={HERO}
      logo={LOGO}
      chapters={CHAPTERS}
      intro={<FilmIntro film={film} portrait={filmPortrait} background="#1a0b0e" coverUntil={6.3} />}
    >
      <Chapter id="my-work" data={WORK}>
        <Cards items={WORK.projects} />
      </Chapter>

      <Chapter id="product" data={PRODUCT}>
        <Beat data={PRODUCT.first}>
          <People items={PRODUCT.people} />
        </Beat>

        <Beat data={parts}>
          <ul className="tl-screens">
            {parts.screens.map(s => (
              <li key={s.id}>
                <img {...pic(`know-${s.id}`)} alt={s.alt} loading="lazy" />
                <h4>{s.name}</h4>
                <p className="cs-small">{s.text}</p>
              </li>
            ))}
          </ul>
        </Beat>

        <Beat data={stakeholders}>
          <RingMap
            rings={stakeholders.rings}
            centre={
              <>
                <span className="cs-ringmap-logo" style={{ '--logo': `url(${LOGO.src})`, '--ratio': LOGO.ratio }} />
                <small>
                  Design, collaborate,
                  <br />
                  create, own
                </small>
              </>
            }
          />
        </Beat>

        <Beat data={process}>
          <Process stages={process.stages} loops={process.loops} />
        </Beat>

        <Beat data={principles}>
          <Points items={principles.items} />
        </Beat>
      </Chapter>

      <Chapter id="research" data={RESEARCH}>
        <Beat data={RESEARCH.first}>
          <Unknowns items={RESEARCH.questions} />
          <Methods items={RESEARCH.methods} />
        </Beat>

        <Beat data={who}>
          <Screener data={who} />
          <Sub heading={who.profilesHeading}>
            <IncomeChart profiles={who.profiles} />
          </Sub>
        </Beat>

        <Beat data={interviews}>
          <Asking no={interviews.no} yes={interviews.yes} />
          <p className="tl-led">
            <Dots n={interviews.led.n} of={interviews.led.of} />
            {interviews.led.text}
          </p>
          <ul className="cs-three">
            {interviews.calls.map(c => (
              <li key={c.id}>
                <Shot {...pic(`interview-${c.id}`)} ratio="21 / 10" alt={c.alt} />
                <p className="cs-small">{c.name}</p>
              </li>
            ))}
          </ul>
          <p className="cs-caption">{interviews.note}</p>
        </Beat>

        <Beat data={board}>
          <div className="cs-beside" style={{ '--columns': '2fr 1fr' }}>
            <figure>
              <Shot {...pic('research/interview-board')} alt={board.alt} dense />
              <figcaption>{board.caption}</figcaption>
            </figure>
            <Quotes items={board.quotes} />
          </div>
        </Beat>

        <Beat data={themes}>
          <Stickies items={themes.notes} />
          <div className="cs-fit">
            {themes.clusters.map(c => {
              const image = pic(`research/affinity-${c.id}`);
              return (
                <figure key={c.id} style={{ '--ratio': image.width / image.height }}>
                  <Shot {...image} alt={c.alt} dense />
                  <figcaption>{c.caption}</figcaption>
                </figure>
              );
            })}
          </div>
        </Beat>

        <Beat data={jobs}>
          <Jobs head={jobs.head} groups={jobs.groups} />
          <Shot {...pic('research/jtbd-map')} wide="18 / 5" alt={jobs.mapAlt} dense />
          <p className="cs-caption">{jobs.mapCaption}</p>
        </Beat>

        <Beat data={forces}>
          <Forces data={forces} />
        </Beat>

        <Beat data={insights}>
          <Cards items={insights.items} />
        </Beat>
      </Chapter>

      <Chapter id="competitors" data={COMPETITORS}>
        <Beat data={COMPETITORS.first}>
          <Tiers tiers={tiers} />
        </Beat>

        <Beat data={lenses}>
          <ReportCard tiles={lenses.tiles} />
        </Beat>

        <Beat data={matrix}>
          <Marks
            label="What each competitor has"
            columns={tiers.map(t => ({ name: t.tier, columns: t.names }))}
            rows={matrix.rows}
            words={matrix.words}
          />
        </Beat>

        <Beat data={feelings}>
          <Feelings data={feelings} />
        </Beat>

        <Beat data={threats}>
          <ThreatMap items={threats.items} caption={threats.caption} />
        </Beat>

        <Beat data={build}>
          <BuildGrid axes={build.axes} cells={build.cells} />
        </Beat>

        <Beat data={sheets}>
          <ul className="tl-sheets">
            {sheets.items.map(s => (
              <li key={s.id}>
                <Shot {...pic(SHEETS[s.id])} ratio="3 / 2" alt={`${s.name} sheet: ${s.text}`} dense />
                <h4>{s.name}</h4>
                <p className="cs-small">{s.text}</p>
              </li>
            ))}
          </ul>
        </Beat>
      </Chapter>

      <Chapter id="north-star" data={NORTH_STAR}>
        <Beat data={fixation}>
          <ul className="tl-prompters">
            {fixation.users.map(u => (
              <li key={u.id}>
                <img {...pic(`prompt-${u.id}`)} alt={u.alt} loading="lazy" />
                <div>
                  <h4>{u.title}</h4>
                  {u.focus && <p className="cs-tag">{fixation.focusLabel}</p>}
                </div>
              </li>
            ))}
          </ul>
        </Beat>

        <Beat data={papers}>
          <Guess data={papers.guess} />
          <Shot {...pic('research/papers-sheet')} wide="4 / 1" alt={papers.alt} dense />
          <p className="cs-caption">{papers.caption}</p>
        </Beat>

        <Feature id="design-studio" data={ask} band split>
          <Walkthrough shot={pic('screen-ask-first')} alt={ask.alt} pins={ask.pins} />
        </Feature>

        <Beat data={steps}>
          <Steps items={steps.items} skip="Questions" note={steps.skip} />
        </Beat>

        <Feature data={options}>
          <OptionCounts counts={options.counts} directions={options.directions} />
        </Feature>

        <Feature data={feed} split>
          <Checkpoint alt={feed.alt} mark={feed.mark} />
        </Feature>
      </Chapter>

      <Chapter id="festive-season" data={FESTIVE}>
        <Beat data={FESTIVE.first}>
          <Steps items={audit} />
        </Beat>

        <Beat id="product-page" data={product}>
          <div className="tl-product">
            <ProductPages data={product} />
            <ProductChoices choices={product.choices} />
          </div>
        </Beat>

        <Beat data={checkout}>
          <Clicks rows={checkout.rows} />
          <Decision {...checkout.decision} />
        </Beat>

        <Beat data={shop}>
          <Split data={shop.split} />
          <Shot {...pic('shop-page-top')} wide="5 / 2" opens={pic('shop-page')} alt={shop.alt} />
        </Beat>
      </Chapter>

      <Chapter id="redesign" data={REDESIGN}>
        <Beat data={REDESIGN.first}>
          <ul className="tl-redesigns">
            {REDESIGN.screens.map(s => {
              const { before, after, box, ratio = box ? undefined : '3 / 2' } = REDESIGNED[s.id];
              return (
                <li key={s.id}>
                  <Shot {...pic(after)} ratio={ratio} box={box} alt={`The redesigned ${s.name} screen`} />
                  <div>
                    <h4>{s.name}</h4>
                    <p>{s.text}</p>
                  </div>
                  {before && (
                    <figure>
                      <figcaption>Before</figcaption>
                      <Shot {...pic(before)} alt={`The old ${s.name} screen on takshila.cloud`} />
                    </figure>
                  )}
                </li>
              );
            })}
          </ul>
        </Beat>

        <Beat data={REDESIGN.build}>
          <Gaps data={REDESIGN.build} />
        </Beat>

        <Beat data={KIT}>
          <Kit kit={KIT} pic={pic} />
        </Beat>
      </Chapter>

      <Chapter id="iterations" data={ITERATIONS}>
        <Beat data={rounds}>
          <Steps items={rounds.items} />
        </Beat>

        <Beat data={studio}>
          <Versions items={studio.items} pic={pic} last={studio.last} {...STUDIO} />
        </Beat>

        <Beat data={page}>
          <Versions items={page.items} pic={pic} last={page.last} {...PAGE} />
        </Beat>

        <Beat data={home}>
          <Versions items={home.items} pic={pic} last={home.last} {...HOME} />
        </Beat>

        <Beat data={tries}>
          <Tries data={tries} />
        </Beat>
      </Chapter>

      <Chapter id="success-metrics" data={metrics}>
        <Watch items={metrics.items} />
      </Chapter>

      <Chapter id="outcome" data={OUTCOME}>
        <Beat data={OUTCOME.first}>
          <Brief items={OUTCOME.results} pictures={RESULTS} />
        </Beat>

        <Beat data={reflection}>
          <Columns items={reflection.columns} />
        </Beat>

        <Beat data={journey}>
          <div className="cs-fit">
            {[pic('team-fun-day'), pic('goodbye-call')].map((photo, i) => (
              <img key={photo.src} {...photo} alt={journey.photos[i].alt} loading="lazy" style={{ '--ratio': photo.width / photo.height }} />
            ))}
          </div>
        </Beat>
      </Chapter>
    </CasePage>
  );
};

export default Takshila;
