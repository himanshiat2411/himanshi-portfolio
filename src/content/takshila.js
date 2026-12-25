// All copy for the Takshila case study (/work/takshila), in page order. Edit text here. The page is
// put together in src/pages/Takshila.jsx, and its figures are in src/components/takshila/.
// What shows on the page is a few words at a time. `more` holds the longer version: it sits in a closed
// row under the part it belongs to. **Double stars** mark the few words a skimming reader should catch.
// A \u2060 after a dash keeps a range like 10–12 on one line.

export const HERO = {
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
  actions: [{ label: 'See the before and after', to: '#redesign' }],
  alt: 'The new Takshila product page for a ring, with the Design Studio in front of it asking what the piece is marking',
  // The whole story, for someone who reads nothing else.
  story: [
    { label: 'The problem', text: 'Custom jewelry is risky to buy and hard to describe' },
    { label: 'What people told us', text: 'Four worries: risk, prompts, delivery, returns' },
    { label: 'What I did', text: 'An AI that asks first, a shorter checkout, a Shop' },
    { label: 'The result', text: 'Two PRDs and new screens, not measured yet' }
  ],
  numbers: [
    { value: '5–\u20606 clicks', name: 'to check out, down from 10–\u206012' },
    { value: '15 interviews', name: '5 of them led by me' },
    { value: '11 flows', name: 'audited, home to checkout' },
    { value: '2 PRDs', name: 'for the next version' }
  ]
};

// The bar that follows the reader down the page. Each id is a chapter below.
export const CHAPTERS = [
  { id: 'my-work', label: 'My work' },
  { id: 'product', label: 'Product' },
  { id: 'research', label: 'Research' },
  { id: 'competitors', label: 'Competitors' },
  { id: 'north-star', label: 'North Star' },
  { id: 'festive-season', label: 'Festive season' },
  { id: 'redesign', label: 'Redesign' },
  { id: 'iterations', label: 'Iterations' },
  { id: 'success-metrics', label: 'Success metrics' },
  { id: 'outcome', label: 'Outcome' }
];

/* ---------- 1. My work ---------- */

export const WORK = {
  heading: 'Three projects, and what I did in each',
  // text: what I did there, in one line.
  projects: [
    {
      id: 'north-star',
      to: 'north-star',
      title: 'Project North Star',
      text: 'I designed an AI that asks a few questions before it draws'
    },
    {
      id: 'festive-season',
      to: 'festive-season',
      title: 'US festive season',
      text: 'I halved the clicks to check out, and gave shopping its own page'
    },
    {
      id: 'redesign',
      to: 'redesign',
      title: 'Redesign',
      text: 'I redesigned six screens to match the pieces they sell'
    }
  ]
};

/* ---------- 2. Product ---------- */

export const PRODUCT = {
  heading: 'A marketplace with three kinds of people',
  first: { name: 'Who it’s for', heading: 'One piece of jewelry passes through three pairs of hands' },
  people: [
    { id: 'customer', title: 'Customers', text: 'Co-design a piece and own it', alt: 'A customer prompting the AI for a gold leaf pendant' },
    { id: 'designer', title: 'Designers', text: 'Earn on every sale', alt: 'A designer sketching the leaf pendant' },
    { id: 'artisan', title: 'Artisans', text: 'Make each piece by hand', alt: 'An artisan making the pendant by hand at the bench' }
  ],
  parts: {
    name: 'What’s in it',
    heading: 'Three parts you’ll meet again further down',
    screens: [
      { id: 'studio', name: 'Design Studio', text: 'Describe a piece, and AI designs it', alt: 'The Takshila Design Studio prompt screen' },
      { id: 'community', name: 'Community', text: 'Share moments, follow makers, join challenges', alt: 'The Takshila Community page' },
      { id: 'profile', name: 'Profile', text: 'A designer’s collections, followers and story', alt: 'A Takshila designer profile' }
    ]
  },
  stakeholders: {
    name: 'Stakeholders',
    heading: '15 groups, with the people who make and buy at the centre',
    text: ['A connected ecosystem for co-creation, craftsmanship and conscious commerce.'],
    // From the centre outwards. x, y: the middle of each name, as a percentage of the drawing.
    rings: [
      {
        id: 'core',
        name: 'Core stakeholders',
        note: 'The three-sided peer network at the heart of Takshila',
        people: [
          { name: 'Customers and consumers', x: 50, y: 34 },
          { name: 'Designers and creators', x: 36, y: 61 },
          { name: 'Artisans and makers', x: 64, y: 61 }
        ]
      },
      {
        id: 'demand',
        name: 'Demand and distribution',
        note: 'Drives discovery, engagement and sales',
        people: [
          { name: 'Sellers and entrepreneurs', x: 32, y: 30 },
          { name: 'Creators and influencers', x: 68, y: 30 },
          { name: 'Community members', x: 21, y: 53 },
          { name: 'Collectors and enthusiasts', x: 79, y: 53 }
        ]
      },
      {
        id: 'infrastructure',
        name: 'Physical and digital infrastructure',
        note: 'Makes the co-fabrication promise possible',
        people: [
          { name: 'Material suppliers', x: 50, y: 14 },
          { name: 'Payment infrastructure', x: 15.5, y: 34 },
          { name: 'Fabrication partners', x: 84.5, y: 34 },
          { name: 'Verification and trust', x: 18, y: 70 },
          { name: 'Logistics and fulfilment', x: 82, y: 70 }
        ]
      },
      {
        id: 'company',
        name: 'Company and capital',
        note: 'Builds, funds and grows the ecosystem',
        people: [
          { name: 'Takshila internal team', x: 18, y: 15 },
          { name: 'Investors', x: 82, y: 15 },
          { name: 'Strategic partners', x: 91.5, y: 45.5 }
        ]
      }
    ]
  },
  process: {
    name: 'Process',
    heading: 'Five stages that looped back three times',
    stages: [
      { name: 'Discover', text: 'Research plan, screener, 15 interviews, 10 competitors' },
      { name: 'Define', text: 'Affinity map, JTBD statements, four insights' },
      { name: 'Ideate', text: 'FigJam ideation, design principles, research papers' },
      { name: 'Design', text: 'Flows and information architecture, wireframes, then high fidelity' },
      { name: 'Review and build', text: 'Team reviews, dev handoff, checks on the live site' }
    ],
    // from and to count the stages from 0.
    loops: [
      { from: 3, to: 3 },
      { from: 2, to: 0 },
      { from: 4, to: 3 }
    ],
    more: {
      label: 'Where it looped back, and why',
      text: ['We started with what we didn’t know, and left the screens for later. The work moved through five stages, and looped back in three places.'],
      items: [
        { name: 'Ideate, back to Discover', text: 'Design Studio questions sent us back to papers and a written hypothesis before we chose three options.' },
        { name: 'Inside Design', text: 'Every redesigned screen went through 2–\u20603 rounds before sign-off.' },
        { name: 'Build, back to Design', text: 'The live Orders page didn’t match the design, so it came back, and we set up a weekly sync with tech.' }
      ]
    }
  },
  principles: {
    name: 'Design principles',
    heading: 'Six rules behind the decisions below',
    // text: what the rule made us do.
    items: [
      { id: 'jakob', name: 'Jakob’s law', text: 'Use patterns people know' },
      { id: 'hick', name: 'Hick’s law', text: 'Show less, reveal more later' },
      { id: 'recognition', name: 'Recognition over recall', text: 'Pick an answer, don’t write one' },
      { id: 'ikea', name: 'IKEA effect', text: 'Let people help make it' },
      { id: 'peak-end', name: 'Peak-end rule', text: 'Care about the best moment and the last' },
      { id: 'proof', name: 'Proof over promise', text: 'Back every claim with something visible' }
    ],
    more: {
      label: 'What people do, behind each rule',
      text: ['Together they describe a platform that feels familiar, lets people make something truly theirs, and backs every claim with proof.'],
      items: [
        { name: 'Jakob’s law', text: 'People expect a site to work like the others they use.' },
        { name: 'Hick’s law', text: 'The more options people see, the longer they take to choose.' },
        { name: 'Recognition over recall', text: 'Choosing an answer is easier than coming up with one, so people pick from options instead of facing a blank prompt.' },
        { name: 'IKEA effect', text: 'People value what they help make.' },
        { name: 'Peak-end rule', text: 'People remember the best moment and the last one, so we nudge them to keep exploring.' },
        { name: 'Proof over promise', text: 'People trust what they can see for themselves.' }
      ]
    }
  }
};

/* ---------- 3. Research ---------- */

export const RESEARCH = {
  heading: 'There was no playbook to copy, so we asked people first',
  first: {
    name: 'Questions and methods',
    heading: 'Three things we didn’t know, and four ways to find out',
    more: {
      label: 'Why we asked these three',
      text: ['Takshila is a new kind of marketplace. Before designing anything, we wrote down the three things we didn’t know, and picked a method for each.'],
      items: [
        { name: 'Who buys, and why?', text: 'Takshila was new, so we had no data to copy and nobody to benchmark against.' },
        { name: 'What stops them?', text: 'Custom jewelry is costly and can’t be returned like a T-shirt. We needed to know where trust breaks.' },
        { name: 'How do people work with AI and designers?', text: 'The Design Studio was the core of the product, and we had only assumed people could prompt.' },
        { name: 'Interviews', text: '60-minute JTBD interviews over Google Meet.' },
        { name: 'Affinity themes', text: 'Interview notes clustered into themes in FigJam.' },
        { name: 'Competitors', text: 'Scored on threat, learning, features and emotion.' },
        { name: 'Research papers', text: 'HCI and behavioural studies behind key decisions.' }
      ]
    }
  },
  questions: ['Who buys custom luxury online?', 'What stops them?', 'How do people work with AI?'],
  // One small picture for every interview, theme, competitor and paper.
  methods: [
    { id: 'person', n: 15, name: 'interviews' },
    { id: 'note', n: 9, name: 'themes' },
    { id: 'shop', n: 10, name: 'competitors' },
    { id: 'paper', n: 15, name: 'papers' }
  ],
  who: {
    name: 'Participants',
    heading: '14 checks to find the right 15 people',
    everyone: 'Anyone who buys jewelry',
    checksHeading: '14 checks, like',
    checks: ['Income', 'Luxury spend', 'How they shop', 'Comfort with AI', 'Gifting habits', 'Not in the trade'],
    peopleHeading: '15 people',
    people: [
      { n: 9, name: 'customers' },
      { n: 4, name: 'sellers' },
      { n: 2, name: 'artisans' }
    ],
    profilesHeading: 'Five kinds of buyer, by household income',
    // from / to: thousands of dollars, drawn on the chart. No `to` means "and up".
    profiles: [
      { name: 'The Collector', income: '$250K+', from: 250, text: 'Orders over $5,000' },
      { name: 'The Gifter', income: '$150K+', from: 150, text: 'Shops for others' },
      { name: 'The Home Curator', income: '$120K+', from: 120, text: 'Buys to show taste' },
      { name: 'The Design Explorer', income: '$100K+', from: 100, text: 'Wants to make things' },
      { name: 'The Aspirational', income: '$80–150K', from: 80, to: 150, text: 'Saves up for one piece' }
    ],
    more: {
      label: 'What we screened for, and who the five buyers are',
      text: ['Talking to “anyone who buys jewelry” would have told us little. We built a screener on 14 criteria to find US buyers who could actually afford and judge a luxury custom piece, plus the designers and artisans on the other side.'],
      items: [
        { name: 'The screener', text: 'Household income and luxury spend in the last 12 months. Where they buy luxury today, and how they research. How often they shop online, and how they feel about AI. Interest in customising, and in knowing the maker. Gifting habits: how often, for whom, what budget. Hard exclusions, like anyone below the price point or working in the industry.' },
        { name: 'The Collector', text: 'Buys fine jewelry and furniture, $5,000+ orders.' },
        { name: 'The Gifter', text: 'Shops for others: jewelry, fashion, fragrance.' },
        { name: 'The Home Curator', text: 'Furniture and décor, buys to express taste.' },
        { name: 'The Design Explorer', text: 'Wants to make things, AI Studio’s natural user.' },
        { name: 'The Aspirational', text: 'Digital-first, saves up for one special piece.' }
      ]
    }
  },
  interviews: {
    name: 'Interviews',
    heading: 'We asked what people want to get done',
    no: 'Which features do you like?',
    yes: 'What are you trying to get done?',
    led: { n: 5, of: 15, text: 'I led 5 of the 15, one-on-one' },
    calls: [
      { id: 'jessica', name: 'Jessica', alt: 'Google Meet interview with Jessica, led by Himanshi Meena' },
      { id: 'amanda', name: 'Amanda', alt: 'Google Meet interview with Amanda, led by Himanshi Meena' },
      { id: 'gazi', name: 'Ghazanfar', alt: 'Google Meet interview with Ghazanfar, led by Himanshi Meena' }
    ],
    note: 'Faces are blurred for privacy',
    more: {
      label: 'How these interviews work',
      text: [
        'Since Takshila was new, we couldn’t copy what others were doing. So we went straight to people. We ran detailed Jobs-To-Be-Done (JTBD) interviews with 15 people from around the globe, and I personally led 5 of them one-on-one.',
        'A JTBD interview doesn’t ask which features people like. It asks what they are trying to get done, and what gets in the way.'
      ]
    }
  },
  board: {
    name: 'Interview boards',
    heading: 'Every call became one board, and some lines stuck',
    alt: 'FigJam board for one interviewee: shopping behaviour, decision factors, pain points, customisation, AI tools and gifting, with six quotes',
    caption: 'One person’s board, name hidden',
    quotes: [
      { text: '“AI is like the dumb kid trying to become the smart kid.”' },
      { text: '“I don’t care about speed as much as I do about accuracy.”' },
      { text: '“You cannot replicate exactly what’s in your brain to somebody.”' }
    ],
    more: {
      label: 'What goes on a board',
      text: ['After every call, the interviewer turned their notes into one FigJam board: shopping habits, decision factors, pain points, customising, AI and gifting, plus the lines that stuck.']
    }
  },
  themes: {
    name: 'Themes',
    heading: 'Nine themes held up across buyers, designers and artisans',
    notes: ['Budget and checkout', 'Trust', 'Customising', 'Gifting', 'Returns', 'Delivery', 'Working with designers', 'How AI behaves', 'Buying intent'],
    clusters: [
      { id: 'budget', caption: 'The notes on budget and checkout', alt: 'Affinity cluster on budget and checkout, with sticky notes from interviews' },
      { id: 'trust', caption: 'The notes on trust', alt: 'Affinity cluster on trust behaviour, with sticky notes from interviews' }
    ],
    more: {
      label: 'How we grouped them',
      text: ['We put every observation from the 15 conversations on a sticky note, then grouped them until themes appeared: budget and checkout, trust, customisation, gifting, returns, delivery, designer collaboration, AI behaviour, and buying intent.']
    }
  },
  jobs: {
    name: 'Jobs to be done',
    heading: 'The themes became 29 jobs. Here are three',
    head: ['When I’m', 'I want', 'So'],
    // Each job reads across: When I’m …, I want …, so …
    groups: [
      {
        kind: 'Functional',
        items: [['Customising a piece', 'A guide that gets my idea', 'It’s close to what I imagined']]
      },
      {
        kind: 'Emotional',
        items: [['Buying something valuable', 'Proof that it’s genuine', 'I trust the seller']]
      },
      {
        kind: 'Social',
        items: [['Deciding what to buy', 'To see what’s trending', 'My choice feels right']]
      }
    ],
    mapAlt: 'Full FigJam map of job statements, each with the sticky notes that support it',
    mapCaption: 'All 29, each above the sticky notes that support it',
    more: {
      label: 'Seven of the jobs in full',
      text: ['Each cluster became a job statement: When [situation], I want [motivation], so I can [outcome]. This kept us thinking about what people want to get done before we thought about features. We wrote 29, then grouped them by functional, emotional and social jobs.'],
      items: [
        { name: 'Ready to buy', text: 'When I’m ready to buy, I want to know the full cost upfront, so extra charges don’t make me reconsider.' },
        { name: 'Customising a piece', text: 'When customising a product, I want a guided process that understands my idea, so I create something close to what I imagined.' },
        { name: 'Ordering for an occasion', text: 'When I order a piece for an occasion, I want a clear delivery date and early notice of delays, so it arrives when it matters.' },
        { name: 'Buying something valuable', text: 'When buying something valuable online, I want transparency and proof it’s genuine, so I trust who I’m buying from.' },
        { name: 'Sharing my idea', text: 'When sharing my idea with a designer, I want to feel heard, so I feel like a collaborator, not just giving instructions.' },
        { name: 'Gifting someone I love', text: 'When gifting someone I love, I want something handmade or custom, so they feel truly special and valued.' },
        { name: 'Deciding what to buy', text: 'When deciding what to buy, I want to see what’s trending, so my choice feels validated by others.' }
      ]
    }
  },
  forces: {
    name: 'What makes people switch',
    heading: 'Our real job was lowering anxiety',
    towards: [
      { name: 'Push', items: ['Photos don’t match', 'Fake reviews', 'Too many options'] },
      { name: 'Pull', items: ['One of a kind', 'Made for a big moment'] }
    ],
    back: [
      { name: 'Habit', items: ['Ready-made is familiar', 'Big buys happen in stores'] },
      { name: 'Anxiety', items: ['Can’t touch it', 'Will it arrive on time?', 'Will the AI get me?', 'Can I return it?'], focus: true }
    ],
    from: 'What they do today',
    to: 'Takshila',
    more: {
      label: 'What the four forces mean',
      text: ['People only switch to something new when the push and pull beat their anxiety and habits. Mapping the four forces showed us that our real job was lowering anxiety, more than adding features.'],
      items: [
        { name: 'Push', text: 'What’s wrong today. Photos don’t match the product. Fake reviews. Too many options to narrow down.' },
        { name: 'Pull', text: 'What draws them to Takshila. Something personal and one-of-a-kind, made for an occasion that matters.' },
        { name: 'Habit', text: 'What keeps them where they are. Ready-made is familiar. Expensive pieces get bought in a store.' },
        { name: 'Anxiety', text: 'What holds them back. Can’t touch it. Will it arrive on time? Will the AI get my idea? Can I return it?' }
      ]
    }
  },
  insights: {
    name: 'What we learned',
    heading: 'Four things came up again and again, and each changed a screen',
    // Each links to the decision it shaped.
    items: [
      { id: 'risk', to: 'product-page', title: 'Buying online feels risky' },
      { id: 'ai', to: 'design-studio', title: 'AI alone isn’t enough' },
      { id: 'delivery', to: 'delivery', title: 'Delivery causes anxiety' },
      { id: 'returns', to: 'delivery', title: 'Easy returns build trust' }
    ],
    more: {
      label: 'Why these four matter, and what each one changed',
      items: [
        { name: 'Buying jewelry online feels risky', text: 'It’s costly and personal, and they can’t touch it. So the page shows every view of the piece.' },
        { name: 'AI alone isn’t enough', text: 'Prompts are hard. People want a guide. So the Studio asks before it draws.' },
        { name: 'Delivery causes anxiety', text: 'Occasion pieces need clear timelines. So the date is on the page.' },
        { name: 'Easy returns build trust', text: 'A simple return makes ordering feel safe. So free returns sit under the Buy button.' }
      ]
    }
  }
};

/* ---------- 4. Competitors ---------- */

export const COMPETITORS = {
  heading: 'Ten competitors, and what they all miss',
  first: {
    name: 'Who we compared',
    heading: 'Everywhere our buyer might go instead',
    more: {
      label: 'How we picked them',
      text: ['We picked competitors by who our buyer would otherwise use, even if they don’t sell jewelry. That gave us 10 competitors in three tiers.'],
      items: [
        { name: 'Direct', text: 'Sell custom or handmade jewelry to the same buyer.' },
        { name: 'Category', text: 'Win on a pattern we need: social selling, AR try-on, authentication.' },
        { name: 'Tool layer', text: 'Power the tools or AI a seller could use instead of us.' }
      ]
    }
  },
  tiers: [
    { tier: 'Direct', text: 'Sell custom or handmade jewelry', names: ['Etsy', 'Brilliant Earth', 'CustomMade', 'Arcade.ai'] },
    { tier: 'Category', text: 'Do one thing we need, very well', names: ['Depop', 'With Clarity', 'StockX'] },
    { tier: 'Tool layer', text: 'Give sellers the tools instead', names: ['Shopify', 'Thyne.ai', 'Tashvi.ai'] }
  ],
  lenses: {
    name: 'How we compared them',
    heading: 'Eight lenses on every one. This is Etsy',
    // Drawn by kind: a score out of 5, a big figure, a bar (n of `of`), or things it lacks.
    tiles: [
      { name: 'Threat to us', score: 4 },
      { name: 'What we can learn', score: 2 },
      { name: 'How it feels to buy', figure: '12 of 30', bar: [12, 30] },
      { name: 'Business model', figure: '6.5%', text: 'fee on every sale' },
      { name: 'Scale', figure: '$2.7B', text: 'revenue, about 90M buyers' },
      { name: 'UX audit', figure: '3–\u20604 steps', text: 'to check out' },
      { name: 'Features', lacks: ['AI design tool', 'Named artisan'] },
      { name: 'Complaints', text: 'Buyers doubt it’s really handmade' }
    ],
    more: {
      label: 'How we measured each lens',
      items: [
        { name: 'Business model', text: 'Notes. Etsy: 6.5% fee per sale, plus listing and ad fees.' },
        { name: 'Scale', text: 'Notes. Etsy: $2.7B revenue, about 90M buyers.' },
        { name: 'Threat to us', text: 'Scored 1–5. Etsy: 4.' },
        { name: 'What we can learn', text: 'Scored 1–5. Etsy: 2.' },
        { name: 'Features', text: '21 of them, each present, partial or absent. Etsy: no AI design tool, no named artisan.' },
        { name: 'UX audit', text: '11 areas, onboarding to post-purchase. Etsy: fast 3–\u20604 step checkout, no maker story after.' },
        { name: 'Emotional score', text: '6 feelings, 1–5 each. Etsy: 12 out of 30, lowest on anticipation, authorship and permanence.' },
        { name: 'Customer complaints', text: 'Reviews and forums. Etsy: buyers no longer trust that items are really handmade.' }
      ]
    }
  },
  matrix: {
    name: 'Features',
    heading: 'Two things are missing everywhere, and two more almost everywhere',
    words: { Y: 'Has it', P: 'Partly', N: 'Doesn’t' },
    // One letter per competitor, in the order of the tiers above.
    rows: [
      { name: 'Named artisan on every piece', marks: 'NNNNNNNNNN', gap: 'No one' },
      { name: 'Customer, designer and artisan network', marks: 'NNNNNNNNNN', gap: 'No one' },
      { name: 'Live updates while it’s made', marks: 'NNNNNNNNPN', gap: 'One, partly' },
      { name: 'Full cost breakdown', marks: 'NNPNNNPNYN', gap: 'Only one, fully' },
      { name: 'Buyer co-directs the design', marks: 'NPYPNPNNPN' },
      { name: 'AI design tool for buyers', marks: 'NPNYNNNNPY' },
      { name: 'Guest checkout', marks: 'YYYYNYYNPN' },
      { name: 'AR or 3D preview', marks: 'NYYPNYNNNP' },
      { name: 'Social feed or community', marks: 'PPNNYNPNNP' }
    ]
  },
  feelings: {
    name: 'Feelings',
    heading: 'Everyone earns trust. Almost no one makes the wait exciting',
    scores: [
      { name: 'Trust', about: 'It’s genuine', value: 3.8 },
      { name: 'Authorship', about: 'I helped make it', value: 2.4 },
      { name: 'Belonging', about: 'I’m part of something', value: 2.2 },
      { name: 'Permanence', about: 'I can prove it’s mine', value: 2.2 },
      { name: 'Storytelling', about: 'I know its story', value: 2.0 },
      { name: 'Anticipation', about: 'The wait is exciting', value: 1.9 }
    ],
    scale: 'Average of all ten, out of 5',
    gap: 'This gap became our pitch',
    more: {
      label: 'What we scored',
      text: ['We also scored how each competitor makes a buyer feel, and took the average across all 10. Everyone earns trust. Almost no one makes the wait exciting, or makes the buyer feel they made something. That gap became our pitch.']
    }
  },
  threats: {
    name: 'Threats',
    heading: 'Six rivals, and how close each one comes',
    caption: 'The closer to the centre, the bigger the threat',
    // Where each one sits is in src/components/takshila/ThreatMap.jsx. note: one string for each line.
    items: [
      { id: 'arcade', name: 'Arcade', circle: ['Arcade'], threat: 5, note: ['Closest rival. AI-powered', 'design-your-own products,', '800K+ designs created'] },
      { id: 'etsy', name: 'Etsy', circle: ['Etsy'], threat: 4, note: ['Huge brand and SEO reach,', 'but it’s a listing site with', 'no co-creation network'] },
      { id: 'brilliant', name: 'Brilliant Earth', circle: ['Brilliant', 'Earth'], threat: 3, note: ['Premium jewelry, showrooms,', 'but no peer-to-peer or', 'co-creation model'] },
      { id: 'depop', name: 'Depop', circle: ['Depop'], threat: 3, note: ['Strong peer-to-peer social', 'pull with Gen Z, but resale', 'only, with no creation'] },
      { id: 'clarity', name: 'With Clarity', circle: ['With', 'Clarity'], threat: 2, note: ['Custom jewelry retailer, but', 'no creator community or', 'provenance story'] },
      { id: 'stockx', name: 'StockX and Grailed', circle: ['StockX,', 'Grailed'], threat: 1, note: ['Fashion resale markets.', 'No direct overlap with', 'Takshila'] }
    ]
  },
  build: {
    name: 'What it told us to build',
    heading: 'First, what buyers need and nobody does well',
    axes: { up: 'Buyers need it more', across: 'Competitors do it better' },
    cells: [
      { name: 'Build first', items: ['Named artisan', 'Live making updates', 'Full cost upfront'], lead: true },
      { name: 'Match', items: ['Guest checkout', 'Order tracking', 'Mobile-first', 'AI design quality'] },
      { name: 'Later', items: ['Resale marketplace', 'Perfume and more'] },
      { name: 'Ignore', items: ['Flash sales', 'Print-on-demand'] }
    ]
  },
  sheets: {
    name: 'The spreadsheet behind it',
    heading: 'Open any sheet to read it in full',
    items: [
      { id: 'features', name: 'Features', text: '21, across 10 competitors' },
      { id: 'competitors', name: 'Competitors', text: 'Strengths, gaps, our response' },
      { id: 'feelings', name: 'Feelings', text: 'Six, scored 1–5' },
      { id: 'opportunities', name: 'Opportunities', text: 'Build, match, later, ignore' }
    ]
  }
};

/* ---------- 5. Project North Star ---------- */

export const NORTH_STAR = {
  heading: 'A full rebuild. I wrote the PRDs for Design Studio and Community',
  fixation: {
    name: 'The problem',
    heading: 'People settle for the first picture the AI shows',
    focusLabel: 'We design for them',
    users: [
      { id: 'none', title: 'No idea yet', alt: 'Someone at a laptop surrounded by question marks, with no idea yet' },
      { id: 'stuck', title: 'Has an idea, can’t prompt it', alt: 'Someone picturing a pendant but unable to put it into words', focus: true },
      { id: 'expert', title: 'Has an idea, prompts it well', alt: 'Someone describing a pendant in detail and getting matching designs' }
    ],
    more: {
      label: 'Why the first picture sticks',
      text: [
        'North Star is a complete rebuild of Takshila. For this, I wrote the PRD, the document a team builds from, and defined the user flows and information architecture. I worked on 2 PRDs: the Design Studio (AI design fixation) and the Community page.',
        'People know what they want but can’t put it into a prompt. When the AI shows a design straight away, they settle for its first result.',
        'Seeing an AI image locks people’s thinking to it, which papers call design fixation (Wadinambiarachchi). It hurts most those who know what they want but can’t put it into words.'
      ]
    }
  },
  papers: {
    name: 'Research papers',
    heading: 'I read 15 papers, and wrote a guess before each big decision',
    alt: 'Our research paper tracker: each paper’s authors, title, audience, objective, methodology and outcome',
    caption: 'A few of them, from our tracker',
    guess: {
      label: 'My guess about showing many designs',
      shown: 'Shown four',
      fifth: 'they picture a fifth',
      end: 'AI can’t make that one, so they leave less happy'
    },
    more: {
      label: 'The guess in full',
      text: [
        'Interviews told us what people struggled with. For the how, I read 15 HCI and behavioural papers and wrote a hypothesis before each big Design Studio decision.',
        'My hypothesis: show many AI designs and people stop choosing one. They start building an imaginary fifth from parts of each, which today’s AI can’t make, so they end up less satisfied.'
      ]
    }
  },
  ask: {
    name: 'The main decision',
    heading: 'Ask before you generate',
    alt: 'The Design Studio asking about the occasion, feeling and story before showing a bracelet design',
    // In the screen's own pixels (1423 × 800). at: where the numbered ring sits.
    // box: [x, y, width, height] of the part shown beside each note on phones.
    pins: [
      { title: 'A rough prompt', text: 'Read first, not drawn yet', at: [492, 129], box: [496, 104, 356, 52] },
      { title: 'What’s missing', text: 'The occasion, so we ask', at: [452, 190], box: [231, 164, 362, 108] },
      { title: 'The feeling', text: 'Picked from a few words', at: [465, 358], box: [231, 332, 446, 108] },
      { title: 'The story', text: 'In their own words', at: [600, 526], box: [560, 560, 310, 52] },
      { title: 'Then it draws', text: 'From their answers', at: [1000, 262], box: [948, 240, 408, 290] },
      { title: 'Three directions', text: 'Judged against their own idea', at: [924, 592], box: [908, 576, 470, 142] }
    ],
    decision: {
      before: 'The AI draws straight from a rough prompt',
      now: 'It asks what’s missing, then draws three',
      why: 'People judge the design against their own idea',
      cost: 'One extra step, skipped when the prompt is complete',
      law: 'Recognition over recall, IKEA effect'
    },
    more: {
      label: 'What people and papers said about asking first',
      text: [
        'Should AI generate a design straight from a rough prompt? In interviews we heard, “You cannot replicate exactly what’s in your brain to somebody.” And papers show that asking questions first gets closer results (Wen, Adaptive Prompt Elicitation).',
        'So the Design Studio reads the idea first, asks only about what’s missing, then shows three directions to choose from. Their answers describe their own idea, so they judge our design against it.'
      ],
      items: [
        { name: 'Recognition over recall', text: 'Picking an answer is easier than writing a perfect prompt.' },
        { name: 'IKEA effect', text: 'Their answers shape the design, so it feels like theirs.' }
      ]
    }
  },
  steps: {
    name: 'User flow',
    heading: 'Seven steps from a rough idea to checkout',
    items: [
      { name: 'Describe' },
      { name: 'Understand' },
      { name: 'Questions', text: 'Three at most' },
      { name: 'Directions', text: 'Always three' },
      { name: 'Refine', text: 'Each edit is a new version' },
      { name: 'Materials', text: 'These set the price' },
      { name: 'Checkout' }
    ],
    skip: 'Skipped if the prompt is complete',
    more: {
      label: 'The four rules that keep it clear',
      text: [
        'The questions are the only step people can skip. When the first prompt is complete, the Studio goes straight to the directions.',
        'Ask only for what’s missing, and never more than three questions. Show three directions, so nobody fixates on the first AI result. Every edit is a new version, so nothing is ever lost. The price follows the materials, not the picture.'
      ]
    }
  },
  options: {
    name: 'How many options',
    heading: 'Three is the fewest that shows a real range',
    counts: [
      { n: 1, name: 'One', text: 'isn’t a choice' },
      { n: 2, name: 'Two', text: 'feels like a test' },
      { n: 3, name: 'Three', text: 'shows a range', chosen: true },
      { n: 4, name: 'Four or more', text: 'turns into browsing' }
    ],
    directions: ['Timeless', 'Modern', 'Signature'],
    decision: {
      why: 'Enough to compare, few enough to choose',
      cost: 'A vague prompt can still miss three times',
      law: 'Hick’s law'
    },
    more: {
      label: 'What people and papers said about choice',
      text: ['How many AI options should we show? In interviews we heard, “The abundance of choice is definitely an issue.” Papers agree that choice overload raises regret and delays decisions (Chernev et al. meta-analysis; Schwartz).']
    }
  },
  feed: {
    name: 'Community feed',
    heading: 'Endless, but with a pause',
    alt: 'The Takshila community feed ending in a Load More button, above the footer',
    mark: 'It pauses here',
    decision: {
      before: 'Scrolling forever, on autopilot',
      now: 'A stop at “Load more” after a set number of posts',
      why: 'A natural break, and a moment to act',
      cost: 'Less of the always-on feel of social apps',
      law: 'Peak-end rule'
    },
    more: {
      label: 'What the papers say about endless scrolling',
      text: [
        'Should the Community Feed scroll forever? The Feed drives engagement, but endless scrolling turns into autopilot. Papers say infinite scroll suits discovery but hurts recall (Campbell et al.; NN/g, Loranger).',
        'So the feed pauses at “Load more”, giving people a break from scrolling, and a moment to act on what they saw. People remember how a visit ended, so it ends on a choice.'
      ]
    }
  }
};

/* ---------- 6. US festive season ---------- */

export const FESTIVE = {
  heading: 'October to December, when friction at checkout was losing sales',
  first: { name: 'The audit', heading: 'I audited 11 flows, and three places needed fixing' },
  audit: [
    { name: 'Homepage' },
    { name: 'Discovery feed', flag: 'No place to shop' },
    { name: 'Product page', flag: 'Too much in the way' },
    { name: 'Cart' },
    { name: 'Checkout', flag: '10–\u206012 clicks' }
  ],
  product: {
    name: 'Product page',
    heading: 'The same ring, with less in the way',
    beforeAlt: 'The previous Takshila product page for a ring',
    afterAlt: 'The new Takshila product page for a ring',
    // box: the part of the new page each choice shows, [x, y, width, height] in its pixels (1440 × 3375).
    // before, after: where its number sits on the old page (1440 × 3503) and the new one.
    choices: [
      { title: 'Metal in one row', text: 'Three pickers became one', box: [812, 392, 570, 285], before: [1322, 780], after: [776, 528] },
      { title: 'No reviews, for now', text: 'An empty block hurts trust more', box: [812, 117, 570, 285], before: [702, 348], after: [776, 268] },
      { id: 'delivery', title: 'Delivery on the page', text: 'It has to arrive before the day', box: [812, 1374, 570, 285], before: [1316, 1670], after: [776, 1448] },
      { title: 'Every view of the piece', text: 'One photo became a gallery', box: [75, 926, 703, 352], before: [136, 270], after: [426, 918] },
      { title: 'Made for you', text: 'Sets built around the ring', box: [64, 2130, 874, 437] }
    ],
    more: {
      label: 'Why I made each choice, and what it costs',
      text: ['I removed the friction points and the extra, unnecessary details from the product page. The principle behind it is Occam’s razor: of two pages that do the same job, the one with fewer parts is easier to use.'],
      items: [
        { name: 'Metal in one row', text: 'Karat, metal type and colour, which were three separate choices, now sit in one row. Three pickers for one decision slowed people down. The trade-off: rare combinations aren’t shown up front.' },
        { name: 'No reviews, for now', text: 'I removed the reviews section. We’re a new brand with no reviews yet, and an empty review block hurts trust more than none. The trade-off: no social proof yet; trust points like certified stones carry it instead.' },
        { name: 'Delivery on the page', text: 'Check delivery right on the product page, with the trust points beside it. Custom pieces are for occasions, so people need to know it will arrive on time. The trade-off: a slightly longer page.' },
        { name: 'Every view of the piece', text: 'A gallery with every angle, and the piece being worn. The old page had one image, and people can’t touch jewelry online. The trade-off: more photos to shoot for every piece.' },
        { name: 'Made for you', text: 'Sets built around the piece, like The Proposal Set. It keeps people interested and grows the order. The trade-off: it pushes “You might also like” further down.' }
      ]
    }
  },
  checkout: {
    name: 'Checkout',
    heading: 'Guest checkout, in half the clicks',
    rows: [
      { label: 'Before', value: '10–\u206012 clicks', clicks: 12, sure: 10 },
      { label: 'After', value: '5–\u20606 clicks', clicks: 6, sure: 5, after: true }
    ],
    decision: {
      before: 'Sign up first, then pay',
      now: 'A one-time code and Apple Pay',
      why: 'A forced sign-up loses buyers',
      cost: 'Fewer accounts, so guests are harder to bring back',
      law: 'Jakob’s law, Tesler’s law'
    },
    more: {
      label: 'The two rules behind it',
      text: ['Checkout took 10 to 12 clicks. Customers had to sign up, and there was no familiar way to pay. OTP and Apple Pay are ways people already know.'],
      items: [
        { name: 'Jakob’s law', text: 'People expect a site to work like the others they use.' },
        { name: 'Tesler’s law', text: 'Some effort can’t be removed, only moved. Here the product carries it.' }
      ]
    }
  },
  shop: {
    name: 'Shop page',
    heading: 'Shopping gets a place of its own',
    alt: 'The new Takshila Shop page: a festive hero, shop by category, filters and a grid of pieces to customise',
    // What each space was for, before and after.
    split: {
      before: [{ name: 'Community', items: ['Browse', 'Follow', 'Buy'] }],
      now: [
        { name: 'Community', items: ['Browse', 'Follow'] },
        { name: 'Shop', items: ['Buy'], fresh: true }
      ]
    },
    more: {
      label: 'Why I pushed for it',
      text: [
        'Takshila was positioned only as a community. People could browse and engage, but buying wasn’t the focus. Before the festive season, I pushed for the Shop to become a main feature, so the platform could drive sales and not just engagement.',
        'The Shop is a dedicated space for buying, kept separate from the Community. Two tasks on one screen compete for the same attention, so each gets its own (cognitive load).'
      ]
    }
  }
};

/* ---------- 7. Redesign ---------- */

export const REDESIGN = {
  heading: 'The old site didn’t match the pieces it sold',
  first: {
    name: 'Before and after',
    heading: 'Six screens, simpler and easier to use',
    more: {
      label: 'What changed on each screen',
      items: [
        { name: 'My Orders', text: 'Each order now shows the piece, its maker, its status and what you can do next.' },
        { name: 'Order tracking', text: 'One joined line of steps with dates, and the step your piece is on picked out in gold. People worry less when they can see what is happening (visibility of system status).' },
        { name: 'Edit product', text: 'One page in clear groups: photos, details, availability and lead time.' },
        { name: 'Community', text: 'From a grid of products to a feed of makers, with stories, trends and challenges.' },
        { name: 'Profile', text: 'The page introduces the maker first, then their feed, store and design salon.' },
        { name: 'Material selection', text: 'The last step in the Design Studio. Metal, size and stone sit on one page, with the price below.' },
        { name: 'All six', text: 'People see a good-looking product as easier to use (aesthetic-usability effect).' }
      ]
    }
  },
  screens: [
    { id: 'orders', name: 'My Orders', text: 'The piece, its maker, its status, the next step' },
    { id: 'tracking', name: 'Order tracking', text: 'One line of steps, with today’s in gold' },
    { id: 'edit', name: 'Edit product', text: 'One page, in clear groups' },
    { id: 'community', name: 'Community', text: 'From a grid of products to a feed of makers' },
    { id: 'profile', name: 'Profile', text: 'The maker first, then their work' },
    { id: 'material', name: 'Material selection', text: 'Metal, size, stone and price on one page' }
  ],
  build: {
    name: 'Developer handoff',
    heading: 'The build didn’t match, so I asked for a weekly sync',
    labels: { designed: 'Designed', built: 'Built' },
    // Drawn by id in src/components/takshila/figures.jsx.
    gaps: [
      { id: 'font', name: 'Font' },
      { id: 'colour', name: 'Colour' },
      { id: 'size', name: 'Size' }
    ],
    note: 'Redrawn to show the kind of gaps I found on Orders',
    sync: { name: 'Every week, with the tech team', items: ['What’s still open', 'What wasn’t clear', 'What tech can’t do'] },
    more: {
      label: 'How I caught it',
      text: [
        'On Orders, colours and sizes on the order journey were off, and the developer had used a different font than our design system. I caught it by inspecting the live site myself. A mismatch that small still changes how the whole brand reads.',
        'I asked for a weekly sync with the tech team: a fixed space to go over what was unresolved, what the team hadn’t understood in the designs, and where a real technical limit was the actual reason for a gap.'
      ]
    }
  }
};

// Real components cropped from the final Takshila screens, brand colours from those screens, and
// contrast ratios measured on the exported designs (WCAG 2.2).
export const KIT = {
  name: 'UI kit',
  heading: 'The parts the new screens are built from',
  colors: [
    { name: 'Plum ink', hex: '#2B1016' },
    { name: 'Plum', hex: '#6D3B54' },
    { name: 'Gold', hex: '#C09435' },
    { name: 'Cream', hex: '#F5EFE7' },
    { name: 'Sand', hex: '#EFE4CF' },
    { name: 'Mist blue', hex: '#9CBBCC' }
  ],
  // span: how much of a row of six it takes. half: half a row is enough in a narrow window.
  components: [
    { img: 'order-buttons', label: 'Secondary and primary buttons', span: 4 },
    { img: 'create-button', label: 'Primary with icon', span: 2, half: true },
    { img: 'metal-swatches', label: 'Metal swatches', span: 3 },
    { img: 'size-chips', label: 'Size chips', span: 3 },
    { img: 'shape-tiles', label: 'Shape tiles', span: 4 },
    { img: 'status-badge', label: 'Status badge', span: 2, half: true }
  ],
  contrast: [
    { what: 'White on plum buttons', pair: ['#FFFFFF', '#2A1016'], ratio: '15.6:1', result: 'Passes AAA' },
    { what: 'Grey labels on cream', pair: ['#665055', '#FBF7F4'], ratio: '6.9:1', result: 'Passes AA' },
    { what: '“Made with AI” badge', pair: ['#67595F', '#E5E9E8'], ratio: '5.4:1', result: 'Passes AA' },
    { what: 'Gold price on cream', pair: ['#A77A16', '#F9F5F0'], ratio: '3.6:1', result: 'Large text only' }
  ],
  more: {
    label: 'Where each colour goes, and how it works without colour',
    text: ['Contrast is measured on the exported screens against WCAG 2.2 AA: 4.5:1 for text, 3:1 for large text. Gold is fine for the 40px price, not for small text, so it stays on large numbers only.'],
    items: [
      { name: 'Colours', text: 'Plum ink for primary buttons and text. Plum for active tabs and the slider. Gold for the price and the current step. Cream for the page background. Sand for panels and highlights. Mist blue for the Generate button.' },
      { name: 'Not colour alone', text: 'Every metal swatch carries its karat (10K, 14K, 18K), the chosen one is also written out (“18K Yellow gold”), and selected sizes and shapes get a thick border as well as a tint.' },
      { name: 'Order tracking', text: 'The order stepper pairs each state with an icon, a label and a date, so it reads without colour.' }
    ]
  }
};

/* ---------- 8. Iterations ---------- */

// Every version is a real one from the design files. The ring around what changed is set in
// src/pages/Takshila.jsx, by id.
export const ITERATIONS = {
  heading: 'Every screen took two or three rounds, and some took more',
  rounds: {
    name: 'Rounds',
    heading: 'What each round was for',
    items: [
      { name: 'Structure', text: 'What goes where, and why' },
      { name: 'Team pushback', text: 'Like splitting the Studio into two paths' },
      { name: 'Build check', text: 'Only where the build didn’t match, like Orders' }
    ],
    more: {
      label: 'More about the rounds',
      items: [
        { name: 'Round 1', text: 'Structure: what goes where, and why.' },
        { name: 'Round 2', text: 'After team pushback on scope or a specific screen, like Design Studio’s two-path split and the Profile shell.' },
        { name: 'Round 3', text: 'Only where the build didn’t match the design, like Orders.' }
      ]
    }
  },
  studio: {
    name: 'Design Studio',
    heading: 'From a blank prompt to three questions',
    last: 'Final',
    items: [
      { id: 'iterations/studio-1', name: 'Five-step form', text: 'A blank prompt, and words to click' },
      { id: 'iterations/studio-2', name: 'Three steps', text: 'Photos replace the words' },
      { id: 'iterations/studio-3', name: 'Prompt first', text: 'The prompt leads, with examples to start from' },
      { id: 'iterations/studio-4', name: 'Questions first', text: 'It asks three things before it draws' }
    ]
  },
  page: {
    name: 'Product page',
    heading: 'From closed menus to the piece itself',
    last: 'Final',
    items: [
      { id: 'iterations/page-1', name: 'All tucked away', text: 'A small photo and four closed menus' },
      { id: 'product-page-old', name: 'All open', text: 'Ten controls at the same time' },
      { id: 'iterations/page-3', name: 'Grouped', text: 'Short rows, with the stone details folded' },
      { id: 'product-page-new', name: 'The piece first', text: 'Five photos, with the price at the top' }
    ]
  },
  home: {
    name: 'Home page',
    heading: 'From a catalogue to a place to start',
    last: 'Latest',
    items: [
      { id: 'iterations/home-1', name: 'Every category', text: 'Jewelry next to chairs, vases and masks' },
      { id: 'iterations/home-2', name: 'One bold line', text: 'A clear promise and big blocks of colour' },
      { id: 'iterations/home-3', name: 'Start here', text: 'You describe a piece right on the home page' }
    ]
  },
  tries: {
    name: 'One section, seven ways',
    heading: 'I drew the engagement rings seven times before picking a direction',
    items: ['Centred', 'Split', 'Three large', 'One hero', 'Arches', 'On plum', 'By shape'],
    picked: 'By shape',
    note: 'In the newest home page'
  }
};

/* ---------- 9. Outcome ---------- */

export const OUTCOME = {
  heading: 'New screens and two PRDs, handed over to be built',
  first: { name: 'What came out of it', heading: 'Three changes I pushed for, and one thing I can’t claim yet' },
  // Their pictures are in src/pages/Takshila.jsx, in the same order.
  results: [
    { label: 'Shop', text: 'Shopping has a page of its own' },
    { label: 'Orders', text: 'A fix, in the right font and colours' },
    { label: 'Team', text: 'A design and tech sync every week' },
    { label: 'Not measured yet', text: 'It wasn’t live with users in my time' }
  ],
  metrics: {
    name: 'How I’d measure success',
    heading: 'Six numbers I’d watch first, each testing one decision',
    // way: which way it should move.
    items: [
      { way: 'up', metric: 'Checkout conversion', text: 'Does the shorter checkout sell more?' },
      { way: 'down', metric: 'Drop-off at each step', text: 'Which step should I fix next?' },
      { way: 'up', metric: 'Guests who sign up later', text: 'Does guest checkout lose people?' },
      { way: 'down', metric: 'Versions per design', text: 'Did the questions catch the idea?' },
      { way: 'up', metric: 'First-set checkouts', text: 'Was asking first worth it?' },
      { way: 'down', metric: '“Where is my order?”', text: 'Did showing the date calm people?' }
    ],
    more: {
      label: 'How I’d measure each one',
      text: ['The redesign wasn’t live with users during my time, so these are the numbers I would track first, each tied to a decision above.'],
      items: [
        { name: 'Checkout conversion', text: 'Share of carts that become paid orders. Tests the shorter 5–\u20606 click checkout and guest checkout, and drives festive-season revenue.' },
        { name: 'Drop-off by checkout step', text: 'Where people leave, from cart to payment. Shows which step to fix next, instead of guessing.' },
        { name: 'Guest-to-account rate', text: 'Guests who create an account after their first order. Checks the trade-off of guest checkout: is it harder to bring guests back?' },
        { name: 'Design Studio iterations', text: 'How many versions people generate before they settle on one, and which version they choose. Fewer rounds means the questions up front captured their idea, instead of people regenerating until it looks close.' },
        { name: 'First-version checkout rate', text: 'Share of Studio sessions where people pick a design from the first set and go on to checkout. The clearest test of asking before generating: did the questions get it right the first time?' },
        { name: '“Where is my order?” tickets', text: 'Support questions about delivery, per 100 orders. Tests whether delivery dates on the product page and order tracking calm delivery anxiety.' }
      ]
    }
  },
  reflection: {
    name: 'What I take with me',
    heading: 'Most of my time went into deciding what the screens were for',
    columns: [
      { heading: 'What went well', sign: 'tick', items: ['Found the user AI would fail, and designed for them', 'Made the business case for the Shop'] },
      { heading: 'What I’d do differently', sign: 'again', items: ['Test “three options” early, in an afternoon', 'Check my three prompting groups with real people'] }
    ],
    more: {
      label: 'More on both',
      items: [
        { name: 'What went well', text: 'Found the user AI would fail, and designed the question flow that protects their idea. Made the business case for bringing the Shop forward.' },
        { name: 'What I’d do differently', text: 'Test earlier. “Three options” and the spec questions could each have been tested in an afternoon. Ask people about my three prompting groups (no idea, can’t prompt it, can prompt it). They came from my own reasoning.' }
      ]
    }
  },
  journey: {
    name: 'My time at Takshila',
    heading: 'Great people, great learning, and a fun day every month',
    photos: [
      { id: 'team', alt: 'The Takshila team on a video call for team fun day, with a “Hi Takshila” slide' },
      { id: 'call', alt: 'A video call with Sisanda Bulose from the Takshila team, both of us smiling' }
    ]
  }
};
