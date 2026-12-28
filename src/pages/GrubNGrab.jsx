import introFilm from '../assets/grub-n-grab/videos/1.mp4';
import VideoIntro from '../components/VideoIntro';
import Errors from '../components/grub/tray/Errors';
import Hero from '../components/grub/tray/Hero';
import Item from '../components/grub/tray/Item';
import Iterations from '../components/grub/tray/Iterations';
import Kit from '../components/grub/tray/Kit';
import Metrics from '../components/grub/tray/Metrics';
import Offer from '../components/grub/tray/Offer';
import Outcome from '../components/grub/tray/Outcome';
import Problem from '../components/grub/tray/Problem';
import Process from '../components/grub/tray/Process';
import Research from '../components/grub/tray/Research';
import Sell from '../components/grub/tray/Sell';
import { ART, SAYS } from '../components/grub/tray/slides';
import Testing from '../components/grub/tray/Testing';
import TryIt from '../components/grub/tray/TryIt';
import Verify from '../components/grub/tray/Verify';
import Tray from '../components/tray/Tray';
import { CHAPTERS, HERO } from '../content/grubngrab';

const Design = () => (
  <>
    <Verify />
    <Item />
    <Sell />
    <Offer />
    <Errors />
  </>
);

const PARTS = {
  problem: Problem,
  research: Research,
  process: Process,
  design: Design,
  iterations: Iterations,
  'ui-kit': Kit,
  'try-it': TryIt,
  testing: Testing,
  'success-metrics': Metrics,
  'looking-back': Outcome
};

// Grub'n Grab case study (/work/grub-n-grab). The words are in src/content/grubngrab.js, and the figures in
// src/components/grub/tray/, one file for each chapter or part of the design. The paper tag from the logo runs
// through the page. A filled one says what something costs or what its owner wants, and a blank one says that
// nobody knows yet.
const GrubNGrab = () => (
  <Tray
    project="grub-n-grab"
    look="grub"
    title={HERO.title}
    intro={<VideoIntro src={introFilm} background="#000000" label="Grub’n Grab intro animation" />}
    hero={<Hero />}
    chapters={CHAPTERS}
    art={ART}
    says={SAYS}
    parts={PARTS}
    rises
  />
);

export default GrubNGrab;
