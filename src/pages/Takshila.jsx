import filmPortrait from '../assets/takshila/film/intro-portrait.mp4';
import film from '../assets/takshila/film/intro.mp4';
import mark from '../assets/takshila/wordmark.svg';
import FilmIntro from '../components/finworld/FilmIntro';
import About from '../components/takshila/tray/About';
import Buying from '../components/takshila/tray/Buying';
import Christmas from '../components/takshila/tray/Christmas';
import Competitors from '../components/takshila/tray/Competitors';
import Hero from '../components/takshila/tray/Hero';
import LookingBack from '../components/takshila/tray/LookingBack';
import Metrics from '../components/takshila/tray/Metrics';
import Outcome from '../components/takshila/tray/Outcome';
import Phones from '../components/takshila/tray/Phones';
import Problem from '../components/takshila/tray/Problem';
import Redesign from '../components/takshila/tray/Redesign';
import Research from '../components/takshila/tray/Research';
import { ART, SAYS } from '../components/takshila/tray/slides';
import Studio from '../components/takshila/tray/Studio';
import Tray from '../components/tray/Tray';
import { CHAPTERS, HERO } from '../content/takshila';
import { PHONES } from '../content/takshilaPhones';

// The phone screens come after the redesign.
const STORY = CHAPTERS.flatMap(c => (c.id === 'redesign' ? [c, { id: PHONES.id, label: PHONES.label }] : [c]));

const PARTS = {
  product: About,
  research: Research,
  competitors: Competitors,
  problem: Problem,
  'design-studio': Studio,
  christmas: Christmas,
  buying: Buying,
  redesign: Redesign,
  [PHONES.id]: Phones,
  outcome: Outcome,
  'success-metrics': Metrics,
  'looking-back': LookingBack
};

// Takshila case study (/work/takshila). The words are in src/content/takshila.js and takshilaPhones.js, and
// the figures in src/components/takshila/tray/, one file for each chapter.
const Takshila = () => (
  <Tray
    project="takshila"
    look="tak"
    title={HERO.title}
    intro={<FilmIntro film={film} portrait={filmPortrait} background="#1a0b0e" coverUntil={6.3} />}
    style={{ '--mark': `url(${mark})` }}
    hero={<Hero />}
    chapters={STORY}
    art={ART}
    says={SAYS}
    parts={PARTS}
  />
);

export default Takshila;
