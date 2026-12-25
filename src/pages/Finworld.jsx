import poster from '../assets/finworld/walkthrough-poster.webp';
import walkthrough from '../assets/finworld/walkthrough.mp4';
import { Ends, Kit, Points, Quotes, Screens, Steps, Trial, Versions, Watch } from '../components/case/figures';
import { pictures } from '../components/case/images';
import { Beat, Button, CasePage, Chapter, Columns, Decisions, Feature, Sub } from '../components/case/parts';
import { Process } from '../components/case/Process';
import { Shot } from '../components/case/Shot';
import { Film } from '../components/case/video';
import { Solves } from '../components/finworld/figures';
import FilmIntro from '../components/finworld/FilmIntro';
import Prototype from '../components/prototype/Prototype';
import { CHAPTERS, DECISIONS, DESIGN, HERO, ITERATIONS, KIT, PROBLEM, PROCESS, REFLECTION, TASK, TESTING, TRY } from '../content/finworld';
import { FINWORLD } from '../content/prototypes';

const pic = pictures('finworld');
const screen = id => pic(`screens/${id}`);

// Every box below is a part of a picture, [x, y, width, height] in its own pixels.

// How each part shows its screens: spans and boxes by screen, and a pin for every note. See Screens in
// components/case/figures.jsx.
const LAYOUT = {
  task: {
    boxes: {
      upload: [371, 218, 900, 500],
      preview: [412, 868, 560, 311],
      map: [385, 400, 840, 467],
      dashboard: [1284, 496, 520, 289]
    },
    marks: { dashboard: [1384, 668, 332, 62] }
  },
  importing: { spans: { map: 6 } },
  first: {
    pairs: 'all',
    pins: [
      { on: 'upload', at: [1655, 548], near: [1300, 530, 400, 290] },
      { on: 'upload', at: [1130, 1225], near: [1100, 1090, 620, 180] },
      { on: 'preview', at: [372, 1070], near: [412, 972, 560, 218] }
    ]
  },
  dashboard: {
    spans: { dashboard: 6 },
    pins: [
      { on: 'dashboard', at: [845, 205], near: [440, 160, 620, 340] },
      { on: 'dashboard', at: [400, 360], near: [80, 180, 340, 340] }
    ]
  },
  model: {
    spans: { model: 6 },
    pins: [
      { on: 'model', at: [386, 215], near: [92, 110, 300, 300] },
      { on: 'model', at: [836, 776], near: [420, 740, 480, 220] }
    ]
  },
  nova: {
    spans: { upload: 2, model: 2, dashboard: 2 },
    boxes: { upload: [1285, 285, 400, 400], model: [1398, 866, 386, 386], dashboard: [1352, 508, 408, 408] }
  }
};

// The ring around what changed in each version.
const DASHBOARD = {
  marks: {
    'iterations/dashboard-1': [309, 402, 392, 355],
    'iterations/dashboard-2': [304, 139, 1062, 283],
    'iterations/dashboard-3': [83, 85, 229, 901],
    'screens/dashboard': [10, 96, 60, 760]
  }
};
const HOME = {
  marks: {
    'iterations/home-1': [30, 104, 230, 284],
    'iterations/home-2': [318, 170, 1074, 96],
    'screens/home': [22, 214, 286, 880]
  }
};

// One part of the design: its screens, the problem it solves and the decision behind it. See Feature.
const Part = ({ data, layout, split, after }) => (
  <Feature data={data} solves={<Solves problem={PROBLEM.items.find(p => p.id === data.solves)} />} split={split} after={after}>
    <Screens items={data.screens} notes={data.notes} pic={screen} layout={layout} />
  </Feature>
);

// Finworld case study (/work/finworld).
const Finworld = () => {
  const { live, film } = TRY;
  const { users } = PROBLEM;
  const { dashboard, home } = ITERATIONS;
  const { importing } = DESIGN;
  const { metrics } = TESTING;

  return (
    <CasePage
      project="finworld"
      hero={HERO}
      chapters={CHAPTERS}
      intro={<FilmIntro background="#ffffff" flatBands />}
    >
      <Chapter id="decisions" data={DECISIONS}>
        <Decisions data={DECISIONS} />
      </Chapter>

      <Chapter id="try-it" data={TRY}>
        <Beat data={TRY.first}>
          <Prototype {...FINWORLD} device="laptop" title={TRY.title} />
        </Beat>

        <Beat data={live}>
          <Shot {...pic('live')} alt={live.alt} />
          <Steps items={live.steps} />
          <Button to={live.link.to}>{live.link.label}</Button>
        </Beat>

        <Beat data={film}>
          <Film src={walkthrough} poster={poster} width={1440} height={1024} label={film.label} />
        </Beat>
      </Chapter>

      <Chapter id="problem" data={PROBLEM}>
        <Beat data={PROBLEM.first}>
          <Points items={PROBLEM.items} />
        </Beat>

        <Beat data={users}>
          <Ends ends={users.ends} middle={users.middle} pairs={users.pairs} />
        </Beat>
      </Chapter>

      <Chapter id="one-task" data={TASK}>
        <Quotes items={[TASK.question]} />
        <Screens items={TASK.steps} pic={screen} layout={LAYOUT.task} steps />
      </Chapter>

      <Chapter id="process" data={PROCESS}>
        <Process stages={PROCESS.stages} loops={PROCESS.loops} />
      </Chapter>

      <Chapter id="design" data={DESIGN}>
        <Part
          data={importing}
          layout={LAYOUT.importing}
          split
          after={
            <Sub heading={importing.first.heading}>
              <Screens
                items={importing.first.screens}
                notes={importing.first.notes}
                pic={screen}
                layout={LAYOUT.first}
                beside="2fr 1fr"
              />
            </Sub>
          }
        />
        <Part data={DESIGN.dashboard} layout={LAYOUT.dashboard} split />
        <Part data={DESIGN.model} layout={LAYOUT.model} split />
        <Part data={DESIGN.nova} layout={LAYOUT.nova} />
      </Chapter>

      <Chapter id="iterations" data={ITERATIONS}>
        <Beat data={dashboard}>
          <Versions items={dashboard.items} pic={pic} last={dashboard.last} {...DASHBOARD} />
        </Beat>

        <Beat data={home}>
          <Versions items={home.items} pic={pic} last={home.last} {...HOME} />
        </Beat>
      </Chapter>

      <Chapter id="ui-kit" data={KIT}>
        <Kit kit={KIT} pic={pic} density={1.25} />
      </Chapter>

      <Chapter id="testing" data={TESTING}>
        <Beat data={TESTING.first}>
          <Trial who={TESTING.who} goals={TESTING.goals} />
        </Beat>
      </Chapter>

      <Chapter id="success-metrics" data={metrics}>
        <Watch items={metrics.items} />
      </Chapter>

      <Chapter id="looking-back" data={REFLECTION}>
        <Columns items={REFLECTION.columns} />
      </Chapter>
    </CasePage>
  );
};

export default Finworld;
