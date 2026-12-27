import filmPortrait from '../assets/takshila/film/intro-portrait.mp4';
import film from '../assets/takshila/film/intro.mp4';
import logo from '../assets/takshila/logo-mask.png';
import { Asking, Dots, Kit, Marks, Points, Quotes, Steps, Versions, Walkthrough, Watch } from '../components/case/figures';
import { pictures } from '../components/case/images';
import { Beat, CasePage, Chapter, Columns, Decision, Feature, Sub } from '../components/case/parts';
import { Process } from '../components/case/Process';
import { RingMap } from '../components/case/RingMap';
import { Shot } from '../components/case/Shot';
import FilmIntro from '../components/finworld/FilmIntro';
import { Facts, Live, Pair, Seasons, Stage } from '../components/takshila/decisions';
import {
  BuildGrid,
  Checkpoint,
  ChristmasArt,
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
  Prompters,
  ReportCard,
  RingArt,
  SketchArt,
  Split,
  Tiers,
  Tries,
  Unknowns,
  WorkPrints
} from '../components/takshila/figures';
import { Screener, Wall } from '../components/takshila/play';
import { ThreatMap } from '../components/takshila/ThreatMap';
import '../components/takshila/look.css';
import {
  BUYING,
  CHAPTERS,
  CHRISTMAS,
  COMPETITORS,
  HERO,
  KIT,
  LOOKING_BACK,
  METRICS,
  OUTCOME,
  PROBLEM,
  PRODUCT,
  REDESIGN,
  RESEARCH,
  STUDIO
} from '../content/takshila';

const pic = pictures('takshila');

// Every box below is a part of a picture, [x, y, width, height] in its own pixels.

// The old and new version of each redesigned screen. The new ones are tall, so ratio shows their top part.
// The first is the widest, the next two share a row, and the last three share another.
const REDESIGNED = {
  orders: { before: 'before-orders', after: 'screen-my-activity', ratio: '2000 / 828' },
  tracking: { before: 'before-tracking', after: 'screen-order-tracking' },
  edit: { before: 'before-edit', after: 'screen-edit-product' },
  community: { before: 'before-community', after: 'screen-community' },
  profile: { before: 'before-profile', after: 'screen-profile-feed' },
  material: { after: 'screen-material', box: [0, 250, 1440, 960] }
};

// What to show of each version, and the ring around what changed in it.
const STUDIO_VERSIONS = {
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
    'product-page-new': [0, 0, 1440, 1200]
  },
  marks: {
    'iterations/page-1': [935, 167, 445, 235],
    'product-page-old': [719, 684, 685, 696],
    'iterations/page-3': [736, 570, 664, 450],
    'product-page-new': [55, 113, 744, 780]
  }
};
const HOME = {
  boxes: { 'iterations/home-1': [0, 560, 1440, 960], 'iterations/home-2': [0, 0, 1440, 960], 'iterations/home-3': [0, 860, 1440, 960] },
  marks: {
    'iterations/home-1': [40, 1010, 1350, 500],
    'iterations/home-2': [10, 250, 1080, 360],
    'iterations/home-3': [238, 1410, 960, 280],
    'live/hero': [290, 640, 860, 290]
  }
};

const LOGO = { src: logo, ratio: '346 / 64' };

const SHEETS = {
  features: 'research/sheet-feature-matrix',
  competitors: 'research/sheet-competitors',
  feelings: 'research/sheet-emotional-scores',
  opportunities: 'research/sheet-opportunity-matrix'
};

// Takshila case study (/work/takshila).
const Takshila = () => {
  const { parts, stakeholders } = PRODUCT;
  const { who, interviews, board, themes, jobs } = RESEARCH;
  const { tiers, lenses, matrix, feelings, threats, build, sheets } = COMPETITORS;
  const { audit, principles, decisions } = PROBLEM;
  const { options, flow } = STUDIO;
  const { shop, checkout } = BUYING;
  const { feed, process } = REDESIGN;
  const { reflection, journey } = LOOKING_BACK;

  return (
    <CasePage
      project="takshila"
      hero={HERO}
      logo={LOGO}
      chapters={CHAPTERS}
      intro={<FilmIntro film={film} portrait={filmPortrait} background="#1a0b0e" coverUntil={6.3} />}
    >
      <Chapter id="product" data={PRODUCT}>
        <Beat data={PRODUCT.first}>
          <People items={PRODUCT.people} />
        </Beat>

        <Beat data={parts}>
          <ul className="tl-screens tl-loose">
            {parts.screens.map(s => (
              <li key={s.id}>
                <img {...pic(`know-${s.id}`)} alt={s.alt} loading="lazy" />
                <h4>{s.name}</h4>
                <p className="cs-small">{s.text}</p>
              </li>
            ))}
          </ul>
        </Beat>

        <Beat data={stakeholders} weight="quiet">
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
      </Chapter>

      <Chapter id="research" data={RESEARCH}>
        <Beat data={RESEARCH.first} weight="aside">
          <Unknowns items={RESEARCH.questions} />
          <Methods items={RESEARCH.methods} />
        </Beat>

        <Beat data={who} weight="quiet">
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
          <ul className="cs-three tl-loose">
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
          <Wall items={themes.notes} {...themes.switch} />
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

        <Beat data={jobs} weight="quiet">
          <Jobs head={jobs.head} groups={jobs.groups} />
          <Shot {...pic('research/jtbd-map')} wide="18 / 5" alt={jobs.mapAlt} dense />
          <p className="cs-caption">{jobs.mapCaption}</p>
        </Beat>
      </Chapter>

      <Chapter id="competitors" data={COMPETITORS}>
        <Beat data={COMPETITORS.first} weight="aside">
          <Tiers tiers={tiers} />
        </Beat>

        <Beat data={threats}>
          <ThreatMap items={threats.items} caption={threats.caption} />
        </Beat>

        <Beat data={lenses} weight="quiet">
          <ReportCard tiles={lenses.tiles} />
          <Sub heading={sheets.heading}>
            <ul className="tl-sheets">
              {sheets.items.map(s => (
                <li key={s.id}>
                  <Shot {...pic(SHEETS[s.id])} ratio="3 / 2" alt={`${s.name} sheet: ${s.text}`} dense />
                  <h4>{s.name}</h4>
                  <p className="cs-small">{s.text}</p>
                </li>
              ))}
            </ul>
          </Sub>
        </Beat>

        <Beat data={matrix}>
          <Marks
            label="What each competitor has"
            columns={tiers.map(t => ({ name: t.tier, columns: t.names }))}
            rows={matrix.rows}
            words={matrix.words}
          />
        </Beat>

        <Beat data={feelings} weight="quiet">
          <Feelings data={feelings} />
        </Beat>

        <Beat data={build} weight="lead">
          <BuildGrid axes={build.axes} cells={build.cells} />
        </Beat>
      </Chapter>

      <Chapter id="problem" data={PROBLEM}>
        <Beat data={PROBLEM.forces} weight="lead">
          <Forces data={PROBLEM.forces} />
        </Beat>

        <Beat data={audit} weight="quiet">
          <Steps items={audit.items} />
        </Beat>

        <Beat data={principles} weight="aside">
          <Points items={principles.items} />
        </Beat>

        <Beat id="decisions" data={decisions}>
          <WorkPrints items={decisions.projects} />
        </Beat>
      </Chapter>

      <Chapter id="design-studio" data={STUDIO} look="sketch" art={<SketchArt />} dark>
        <Beat data={STUDIO.research}>
          <Prompters users={STUDIO.research.users} focusLabel={STUDIO.research.focusLabel} />
          <Facts items={STUDIO.research.facts} />
        </Beat>

        <Beat data={options} weight="quiet">
          <Guess data={options.guess} />
          <OptionCounts counts={options.counts} directions={options.directions} />
          <Shot {...pic('research/papers-sheet')} wide="4 / 1" alt={options.alt} dense />
          <p className="cs-caption">{options.caption}</p>
        </Beat>

        <Beat data={STUDIO.stage} weight="lead">
          <Stage label={STUDIO.stage.name} items={STUDIO.stage.items} />
        </Beat>

        <Beat data={flow}>
          <Steps items={flow.items} skip="Questions" note={flow.skip} />
          <Sub heading={flow.example}>
            <Walkthrough shot={pic('screen-ask-first')} alt={flow.alt} pins={flow.pins} />
          </Sub>
        </Beat>

        <Beat data={STUDIO.versions}>
          <Versions items={STUDIO.versions.items} pic={pic} last={STUDIO.versions.last} {...STUDIO_VERSIONS} />
        </Beat>
      </Chapter>

      <Chapter id="christmas" data={CHRISTMAS} look="velvet" art={<ChristmasArt />} dark>
        <Beat data={CHRISTMAS.research}>
          <Facts items={CHRISTMAS.research.facts} />
        </Beat>

        <Beat data={CHRISTMAS.stage} weight="lead">
          <Stage label={CHRISTMAS.stage.name} items={CHRISTMAS.stage.items} />
        </Beat>

        <Beat data={CHRISTMAS.versions}>
          <Versions items={CHRISTMAS.versions.items} pic={pic} last={CHRISTMAS.versions.last} {...HOME} />
        </Beat>

        <Beat data={CHRISTMAS.seasons}>
          <Seasons items={CHRISTMAS.seasons.items} />
        </Beat>

        <Beat data={CHRISTMAS.tries}>
          <Tries data={CHRISTMAS.tries} />
        </Beat>
      </Chapter>

      <Chapter id="buying" data={BUYING} look="ring" art={<RingArt />}>
        <Beat data={BUYING.research}>
          <Facts items={BUYING.research.facts} />
        </Beat>

        <Beat data={shop}>
          <Split data={shop.split} />
          <Shot {...pic('shop-page-top')} wide="5 / 2" opens={pic('shop-page')} alt={shop.alt} />
        </Beat>

        <Beat id="product-page" data={BUYING.product} weight="lead">
          <Stage label={BUYING.product.name} items={BUYING.product.items} />
        </Beat>

        <Beat data={BUYING.versions}>
          <Versions items={BUYING.versions.items} pic={pic} last={BUYING.versions.last} {...PAGE} />
        </Beat>

        <Beat data={checkout} weight="lead">
          <Clicks rows={checkout.rows} />
          <Decision {...checkout.decision} />
          <Pair items={checkout.screens} note={checkout.note} />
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

        <Feature data={feed} split>
          <Checkpoint alt={feed.alt} mark={feed.mark} />
        </Feature>

        <Beat data={KIT} weight="quiet">
          <Kit kit={KIT} pic={pic} />
        </Beat>

        <Beat data={process}>
          <Process stages={process.stages} loops={process.loops} />
        </Beat>

        <Beat data={REDESIGN.build} weight="quiet">
          <Gaps data={REDESIGN.build} />
        </Beat>
      </Chapter>

      <Chapter id="outcome" data={OUTCOME}>
        <Live {...OUTCOME} />
      </Chapter>

      <Chapter id="success-metrics" data={METRICS}>
        <Watch items={METRICS.items} />
      </Chapter>

      <Chapter id="looking-back" data={LOOKING_BACK}>
        <Beat data={reflection} weight="aside">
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
