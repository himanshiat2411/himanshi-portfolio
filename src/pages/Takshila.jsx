import { useEffect } from 'react';

import filmPortrait from '../assets/takshila/film/explainer-portrait.mp4';
import film from '../assets/takshila/film/explainer.mp4';
import mark from '../assets/takshila/wordmark.svg';
import BackToTop from '../components/BackToTop';
import { ChapterBar, MoreProjects } from '../components/case/parts';
import { ViewerProvider } from '../components/case/Shot';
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
import Studio from '../components/takshila/tray/Studio';
import { Chapter } from '../components/takshila/tray/slides';
import Wheel from '../components/takshila/tray/Wheel';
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

// The part of the wide opening film that every window shows. The film goes on a little on all sides.
const SAFE = [1280 / 1520, 720 / 800];

// Takshila case study (/work/takshila). The words are in src/content/takshila.js and takshilaPhones.js, and
// the figures in src/components/takshila/tray/, one file for each chapter.
const Takshila = () => {
  useEffect(() => {
    const previous = document.title;
    document.title = `${HERO.title} | Himanshi`;
    return () => {
      document.title = previous;
    };
  }, []);

  return (
    <ViewerProvider>
      <FilmIntro film={film} portrait={filmPortrait} background="#260a11" fades safe={SAFE} />
      <article className="cs-page tak" data-project="takshila" style={{ '--mark': `url(${mark})` }}>
        <Hero />
        <ChapterBar chapters={STORY} wheel={Wheel} />
        {STORY.map(c => {
          const Parts = PARTS[c.id];
          return (
            <Chapter key={c.id} chapter={c}>
              <Parts />
            </Chapter>
          );
        })}
        <MoreProjects project="takshila" />
        <BackToTop />
      </article>
    </ViewerProvider>
  );
};

export default Takshila;
