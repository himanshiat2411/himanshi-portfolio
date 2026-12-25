import introFilm from '../assets/grub-n-grab/videos/1.mp4';
import preview from '../assets/grub-n-grab/videos/2.mp4';
import { Ends, Flows, Headcount, Kit, Marks, Quotes, Screens, Trial, Versions, Watch } from '../components/case/figures';
import { pictures } from '../components/case/images';
import { Beat, CasePage, Chapter, Columns, Decisions, Feature } from '../components/case/parts';
import { Process } from '../components/case/Process';
import { Shot } from '../components/case/Shot';
import { Clip } from '../components/case/video';
import Rich from '../components/Rich';
import Prototype from '../components/prototype/Prototype';
import VideoIntro from '../components/VideoIntro';
import { CHAPTERS, DECISIONS, DESIGN, HERO, ITERATIONS, KIT, LEARNED, RESEARCH, TESTING, TRY } from '../content/grubngrab';
import { GRUB } from '../content/prototypes';

const pic = pictures('grub-n-grab');
const screen = id => pic(`screens/${id}`);

// Every box below is a part of a picture, [x, y, width, height] in its own pixels.

// How each part shows its screens: spans and boxes by screen, and a pin for every note. See Screens in
// components/case/figures.jsx.
const LAYOUT = {
  verify: {
    pins: [
      { on: 'signup', at: [813, 308], near: [60, 270, 693, 260] },
      { on: 'submit', at: [813, 760], near: [70, 520, 673, 420] },
      { on: 'submitted', at: [813, 1000], near: [80, 650, 650, 460] }
    ]
  },
  browse: {
    boxes: { product: [0, 0, 1000, 2164] },
    pins: [
      { on: 'home', at: [1000, 446], near: [0, 340, 1000, 260] },
      { on: 'product', at: [1000, 800], near: [0, 700, 1000, 460] }
    ]
  },
  list: {
    pins: [
      { on: 'sell', at: [975, 318], near: [40, 230, 900, 560] },
      { on: 'sell', at: [975, 1712], near: [40, 1590, 900, 200] },
      { on: 'swaps', at: [975, 942], near: [40, 480, 900, 800] }
    ]
  },
  offer: { pins: [{ on: 'proposal', at: [590, 340], near: [60, 270, 880, 220] }] },
  errors: {
    spans: { 'err-roll': 2, 'err-college': 2, 'err-3': 2, 'err-size': 2, 'err-failed': 2, 'err-rejected': 2 },
    boxes: {
      'err-roll': [60, 640, 880, 560],
      'err-college': [60, 640, 880, 560],
      'err-3': [60, 630, 880, 560],
      'err-size': [60, 1178, 880, 560],
      'err-failed': [60, 960, 880, 560],
      'err-rejected': [60, 930, 880, 560]
    },
    pins: [
      { on: 'err-roll', at: [940, 888] },
      { on: 'err-rejected', at: [940, 1048] }
    ]
  },
  added: {
    pins: [
      { on: 'iterations/empty', at: [700, 960], near: [40, 640, 700, 440] },
      { on: 'iterations/offer', at: [739, 745], near: [20, 730, 740, 280] },
      { on: 'iterations/offer', at: [700, 1058], near: [20, 990, 740, 280] }
    ]
  }
};

// The part of each version to show, and the ring around what changed in it.
const VERSIONS = {
  home: {
    boxes: {
      'iterations/home-0': [0, 70, 742, 1427],
      'iterations/home-1': [0, 0, 780, 1500],
      'iterations/home-2': [0, 0, 780, 1500],
      'iterations/home-3': [0, 0, 786, 1511]
    },
    marks: {
      'iterations/home-0': [46, 1244, 296, 190],
      'iterations/home-1': [36, 990, 342, 192],
      'iterations/home-2': [30, 538, 356, 494],
      'iterations/home-3': [28, 446, 730, 182]
    }
  },
  item: {
    boxes: {
      'iterations/item-1': [0, 0, 780, 1688],
      'iterations/item-2': [0, 0, 780, 1688],
      'iterations/item-3': [0, 0, 786, 1701]
    },
    marks: {
      'iterations/item-1': [36, 1540, 666, 136],
      'iterations/item-2': [28, 936, 722, 394],
      'iterations/item-3': [28, 1494, 730, 176]
    }
  }
};

// phones: whole phone screens in one row. beside: their notes go next to them. split, under: see Feature.
const Part = ({ data, band, phones, beside, split, under }) => (
  <Feature data={data} band={band} split={split} under={under} solves={<Rich text={data.answers.text} />}>
    <Screens items={data.screens} notes={data.notes} pic={screen} layout={LAYOUT[data.id]} phones={phones} beside={beside} />
  </Feature>
);

// Grub'n Grab case study (/work/grub-n-grab).
const GrubNGrab = () => {
  const { clip } = TRY;
  const { interviews, people, others } = RESEARCH;
  const { home, item, added } = ITERATIONS;
  const { metrics } = TESTING;

  return (
    <CasePage
      project="grub-n-grab"
      hero={HERO}
      chapters={CHAPTERS}
      intro={<VideoIntro src={introFilm} background="#000000" label="Grub’n Grab intro animation" />}
    >
      <Chapter id="decisions" data={DECISIONS}>
        <Decisions data={DECISIONS} />
      </Chapter>

      <Chapter id="try-it" data={TRY}>
        <Beat data={TRY.first}>
          <Prototype {...GRUB} device="phone" title={TRY.title} />
        </Beat>

        <Beat data={clip}>
          <Clip src={preview} width={1921} height={1048} label={clip.label} />
        </Beat>
      </Chapter>

      <Chapter id="research" data={RESEARCH}>
        <Beat data={RESEARCH.steps}>
          <Process stages={RESEARCH.stages} loops={RESEARCH.loops} />
        </Beat>

        <Beat data={interviews}>
          <Headcount groups={interviews.who} />
          <Quotes items={interviews.quotes} />
          <Shot {...pic('research/affinity')} wide="8 / 3" alt={interviews.board.alt} dense />
          <p className="cs-caption">{interviews.board.caption}</p>
        </Beat>

        <Beat data={people}>
          <Ends ends={people.ends} middle={people.middle} pairs={people.pairs} />
        </Beat>

        <Beat data={others}>
          <Marks label={others.label} columns={others.columns} ours={others.ours} rows={others.rows} words={others.words} />
        </Beat>
      </Chapter>

      <Chapter id="design" data={DESIGN}>
        <Beat data={DESIGN.flows}>
          <Flows lines={DESIGN.flows.lines} />
        </Beat>

        <Part data={DESIGN.verify} band phones under />
        <Part data={DESIGN.browse} phones beside="2fr 1fr" split />
        <Part data={DESIGN.list} phones split />
        <Part data={DESIGN.offer} phones beside="1fr 1fr" split="1fr 1fr" />
        <Part data={DESIGN.errors} under />
      </Chapter>

      <Chapter id="iterations" data={ITERATIONS}>
        <Beat data={home}>
          <Versions items={home.items} pic={pic} last={home.last} {...VERSIONS.home} phones />
        </Beat>

        <Beat data={item}>
          <Versions items={item.items} pic={pic} last={item.last} {...VERSIONS.item} phones />
        </Beat>

        <Beat data={added}>
          <Screens items={added.screens} notes={added.notes} pic={pic} layout={LAYOUT.added} phones beside="2fr 1fr" />
        </Beat>
      </Chapter>

      <Chapter id="ui-kit" data={KIT}>
        <Kit kit={KIT} pic={pic} density={2.5} />
      </Chapter>

      <Chapter id="testing" data={TESTING}>
        <Beat data={TESTING.first}>
          <Trial who={TESTING.who} goals={TESTING.goals} />
        </Beat>
      </Chapter>

      <Chapter id="success-metrics" data={metrics}>
        <Watch items={metrics.items} />
      </Chapter>

      <Chapter id="learned" data={LEARNED}>
        <Columns items={LEARNED.columns} />
      </Chapter>
    </CasePage>
  );
};

export default GrubNGrab;
