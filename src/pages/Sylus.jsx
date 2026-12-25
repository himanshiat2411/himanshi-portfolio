import portrait from '../assets/sylus/film/intro-portrait.mp4';
import film from '../assets/sylus/film/intro.mp4';
import { Kit, Points, Screens, Versions, Watch } from '../components/case/figures';
import { pictures } from '../components/case/images';
import { Beat, CasePage, Chapter, Columns, Decisions, Feature } from '../components/case/parts';
import { Process } from '../components/case/Process';
import { Clip } from '../components/case/video';
import FilmIntro from '../components/finworld/FilmIntro';
import Prototype from '../components/prototype/Prototype';
import { ProductMap } from '../components/sylus/figures';
import { SYLUS } from '../content/prototypes';
import { CHAPTERS, DECISIONS, DESIGN, HERO, ITERATIONS, KIT, MEASURE, PROCESS, REFLECTION, TRY } from '../content/sylus';

const pic = pictures('sylus');
const clips = import.meta.glob('../assets/sylus/video/*.mp4', { eager: true, import: 'default' });

// Every box below is a part of a picture, [x, y, width, height] in its own pixels.

// How each part shows its screens: spans and boxes by screen, and a pin for every note. See Screens in
// components/case/figures.jsx.
const LAYOUT = {
  onboarding: {
    pairs: 'thirds',
    across: 5,
    spans: { workspace: 2, 'brand-upload': 2, 'brand-vibe': 2, 'connect-accounts': 2 },
    boxes: {
      'login-final': [53, 0, 1257, 838],
      workspace: [53, 0, 1257, 838],
      'brand-upload': [282, 210, 800, 533],
      'brand-vibe': [205, 268, 950, 633],
      'connect-accounts': [280, 214, 804, 536]
    },
    pins: [
      { on: 'login-final', at: [612, 300], near: [100, 130, 420, 340] },
      { on: 'workspace', at: [682, 440], near: [300, 220, 770, 450] },
      { on: 'brand-vibe', at: [1130, 306], near: [432, 270, 400, 300] }
    ]
  },
  create: {
    pairs: 'all',
    across: 4,
    boxes: {
      'post-brief': [425, 262, 840, 560],
      'post-caption': [270, 252, 1160, 773],
      'post-media': [270, 252, 1160, 773],
      'post-preview': [262, 240, 830, 553]
    },
    pins: [
      { on: 'post-caption', at: [880, 301], near: [290, 270, 460, 300] },
      { on: 'post-caption', at: [690, 993], near: [600, 945, 380, 80] },
      { on: 'post-preview', at: [1062, 420], near: [584, 256, 480, 480] }
    ]
  },
  planner: {
    boxes: { planner: [420, 258, 900, 600], 'planner-mix': [420, 290, 900, 600] },
    pins: [{ on: 'planner-mix', at: [1230, 540], near: [520, 380, 660, 320] }]
  },
  research: {
    boxes: { trends: [280, 336, 842, 561], competitors: [270, 90, 842, 561] },
    marks: { trends: [482, 590, 76, 40] },
    pins: [{ on: 'competitors', at: [1004, 262], near: [280, 236, 700, 240] }]
  },
  agency: {
    pairs: 'thirds',
    across: 4,
    spans: { calendar: 2, brands: 2, 'team-roles': 2, 'team-chat': 2, library: 2, reports: 2 },
    boxes: {
      'agency-overview': [190, 88, 1136, 757],
      'agency-tasks': [180, 160, 900, 600],
      calendar: [150, 240, 860, 573],
      brands: [180, 190, 780, 520],
      'team-roles': [200, 216, 740, 493],
      'team-chat': [392, 180, 708, 472],
      library: [370, 250, 960, 640],
      reports: [278, 180, 700, 467]
    },
    pins: [{ on: 'agency-tasks', at: [406, 200], near: [180, 176, 440, 228] }]
  }
};

// The part of each version to show, and the ring around what changed in it.
const VERSIONS = {
  home: {
    boxes: { 'iterations/home-2': [0, 0, 1440, 1024], 'agency-overview': [0, 0, 1440, 1024] },
    marks: {
      'iterations/home-1': [280, 264, 220, 160],
      'iterations/home-2': [246, 180, 1166, 190],
      'agency-overview': [1166, 104, 152, 54]
    }
  },
  planner: {
    boxes: {
      'iterations/planner-1': [391, 214, 900, 480],
      'iterations/planner-2': [395, 262, 900, 480],
      planner: [395, 250, 900, 480]
    },
    marks: {
      'iterations/planner-1': [472, 320, 740, 228],
      'iterations/planner-2': [636, 286, 420, 62],
      planner: [482, 410, 726, 96]
    }
  },
  space: {
    boxes: { 'iterations/space-2': [0, 0, 1280, 832], workspace: [37, 0, 1288, 837] },
    marks: {
      'iterations/space-1': [296, 262, 336, 358],
      'iterations/space-2': [326, 134, 624, 68],
      workspace: [376, 162, 614, 54]
    }
  },
  brand: {
    boxes: { 'brand-upload': [37, 0, 1288, 837] },
    marks: { 'iterations/brand-1': [412, 432, 480, 168], 'brand-upload': [322, 546, 720, 82] }
  }
};

// One part of the design: a recording, the decision behind it, and its screens.
const Part = ({ data, band }) => (
  <Feature
    data={data}
    band={band}
    split
    after={
      <Screens
        items={data.screens}
        notes={data.notes}
        pic={pic}
        layout={LAYOUT[data.id]}
        beside={data.screens.length < 3 && '2fr 1fr'}
      />
    }
  >
    <Clip src={clips[`../assets/sylus/video/${data.id}.mp4`]} width={1600} height={1000} label={data.clip} />
  </Feature>
);

// Sylus AI case study (/work/sylus-ai).
const Sylus = () => {
  const { first, method } = PROCESS;
  const rounds = ['home', 'planner', 'space', 'brand'].map(id => ({ id, data: ITERATIONS[id] }));

  return (
    <CasePage
      project="sylus-ai"
      hero={HERO}
      chapters={CHAPTERS}
      intro={<FilmIntro film={film} portrait={portrait} background="#000000" />}
    >
      <Chapter id="decisions" data={DECISIONS}>
        <Decisions data={DECISIONS} />
      </Chapter>

      <Chapter id="try-it" data={TRY}>
        <Prototype {...SYLUS} device="laptop" title={TRY.title} />
      </Chapter>

      <Chapter id="process" data={PROCESS}>
        <Beat data={first}>
          <Process stages={PROCESS.stages} loops={PROCESS.loops} />
        </Beat>

        <Beat data={method}>
          <Points items={method.items} to={method.to} />
        </Beat>
      </Chapter>

      <Chapter id="design" data={DESIGN}>
        <Beat data={DESIGN.first}>
          <ProductMap {...DESIGN.map} />
        </Beat>
        <Part data={DESIGN.onboarding} band />
        <Part data={DESIGN.create} />
        <Part data={DESIGN.planner} />
        <Part data={DESIGN.research} />
        <Part data={DESIGN.agency} />
      </Chapter>

      <Chapter id="iterations" data={ITERATIONS}>
        {rounds.map(({ id, data }) => (
          <Beat key={id} data={data}>
            <Versions items={data.items} pic={pic} last={data.last} {...VERSIONS[id]} />
          </Beat>
        ))}
      </Chapter>

      <Chapter id="ui-kit" data={KIT}>
        <Kit kit={KIT} pic={pic} />
      </Chapter>

      <Chapter id="success-metrics" data={MEASURE}>
        <Watch items={MEASURE.items} />
      </Chapter>

      <Chapter id="looking-back" data={REFLECTION}>
        <Columns items={REFLECTION.columns} />
      </Chapter>
    </CasePage>
  );
};

export default Sylus;
