import Board from '../components/earnings/tray/Board';
import Check from '../components/earnings/tray/Check';
import Draft from '../components/earnings/tray/Draft';
import Hero from '../components/earnings/tray/Hero';
import Iterations from '../components/earnings/tray/Iterations';
import Metrics from '../components/earnings/tray/Metrics';
import Morning from '../components/earnings/tray/Morning';
import Outcome from '../components/earnings/tray/Outcome';
import Problem from '../components/earnings/tray/Problem';
import Process from '../components/earnings/tray/Process';
import Research from '../components/earnings/tray/Research';
import Sign, { Details } from '../components/earnings/tray/Sign';
import { ART, SAYS } from '../components/earnings/tray/slides';
import Team from '../components/earnings/tray/Team';
import TryIt from '../components/earnings/tray/TryIt';
import Tray from '../components/tray/Tray';
import { CHAPTERS, HERO } from '../content/earnings-desk';

const Design = () => (
  <>
    <Board />
    <Team />
    <Draft />
    <Check />
    <Sign />
    <Details />
  </>
);

const PARTS = {
  problem: Problem,
  research: Research,
  process: Process,
  'one-morning': Morning,
  design: Design,
  iterations: Iterations,
  'try-it': TryIt,
  'success-metrics': Metrics,
  outcome: Outcome
};

// Earnings Season Desk case study (/work/earnings-season-desk). The words are in src/content/earnings-desk.js,
// and the figures in src/components/earnings/tray/, one file for each chapter or part of the design. The page is
// black ink on white paper, like the app. Its one colour is a yellow highlighter, and it always means the same
// thing: a person has checked this.
const EarningsDesk = () => (
  <Tray
    project="earnings-desk"
    look="desk"
    title={HERO.title}
    hero={<Hero />}
    chapters={CHAPTERS}
    art={ART}
    says={SAYS}
    parts={PARTS}
    rises
  />
);

export default EarningsDesk;
