// The opening of each case study, by project id. **Double stars** mark the words a skimming reader should
// catch. A button's `to` is a part of the same page (#id) or another site.
export const OPENINGS = {
  'takshila': {
    title: 'Takshila',
    headline: 'Cut checkout from 10–\u206012 clicks to 5–\u20606, and designed an AI that asks before it creates',
    summary: [
      'Takshila is a marketplace where you **design your own jewelry with AI**, and a skilled artisan makes it by hand.',
      'I **led the user research**, redesigned the core screens and wrote the plans (PRDs) for its next version.'
    ],
    meta: [
      { label: 'My role', value: 'Product Design Intern' },
      { label: 'Timeline', value: 'May 2026 – Dec 2026' },
      { label: 'Type', value: 'Jewelry marketplace, website' },
      { label: 'I made', value: 'Interviews, PRDs, user flows, information architecture, screens' }
    ],
    actions: [{ label: 'See the before and after', to: '#phase-1' }],
    alt: 'The new Takshila product page for a ring, with the Design Studio in front of it asking what the piece is marking'
  },
  'sylus-ai': {
    title: 'Sylus AI',
    headline: 'A marketing CRM that learns your brand, then writes and plans your posts',
    summary: [
      'Sylus AI is one place to run a brand’s marketing, for brands and agencies. Its AI **writes and plans social posts in each brand’s voice**.',
      'I designed all of it in 1.5 months: the setup, the Individual workspace and the Agency workspace.'
    ],
    meta: [
      { label: 'My role', value: 'UI/UX Design Intern, the only designer' },
      { label: 'Timeline', value: 'Mar 2026 – Apr 2026' },
      { label: 'Team', value: 'Founder and developers' },
      { label: 'Type', value: 'Web app for businesses' }
    ],
    actions: [{ label: 'Try the prototype', to: '#sy-prototype' }],
    alt: 'The Sylus AI dashboard, with a brand’s logo, colours and fonts on one side and a finished post on the other'
  },
  'finworld': {
    title: 'Finworld',
    headline: 'Turn a spreadsheet into answers, without writing a formula',
    summary: [
      'Finworld is a financial modeling tool for beginners and experts. It turns a spreadsheet into clear charts, **without getting lost in formulas**.',
      'I designed it alone in a **55-hour design assignment** for a financial platform.'
    ],
    meta: [
      { label: 'My role', value: 'Solo product designer' },
      { label: 'Timeline', value: '55 hours' },
      { label: 'Type', value: 'Design assignment, FinTech web app' }
    ],
    actions: [
      { label: 'Try the prototype', to: '#fi-prototype' },
      { label: 'Open the live app', to: 'https://finworld-phi.vercel.app' }
    ],
    alt: 'An imported spreadsheet in front of the Finworld dashboard, with charts for revenue, net profit and cash'
  },
  'grub-n-grab': {
    title: 'Grub’n Grab',
    headline: 'Buy, sell or swap, only with students you can trust',
    summary: [
      'Grub’n Grab is a marketplace app for one campus. Students **buy, sell or swap** books, clothes and everyday things with each other.',
      'I did the research, the flows, the design system and the screens on my own, in 16 weeks.'
    ],
    meta: [
      { label: 'My role', value: 'Sole designer and researcher' },
      { label: 'Timeline', value: '16 weeks' },
      { label: 'Type', value: 'Academic project, student-to-student mobile app' }
    ],
    actions: [{ label: 'Try the prototype', to: '#gr-prototype' }],
    alt: 'Three Grub’n Grab screens: the home screen, an item page and the swap feed, with the seller’s verified badge enlarged'
  }
};
