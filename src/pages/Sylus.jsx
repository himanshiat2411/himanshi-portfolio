import filmPortrait from '../assets/sylus/film/intro-portrait.mp4';
import film from '../assets/sylus/film/intro.mp4';
import FilmIntro from '../components/finworld/FilmIntro';
import Agency from '../components/sylus/tray/Agency';
import Create from '../components/sylus/tray/Create';
import Hero from '../components/sylus/tray/Hero';
import Iterations from '../components/sylus/tray/Iterations';
import Kit from '../components/sylus/tray/Kit';
import ProductMap from '../components/sylus/tray/Map';
import Metrics from '../components/sylus/tray/Metrics';
import Onboarding from '../components/sylus/tray/Onboarding';
import Outcome from '../components/sylus/tray/Outcome';
import Planner from '../components/sylus/tray/Planner';
import Problem from '../components/sylus/tray/Problem';
import Process from '../components/sylus/tray/Process';
import Research from '../components/sylus/tray/Research';
import { ART, SAYS } from '../components/sylus/tray/slides';
import TryIt from '../components/sylus/tray/TryIt';
import Tray from '../components/tray/Tray';
import { CHAPTERS, HERO } from '../content/sylus';

const Design = () => (
  <>
    <ProductMap />
    <Onboarding />
    <Create />
    <Planner />
    <Research />
    <Agency />
  </>
);

const PARTS = {
  problem: Problem,
  process: Process,
  design: Design,
  iterations: Iterations,
  'ui-kit': Kit,
  'try-it': TryIt,
  'success-metrics': Metrics,
  'looking-back': Outcome
};

// Sylus AI case study (/work/sylus-ai). The words are in src/content/sylus.js, and the figures in
// src/components/sylus/tray/, one file for each chapter or part of the design. The thin bar on top of the
// product's setup runs through the page: every chapter fills a little more of it.
const Sylus = () => (
  <Tray
    project="sylus-ai"
    folder="sylus"
    look="syl"
    title={HERO.title}
    intro={<FilmIntro film={film} portrait={filmPortrait} background="#000000" />}
    hero={<Hero />}
    chapters={CHAPTERS}
    art={ART}
    says={SAYS}
    parts={PARTS}
    rises
  />
);

export default Sylus;
