import { Asking, Process, Screens, Steps, Versions, Watch } from '../components/case/figures';
import { pictures } from '../components/case/images';
import { Beat, Button, Cards, CasePage, Chapter, Columns, Decisions, Feature, Sub } from '../components/case/parts';
import {
  BadDay,
  Facts,
  Fixes,
  Gets,
  Keys,
  Margin,
  Morning,
  People,
  Places,
  Problems,
  Rings,
  Score,
  Scores,
  Solves,
  Terms,
  Tools
} from '../components/earnings/figures';
import { CHAPTERS, DECISIONS, DESIGN, HERO, ITERATIONS, MORNING, OUTCOME, PROBLEM, PROCESS, RESEARCH, TRY } from '../content/earnings-desk';

const pic = pictures('earnings-desk');

// Every box below is a part of a picture, [x, y, width, height] in its own pixels.

// The story at the top, in the order of HERO.story.
const STORY = [
  pic('story/unchecked'),
  pic('story/tools'),
  { ...pic('numbers'), box: [1330, 736, 384, 288] },
  { ...pic('publish'), box: [400, 620, 404, 303] }
];

// The part of a screen each decision's card shows.
const CLOSE = {
  'at-the-source': { ...pic('numbers'), box: [1320, 587, 606, 505] },
  'one-owner': { ...pic('team'), box: [400, 352, 768, 480] },
  signed: { ...pic('publish'), box: [404, 396, 540, 338] }
};

// The part of the app each finding changed.
const CHANGED = {
  numbers: { ...pic('numbers'), box: [400, 296, 868, 542], mark: [1030, 508, 232, 102] },
  verified: { ...pic('verified'), box: [404, 716, 854, 534], mark: [434, 1160, 800, 42] },
  overview: { ...pic('overview'), box: [1294, 714, 685, 428], mark: [1334, 784, 576, 38] },
  views: { ...pic('views'), box: [404, 838, 566, 354], mark: [452, 1106, 382, 64] },
  source: { ...pic('numbers'), box: [1330, 736, 368, 230] }
};

// How each part shows its screens: spans and boxes by screen, and a pin for every note. See Screens in
// components/case/figures.jsx.
const LAYOUT = {
  try: {
    spans: { assign: 2, numbers: 2, views: 2 },
    boxes: { assign: [1522, 76, 468, 292], numbers: [934, 506, 334, 209], views: [398, 632, 566, 353] }
  },
  urgent: {
    spans: { board: 6 },
    pins: [
      { on: 'board', at: [1782, 219], near: [1316, 176, 644, 306] },
      { on: 'board', at: [334, 448], near: [360, 368, 642, 312] },
      { on: 'board', at: [1974, 448], near: [1440, 368, 520, 260] }
    ]
  },
  owner: {
    spans: { team: 6 },
    pins: [
      { on: 'team', at: [1182, 508], near: [1184, 372, 776, 340] },
      { on: 'team', at: [390, 566], near: [396, 372, 776, 340] },
      { on: 'team', at: [1652, 156], near: [1184, 104, 776, 230] }
    ]
  },
  cover: { boxes: { assign: [1300, 0, 700, 470], locked: [861, 428, 700, 470] } },
  draft: {
    spans: { overview: 6 },
    pins: [
      { on: 'overview', at: [390, 512], near: [396, 474, 900, 340] },
      { on: 'overview', at: [384, 717], near: [396, 570, 900, 240] },
      { on: 'overview', at: [1306, 767], near: [1310, 724, 650, 520] }
    ]
  },
  desk: { spans: { desk: 6 }, boxes: { desk: [376, 460, 1600, 684] } },
  source: {
    spans: { numbers: 6 },
    pins: [
      { on: 'numbers', at: [374, 533], near: [396, 456, 874, 266] },
      { on: 'numbers', at: [390, 875], near: [396, 736, 874, 336] },
      { on: 'numbers', at: [1586, 936], near: [1316, 676, 612, 300] },
      { on: 'numbers', at: [1314, 1216], near: [1316, 1084, 612, 166] }
    ]
  },
  pair: { boxes: { correct: [396, 728, 874, 508], verified: [396, 742, 874, 508] } },
  signed: {
    spans: { publish: 6 },
    pins: [
      { on: 'publish', at: [390, 487], near: [396, 410, 480, 230] },
      { on: 'publish', at: [914, 508], near: [928, 410, 820, 196] },
      { on: 'publish', at: [390, 727], near: [396, 642, 480, 240] },
      { on: 'publish', at: [390, 1102], near: [404, 1060, 660, 146] }
    ]
  },
  record: {
    spans: { views: 6 },
    pins: [
      { on: 'views', at: [390, 258], near: [396, 210, 640, 180] },
      { on: 'views', at: [390, 660], near: [404, 628, 500, 68] },
      { on: 'views', at: [990, 754], near: [396, 704, 600, 108] },
      { on: 'views', at: [390, 970], near: [396, 836, 720, 330] }
    ]
  },
  smaller: {
    boxes: {
      board: [1452, 868, 496, 273],
      'board-reader': [1388, 206, 590, 324],
      numbers: [404, 446, 522, 287],
      desk: [396, 480, 772, 425]
    },
    marks: { board: [1780, 878, 160, 44], 'board-reader': [1782, 216, 170, 60], numbers: [736, 562, 74, 46], desk: [1050, 504, 50, 50] }
  }
};

// The ring around what changed in each version.
const BOARD = {
  marks: {
    'iterations/board-1': [24, 81, 1072, 86],
    'iterations/board-2': [0, 55, 219, 844],
    'iterations/board-3': [230, 128, 1200, 66],
    board: [350, 412, 452, 70]
  }
};
const NUMBERS = {
  marks: {
    'version-1': [683, 222, 528, 84],
    'version-2': [902, 350, 664, 386],
    'version-3': [100, 131, 606, 48],
    numbers: [390, 504, 884, 112]
  }
};

// One part of the design: its screens, the problem it solves and the decision behind it.
const Part = ({ data, layout, band, children, after }) => (
  <Feature
    data={data}
    band={band}
    split={!!data.screens}
    solves={<Solves problem={PROBLEM.items.find(p => p.id === data.solves)} />}
    after={after}
  >
    {data.screens && <Screens items={data.screens} notes={data.notes} pic={pic} layout={layout} />}
    {children}
  </Feature>
);

// Earnings Season Desk case study (/work/earnings-season-desk).
const EarningsDesk = () => {
  const { places, numbers, stakeholders, people } = PROBLEM;
  const { tools, mistakes, findings, question } = RESEARCH;
  const { critique } = PROCESS;
  const { timeline } = MORNING;
  const { urgent, owner, draft, desk, source, shortcuts, signed, record, smaller } = DESIGN;
  const { board, numbers: check, review, states } = ITERATIONS;
  const { metrics, reflection } = OUTCOME;

  return (
    <CasePage project="earnings-desk" hero={HERO} story={STORY} chapters={CHAPTERS}>
      <Chapter id="decisions" data={DECISIONS}>
        <Decisions data={DECISIONS} close={CLOSE} />
      </Chapter>

      <Chapter id="try-it" data={TRY}>
        <Screens items={TRY.steps} pic={pic} layout={LAYOUT.try} steps />
        <div className="cs-actions">
          <Button to={TRY.link.to}>{TRY.link.label}</Button>
          <p>{TRY.hint}</p>
        </div>
      </Chapter>

      <Chapter id="problem" data={PROBLEM}>
        <Beat data={PROBLEM.first}>
          <Problems items={PROBLEM.items} />
        </Beat>

        <Beat data={places}>
          <Places items={places.items} one={places.one} />
        </Beat>

        <Beat data={numbers}>
          <Steps items={numbers.steps} />
          <Sub heading={numbers.wordsHeading}>
            <Terms items={numbers.words} />
          </Sub>
        </Beat>

        <Beat data={stakeholders}>
          <Rings rings={stakeholders.rings} />
        </Beat>

        <Beat data={people}>
          <People items={people.items} />
        </Beat>
      </Chapter>

      <Chapter id="research" data={RESEARCH}>
        <Beat data={RESEARCH.first}>
          <Tools data={tools} />
        </Beat>

        <Beat data={mistakes}>
          <Scores label={mistakes.chartLabel} scores={mistakes.scores} note={mistakes.note} />
        </Beat>

        <Beat data={findings}>
          <Cards items={findings.items} close={CHANGED} />
        </Beat>

        <Beat data={question}>
          <Asking no={question.no} yes={question.yes} />
        </Beat>
      </Chapter>

      <Chapter id="process" data={PROCESS}>
        <Beat data={PROCESS.first}>
          <Process stages={PROCESS.stages} loops={PROCESS.loops} />
        </Beat>

        <Beat data={critique}>
          <Columns items={critique.columns} />
        </Beat>
      </Chapter>

      <Chapter id="one-morning" data={MORNING}>
        <Beat data={MORNING.first}>
          <Facts items={MORNING.facts} />
        </Beat>

        <Beat data={timeline}>
          <Morning clock={timeline.clock} legs={timeline.legs} />
        </Beat>
      </Chapter>

      <Chapter id="design" data={DESIGN}>
        <Part data={urgent} layout={LAYOUT.urgent} after={<Score data={urgent.score} />} />
        <Part data={owner} layout={LAYOUT.owner}>
          <Screens items={owner.pair} pic={pic} layout={LAYOUT.cover} />
        </Part>

        <Beat data={draft}>
          <Screens items={draft.screens} notes={draft.notes} pic={pic} layout={LAYOUT.draft} beside="2fr 1fr" />
        </Beat>

        <Beat data={desk}>
          <Screens items={desk.screens} pic={pic} layout={LAYOUT.desk} />
        </Beat>

        <Part data={source} layout={LAYOUT.source} band>
          <Margin data={source.margin} />
          <Screens items={source.pair} pic={pic} layout={LAYOUT.pair} />
        </Part>

        <Part data={shortcuts}>
          <Keys items={shortcuts.keys} missing={shortcuts.missing} />
        </Part>

        <Part data={signed} layout={LAYOUT.signed} />
        <Part data={record} layout={LAYOUT.record} />

        <Beat data={smaller}>
          <Screens items={smaller.screens} pic={pic} layout={LAYOUT.smaller} />
        </Beat>
      </Chapter>

      <Chapter id="iterations" data={ITERATIONS}>
        <Beat data={board}>
          <Versions items={board.items} pic={pic} last={board.last} {...BOARD} />
          <p className="cs-caption">{board.note}</p>
        </Beat>

        <Beat data={check}>
          <Versions items={check.items} pic={pic} last={check.last} {...NUMBERS} />
        </Beat>

        <Beat data={review}>
          <Fixes items={review.items} />
        </Beat>

        <Beat data={states}>
          <BadDay items={states.items} />
        </Beat>
      </Chapter>

      <Chapter id="outcome" data={OUTCOME}>
        <Beat data={OUTCOME.first}>
          <Gets needs={OUTCOME.needs} gets={OUTCOME.gets} items={OUTCOME.people} />
        </Beat>

        <Beat data={metrics}>
          <Watch items={metrics.items} />
        </Beat>

        <Beat data={reflection}>
          <Columns items={reflection.columns} />
        </Beat>
      </Chapter>
    </CasePage>
  );
};

export default EarningsDesk;
