import dutientMark from '../assets/companies/dutient.webp';
import sylusMark from '../assets/companies/sylus-ai.webp';
import takshilaMark from '../assets/companies/takshila.webp';

// Where I've worked, newest first. The home page shows the short version, the About page the full one.
//   to: links the name to its case study. area: what I worked on, in a few words, and text: in one
//   sentence. now: I work there today.
export const EXPERIENCE = [
  {
    name: 'Dutient',
    mark: dutientMark,
    role: 'UX/UI and Front-End Designer Intern',
    area: 'Core features and design system',
    text: 'Designed core features from the first problem to developer handoff, and built the shared parts of the design system.',
    dates: 'Nov 2026 – Present',
    now: true
  },
  {
    name: 'Takshila',
    to: '/work/takshila',
    mark: takshilaMark,
    role: 'Product Design Intern',
    area: 'Store, checkout and AI design tool',
    text: 'Led customer interviews, audited the store from home to checkout, and designed an AI that asks before it creates.',
    dates: 'May 2026 – Dec 2026'
  },
  {
    name: 'Sylus AI',
    to: '/work/sylus-ai',
    mark: sylusMark,
    role: 'UI/UX Design Intern',
    area: 'The whole product, 30+ screens',
    text: 'The only designer on an AI marketing tool, from first idea to a clickable prototype of 30+ screens.',
    dates: 'Mar 2026 – Apr 2026'
  }
];
