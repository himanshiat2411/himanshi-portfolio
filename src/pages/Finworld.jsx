import FilmIntro from '../components/finworld/FilmIntro';
import Dashboard from '../components/finworld/tray/Dashboard';
import Hero from '../components/finworld/tray/Hero';
import Import from '../components/finworld/tray/Import';
import Iterations from '../components/finworld/tray/Iterations';
import Kit from '../components/finworld/tray/Kit';
import LookingBack from '../components/finworld/tray/LookingBack';
import Metrics from '../components/finworld/tray/Metrics';
import Model from '../components/finworld/tray/Model';
import Nova from '../components/finworld/tray/Nova';
import Problem from '../components/finworld/tray/Problem';
import Process from '../components/finworld/tray/Process';
import { ART, SAYS } from '../components/finworld/tray/slides';
import Task from '../components/finworld/tray/Task';
import Testing from '../components/finworld/tray/Testing';
import TryIt from '../components/finworld/tray/TryIt';
import Tray from '../components/tray/Tray';
import { CHAPTERS, HERO } from '../content/finworld';

const Design = () => (
  <>
    <Import />
    <Dashboard />
    <Model />
    <Nova />
  </>
);

const PARTS = {
  problem: Problem,
  'one-task': Task,
  process: Process,
  design: Design,
  iterations: Iterations,
  'ui-kit': Kit,
  'try-it': TryIt,
  testing: Testing,
  'success-metrics': Metrics,
  'looking-back': LookingBack
};

// Finworld case study (/work/finworld). The words are in src/content/finworld.js, and the figures in
// src/components/finworld/tray/, one file for each chapter or tool. The page works like a spreadsheet: a corner
// to drag, formulas behind numbers, and arrows that trace them.
const Finworld = () => (
  <Tray
    project="finworld"
    look="fin"
    title={HERO.title}
    intro={<FilmIntro background="#ffffff" flatBands />}
    hero={<Hero />}
    chapters={CHAPTERS}
    art={ART}
    says={SAYS}
    parts={PARTS}
    rises
  />
);

export default Finworld;
