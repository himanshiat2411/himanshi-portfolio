// All copy for the Takshila case study (/work/takshila), in page order. Edit text here. The page is
// put together in src/pages/Takshila.jsx, and its figures are in src/components/takshila/.
// It is one story: what Takshila is, what we found out, the four worries that came out of it, three decisions
// that answer them, and what is live. Each fact is told once, in the chapter it belongs to.
// What shows on the page is a few words at a time. `more` holds what the picture can't say: it sits in a closed
// row under the part it belongs to. `back` is what is on the other side of a tag that turns over, and `hint`
// says what there is to press. **Double stars** mark the few words a skimming reader should catch.
// A \u2060 after a dash keeps a range like 10–12 on one line.

export const HERO = {
  title: 'Takshila',
  headline: 'Helping people trust a piece of jewelry they can’t touch yet',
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
  actions: [{ label: 'See the three decisions', to: '#decisions' }],
  alt: 'The new Takshila product page for a ring, with the Design Studio in front of it asking what the piece is marking',
  // The whole story, for someone who reads nothing else.
  story: [
    { label: 'The problem', text: 'Custom jewelry is hard to describe, and risky to buy online' },
    { label: 'What people told us', text: 'Will the AI get me? Will it arrive on time? Can I return it?' },
    { label: 'What I did', text: 'An AI that asks first, a Christmas home page, a shorter checkout' },
    { label: 'The result', text: 'Two PRDs, and new pages live on takshila.co. Not measured yet' }
  ],
  numbers: [
    { value: '5–\u20606 clicks', name: 'to check out, down from 10–\u206012' },
    { value: '15 interviews', name: '5 of them led by me' },
    { value: '11 flows', name: 'audited, home to checkout' },
    { value: '2 PRDs', name: 'for the next version' }
  ]
};

// The bar that follows the reader down the page. Each id is a chapter below. title: the longer name on the
// chapter itself, when it wouldn't fit in the bar.
export const CHAPTERS = [
  { id: 'product', label: 'About Takshila' },
  { id: 'research', label: 'Research' },
  { id: 'competitors', label: 'Competitors' },
  { id: 'problem', label: 'The problem' },
  { id: 'design-studio', label: 'Design Studio' },
  { id: 'christmas', label: 'Christmas', title: 'Christmas home page' },
  { id: 'buying', label: 'Checkout', title: 'Product page and checkout' },
  { id: 'redesign', label: 'Redesign' },
  { id: 'outcome', label: 'Outcome' },
  { id: 'success-metrics', label: 'Success metrics' },
  { id: 'looking-back', label: 'Looking back' }
];

/* ---------- 1. About Takshila ---------- */

export const PRODUCT = {
  heading: 'A marketplace for jewelry that doesn’t exist yet',
  first: { name: 'Who it’s for', heading: 'One piece passes through three pairs of hands' },
  ask: 'Who has the piece',
  hint: 'Drag the gold dot, here and all the way down the page',
  people: [
    { id: 'customer', title: 'Customers', text: 'Co-design a piece and own it', alt: 'A customer prompting the AI for a gold leaf pendant' },
    { id: 'designer', title: 'Designers', text: 'Earn on every sale', alt: 'A designer sketching the leaf pendant' },
    { id: 'artisan', title: 'Artisans', text: 'Make each piece by hand', alt: 'An artisan making the pendant by hand at the bench' }
  ],
  parts: {
    name: 'What’s in it',
    heading: 'The three parts of Takshila',
    screens: [
      { id: 'studio', name: 'Design Studio', text: 'Describe a piece, and AI designs it', alt: 'The Takshila Design Studio prompt screen' },
      { id: 'community', name: 'Community', text: 'Share moments, follow makers, join challenges', alt: 'The Takshila Community page' },
      { id: 'profile', name: 'Profile', text: 'A designer’s collections, followers and story', alt: 'A Takshila designer profile' }
    ]
  },
  stakeholders: {
    name: 'Everyone around it',
    heading: 'Twelve more groups help the people in the middle',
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
  }
};

/* ---------- 2. Research ---------- */

export const RESEARCH = {
  heading: 'There was no playbook to copy, so we asked people first',
  first: {
    name: 'Questions and methods',
    heading: 'Three things we didn’t know, and what we did to find out'
  },
  questions: [
    { name: 'Who buys custom luxury online, and why?', key: 'Who buys', back: 'Takshila was new, so we had no data of our own and nobody to benchmark against.' },
    { name: 'What stops them?', key: 'stops', back: 'Custom jewelry is costly and can’t be returned like a T-shirt. We needed to know where trust breaks.' },
    { name: 'How do people work with AI and designers?', key: 'with AI', back: 'The Design Studio was the core of the product, and we had only assumed people could prompt.' }
  ],
  hint: 'Turn one over to see why we asked',
  why: 'Why we asked',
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
    income: 'Household income',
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
      label: 'What we screened for, and what the five buyers buy',
      text: ['Talking to “anyone who buys jewelry” would have told us little. We built a screener on 14 criteria to find US buyers who could actually afford and judge a luxury custom piece, plus the designers and artisans on the other side.'],
      items: [
        { name: 'The screener', text: 'Household income and luxury spend in the last 12 months. Where they buy luxury today, and how they research. How often they shop online, and how they feel about AI. Interest in customising, and in knowing the maker. Gifting habits: how often, for whom, what budget. Hard exclusions, like anyone below the price point or working in the industry.' },
        { name: 'What they buy', text: 'Collectors buy fine jewelry and furniture. Gifters buy jewelry, fashion and fragrance. Home Curators buy furniture and décor. Design Explorers want to make things, so the AI Studio suits them best.' }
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
      { id: 'gazi', name: 'Ghazanfar', alt: 'Google Meet interview with Ghazanfar, led by Himanshi Meena' },
      { id: 'jessica', name: 'Jessica', alt: 'Google Meet interview with Jessica, led by Himanshi Meena' },
      { id: 'amanda', name: 'Amanda', alt: 'Google Meet interview with Amanda, led by Himanshi Meena' }
    ],
    note: 'Faces are blurred for privacy',
    more: {
      label: 'How these interviews work',
      text: ['Jobs-To-Be-Done (JTBD) interviews, 60 minutes each over Google Meet, with people from around the globe. They leave out features, and ask what someone is trying to get done and what gets in the way.']
    }
  },
  board: {
    name: 'Interview boards',
    heading: 'Every call became one board, and some lines stuck',
    alt: 'FigJam board for one interviewee: shopping behaviour, decision factors, pain points, customisation, AI tools and gifting, with six quotes',
    // The whole board first, and then two lines on it.
    items: [
      { name: 'One person’s board', text: 'Name hidden' },
      { name: '“AI is like the dumb kid trying to become the smart kid.”' },
      { name: '“I don’t care about speed as much as I do about accuracy.”' }
    ],
    more: {
      label: 'What goes on a board',
      text: ['After every call, the interviewer turned their notes into one FigJam board, from shopping habits and pain points to AI and gifting.']
    }
  },
  themes: {
    name: 'Themes',
    heading: 'The notes fell into nine themes, across customers, sellers and artisans',
    switch: { label: 'Group the notes by theme', words: ['As we wrote them', 'Grouped'] },
    notes: ['Budget and checkout', 'Trust', 'Customising', 'Gifting', 'Returns', 'Delivery', 'Working with designers', 'How AI behaves', 'Buying intent'],
    clusters: [
      { id: 'budget', caption: 'The notes on budget and checkout', alt: 'Affinity cluster on budget and checkout, with sticky notes from interviews' },
      { id: 'trust', caption: 'The notes on trust', alt: 'Affinity cluster on trust behaviour, with sticky notes from interviews' }
    ],
    more: {
      label: 'How we grouped them',
      text: ['We put every observation from the 15 conversations on a sticky note in FigJam, then grouped them until themes appeared.']
    }
  },
  jobs: {
    name: 'Jobs to be done',
    heading: 'The themes became 29 jobs. Here are three',
    // Each job is one sentence: When I’m …, I want …, so …
    head: ['When I’m', 'I want', 'so'],
    items: [
      { name: 'Functional', parts: ['customising a piece', 'a guide that gets my idea', 'it’s close to what I imagined'] },
      { name: 'Emotional', parts: ['buying something valuable', 'proof that it’s genuine', 'I trust the seller'] },
      { name: 'Social', parts: ['deciding what to buy', 'to see what’s trending', 'my choice feels right'] }
    ],
    mapAlt: 'Full FigJam map of job statements, each with the sticky notes that support it',
    mapCaption: 'All 29, each above the sticky notes that support it',
    more: {
      label: 'How a job is written, and four more in full',
      text: ['Each cluster became a job statement: When [situation], I want [motivation], so I can [outcome]. It kept us on what people want to get done, before any feature.'],
      items: [
        { name: 'Ready to buy', text: 'When I’m ready to buy, I want to know the full cost upfront, so extra charges don’t make me reconsider.' },
        { name: 'Ordering for an occasion', text: 'When I order a piece for an occasion, I want a clear delivery date and early notice of delays, so it arrives when it matters.' },
        { name: 'Sharing my idea', text: 'When sharing my idea with a designer, I want to feel heard, so I feel like a collaborator, not just giving instructions.' },
        { name: 'Gifting someone I love', text: 'When gifting someone I love, I want something handmade or custom, so they feel truly special and valued.' }
      ]
    }
  }
};

/* ---------- 3. Competitors ---------- */

export const COMPETITORS = {
  heading: 'Then we studied ten competitors, and what they all miss',
  first: {
    name: 'Who we compared',
    heading: 'Everywhere our buyer might go instead',
    more: {
      label: 'How we picked them',
      text: ['We picked them by who our buyer would otherwise use, even if they don’t sell jewelry. The middle group wins on a pattern we need, like social selling, AR try-on or authentication.']
    }
  },
  tiers: [
    { tier: 'Direct', text: 'Sell custom or handmade jewelry', names: ['Etsy', 'Brilliant Earth', 'CustomMade', 'Arcade.ai'] },
    { tier: 'Category', text: 'Do one thing we need, very well', names: ['Depop', 'With Clarity', 'StockX'] },
    { tier: 'Tool layer', text: 'Give sellers the tools instead', names: ['Shopify', 'Thyne.ai', 'Tashvi.ai'] }
  ],
  threats: {
    name: 'Threats',
    heading: 'How close the nearest six come',
    caption: 'The closer to the centre, the bigger the threat',
    near: 'The closer to Takshila, the bigger the threat',
    // Where each one sits is in src/components/takshila/ThreatMap.jsx. note: one string for each line.
    items: [
      { id: 'arcade', name: 'Arcade', circle: ['Arcade'], threat: 5, note: ['Closest rival. AI-powered', 'design-\u2060your-\u2060own products,', '800K+ designs created'] },
      { id: 'etsy', name: 'Etsy', circle: ['Etsy'], threat: 4, note: ['Huge brand and SEO reach,', 'but it’s a listing site with', 'no co-creation network'] },
      { id: 'brilliant', name: 'Brilliant Earth', circle: ['Brilliant', 'Earth'], threat: 3, note: ['Premium jewelry, showrooms,', 'but no peer-to-peer or', 'co-creation model'] },
      { id: 'depop', name: 'Depop', circle: ['Depop'], threat: 3, note: ['Strong peer-to-peer social', 'pull with Gen Z, but resale', 'only, with no creation'] },
      { id: 'clarity', name: 'With Clarity', circle: ['With', 'Clarity'], threat: 2, note: ['Custom jewelry retailer, but', 'no creator community or', 'provenance story'] },
      { id: 'stockx', name: 'StockX and Grailed', circle: ['StockX,', 'Grailed'], threat: 1, note: ['Fashion resale markets.', 'No direct overlap with', 'Takshila'] }
    ]
  },
  lenses: {
    name: 'How we compared them',
    heading: 'Eight lenses on every one. This is Etsy',
    // Drawn by kind: a score out of 5, a big figure, a bar (n of `of`), or things it lacks. how: how we measured it.
    how: 'How we measured it',
    tiles: [
      { name: 'Threat to us', score: 4, how: 'Scored 1–5' },
      { name: 'What we can learn', score: 2, how: 'Scored 1–5' },
      {
        name: 'How it feels to buy',
        figure: '12 of 30',
        bar: [12, 30],
        how: 'Six feelings, 1–5 each. Etsy was lowest on anticipation, authorship and permanence.'
      },
      { name: 'Business model', figure: '6.5%', text: 'fee on every sale' },
      { name: 'Scale', figure: '$2.7B', text: 'revenue, about 90M buyers' },
      {
        name: 'UX audit',
        figure: '3–\u20604 steps',
        text: 'to check out',
        how: '11 areas, onboarding to post-purchase. Etsy’s checkout is fast, but there is no maker story after it.'
      },
      { name: 'Features', lacks: ['AI design tool', 'Named artisan'], how: '21 of them, each present, partial or absent' },
      { name: 'Complaints', text: 'Buyers doubt it’s really handmade', how: 'From reviews and forums' }
    ]
  },
  sheets: {
    heading: 'The spreadsheet behind it. Open any sheet to read it in full',
    items: [
      { id: 'features', name: 'Features', text: '21, across 10 competitors' },
      { id: 'competitors', name: 'Competitors', text: 'Strengths, gaps, our response' },
      { id: 'feelings', name: 'Feelings', text: 'Six, scored 1–5' },
      { id: 'opportunities', name: 'Opportunities', text: 'Build, match, later, ignore' }
    ]
  },
  matrix: {
    name: 'Features',
    heading: 'Two things are missing everywhere, and two more almost everywhere',
    words: { Y: 'Has it', P: 'Partly', N: 'Doesn’t' },
    switch: { label: 'Show all nine features', words: ['The four gaps', 'All nine features'] },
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
    gap: 'This gap became our pitch'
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
  }
};

/* ---------- 4. The problem ---------- */

// Where the research ends and the design starts. The four worries come back at the start of the decisions
// that answer them.
export const PROBLEM = {
  heading: 'Our real job was lowering anxiety',
  forces: {
    name: 'What holds people back',
    heading: 'People are drawn in, then four worries stop them',
    towards: [
      { name: 'Push', items: ['Photos don’t match', 'Fake reviews', 'Too many options'] },
      { name: 'Pull', items: ['One of a kind', 'Made for a big moment'] }
    ],
    // to: the part of the page that answers the worry, and answer is its name.
    back: [
      { name: 'Habit', items: ['Ready-made is familiar', 'Big buys happen in stores'] },
      {
        name: 'Anxiety',
        items: [
          { text: 'Will the AI get me?', to: 'design-studio', answer: 'Design Studio' },
          { text: 'Can’t touch it', to: 'product-page', answer: 'Product page' },
          { text: 'Will it arrive on time?', to: 'product-page', answer: 'Product page' },
          { text: 'Can I return it?', to: 'product-page', answer: 'Product page' }
        ],
        focus: true
      }
    ],
    from: 'What they do today',
    to: 'Takshila',
    hint: 'Press a worry to take it off',
    done: 'Without the worries, it leans to Takshila',
    more: {
      label: 'How to read the four forces',
      text: ['People only switch to something new when the push away from today and the pull of the new thing beat their habits and their anxiety. So taking away a worry does more than adding a feature.']
    }
  },
  audit: {
    name: 'The audit',
    heading: 'Then I went through 11 flows on our own site. Four places needed fixing',
    items: [
      { name: 'Home page', flag: 'Nothing for gift buyers' },
      { name: 'Discovery feed', flag: 'No place to shop' },
      { name: 'Product page', flag: 'Too much in the way' },
      { name: 'Cart' },
      { name: 'Checkout', flag: '10–\u206012 clicks' }
    ]
  },
  principles: {
    name: 'Design principles',
    heading: 'Six rules for every decision that follows',
    items: [
      { name: 'Jakob’s law', text: 'Use patterns people know', back: 'People expect a site to work like the others they use.' },
      { name: 'Hick’s law', text: 'Show less, reveal more later', back: 'The more options people see, the longer they take to choose.' },
      { name: 'Recognition over recall', text: 'Pick an answer, don’t write one', back: 'Choosing an answer is easier than facing a blank prompt.' },
      { name: 'IKEA effect', text: 'Let people help make it', back: 'People value what they help make.' },
      {
        name: 'Peak-end rule',
        text: 'Care about the best moment and the last',
        back: 'People remember the best moment and the last one, so we nudge them to keep exploring.'
      },
      { name: 'Proof over promise', text: 'Back every claim with something visible', back: 'People trust what they can see for themselves.' }
    ],
    hint: 'Turn one over to see what people do'
  },
  decisions: {
    name: 'Three decisions',
    heading: 'So these are the three I focused on',
    // text: what I did there, in one line.
    projects: [
      { id: 'studio', to: 'design-studio', title: 'Design Studio', text: 'I designed an AI that asks a few questions before it draws' },
      { id: 'christmas', to: 'christmas', title: 'Christmas home page', text: 'I turned holiday shopping research into a page for gift buyers' },
      { id: 'buying', to: 'buying', title: 'Product page and checkout', text: 'I cleared the product page, and halved the clicks to check out' }
    ]
  }
};

/* ---------- 5. Decision: Design Studio ---------- */

// The three decisions are told the same way: what we found, what I decided, and the versions in order.
// A spot is the part of the screen that is lit up: [x, y, width, height] in the picture's own pixels.
// near: the part phones show.
export const STUDIO = {
  heading: 'For the worry “Will the AI get me?”',
  text: ['It’s part of Project North Star, a full rebuild. I wrote the PRD, the document the team builds from, and mapped its flows and information architecture.'],
  research: {
    name: 'What we found',
    heading: 'People had the idea, but not the words for it',
    focusLabel: 'We design for them',
    users: [
      { id: 'none', title: 'No idea yet', alt: 'Someone at a laptop surrounded by question marks, with no idea yet' },
      { id: 'stuck', title: 'Has an idea, can’t prompt it', alt: 'Someone picturing a pendant but unable to put it into words', focus: true },
      { id: 'expert', title: 'Has an idea, prompts it well', alt: 'Someone describing a pendant in detail and getting matching designs' }
    ],
    facts: [
      { found: '“You cannot replicate exactly what’s in your brain to somebody.”', source: 'Interviews' },
      { found: 'People settle for the first picture an AI shows them', source: 'Papers on design fixation' },
      { found: '“The abundance of choice is definitely an issue.”', source: 'Interviews' }
    ],
    more: {
      label: 'What the papers say',
      items: [
        { name: 'The first picture sticks', text: 'Seeing an AI image locks people’s thinking to it. It hurts most those who know what they want but can’t put it into words (Wadinambiarachchi).' },
        { name: 'Questions help', text: 'Asking questions before drawing gets closer results (Wen, Adaptive Prompt Elicitation).' },
        { name: 'Too much choice', text: 'It raises regret and delays decisions (Chernev et al. meta-analysis; Schwartz).' }
      ]
    }
  },
  options: {
    name: 'How many to show',
    heading: 'I wrote a guess before each big decision. This one is why it shows three',
    alt: 'Our research paper tracker: each paper’s authors, title, audience, objective, methodology and outcome',
    caption: 'A few of the 15 papers I read, from our tracker',
    guess: {
      label: 'My guess about showing many designs:',
      text: 'shown four, they picture a fifth. AI can’t make that one, so they leave less happy',
      fifth: 'they picture a fifth'
    },
    chosen: 'My pick',
    counts: [
      { n: 1, name: 'One', text: 'isn’t a choice' },
      { n: 2, name: 'Two', text: 'feels like a test' },
      { n: 3, name: 'Three', text: 'shows a range', chosen: true },
      { n: 4, name: 'Four or more', text: 'turns into browsing' }
    ],
    directions: ['Timeless', 'Modern', 'Signature'],
    more: {
      label: 'The guess in full',
      text: ['Show many AI designs and people stop choosing one. They start building an imaginary fifth from parts of each, which today’s AI can’t make, so they end up less satisfied.']
    }
  },
  stage: {
    name: 'What I decided',
    heading: 'Four rules in the PRD, and the screens they became',
    items: [
      {
        title: 'Ask before you draw',
        text: 'Three quick questions, answered with a tap',
        why: 'People judge a design against their own idea, so we need to hear the idea first.',
        cost: 'One extra step. A complete prompt skips it.',
        pic: 'studio/ask',
        spot: [136, 158, 344, 556],
        near: [0, 130, 720, 610],
        alt: 'The Design Studio asking what to make, what feeling it should have and which stone'
      },
      {
        title: 'Three, never one',
        text: 'Timeless, Modern and Signature',
        why: 'Enough to compare, few enough to choose.',
        cost: 'A vague prompt can still miss three times.',
        pic: 'studio/three',
        spot: [530, 158, 886, 482],
        near: [500, 60, 940, 620],
        alt: 'Three directions for a pair of earrings, side by side'
      },
      {
        title: 'Nothing gets lost',
        text: 'Each change becomes a new version',
        why: 'So people can change their mind and go back to any version.',
        pic: 'studio/refine',
        spot: [526, 780, 156, 108],
        near: [500, 330, 760, 570],
        alt: 'A pair of earrings in the Studio, with version one and version two under the picture'
      },
      {
        title: 'The price, line by line',
        text: 'It follows the materials, not the picture',
        why: 'People want the full cost before they decide to buy.',
        pic: 'studio/price',
        spot: [1004, 306, 416, 366],
        near: [860, 180, 580, 520],
        alt: 'The price breakdown: stone, metal, crafting and the designer’s share'
      }
    ]
  },
  flow: {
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
    example: 'The first four steps, for one bracelet',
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
    ]
  },
  // Every version on this page is a real one from the design files. The ring around what changed is set in
  // src/pages/Takshila.jsx, by id.
  versions: {
    name: 'Four versions',
    heading: 'What we chose first, and what came after',
    last: 'Final',
    items: [
      { id: 'iterations/studio-1', name: 'Five-step form', text: 'A blank prompt, and words to click' },
      { id: 'iterations/studio-2', name: 'Three steps', text: 'Photos replace the words' },
      { id: 'iterations/studio-3', name: 'Prompt first', text: 'The prompt leads, with examples to start from' },
      { id: 'iterations/studio-4', name: 'Questions first', text: 'It asks three things before it draws' }
    ]
  }
};

/* ---------- 6. Decision: Christmas home page ---------- */

// The findings are from public studies. Each source is named beside it.
export const CHRISTMAS = {
  heading: 'For gift buyers, who had nowhere to start',
  research: {
    name: 'What we found',
    heading: 'I read how people shop for the holidays before I drew anything',
    // led: the decision a fact led to, counting from 0.
    facts: [
      { id: 'december', led: 0, figure: 'December', found: 'is when most people propose', source: 'The Knot' },
      { id: 'carousels', led: 0, figure: '46%', found: 'of carousels are hard to use', source: 'Baymard Institute' },
      { id: 'countdowns', led: 2, figure: 'Countdowns', found: 'make people frustrated and doubtful', source: 'Tuncer and others, 2023' },
      { id: 'links', led: 1, figure: 'Specific links', found: 'work better than “shop all” for gifts', source: 'Contentsquare' },
      { id: 'stones', led: 3, figure: '61%', found: 'of engagement rings have a lab-\u2060grown stone. Round and oval lead', source: 'The Knot' }
    ],
    more: {
      label: 'What else I read, and what was wrong with the page before',
      items: [
        { name: 'No message for the season', text: 'Nothing on the home page said it was gift time. Half of US holiday shoppers (51.9%) start before November (NRF and Bankrate, 2025).' },
        { name: 'A narrow page', text: 'A narrow home page makes people think a shop sells less than it does (Baymard).' },
        { name: 'Deadlines', text: 'A date tied to a real holiday works better than an invented one (Journal of Marketing Research, 2023).' },
        { name: 'Rings take time', text: '54% of couples take one to four months to choose, and 79% of the people who wear the ring helped pick it (The Knot).' }
      ]
    }
  },
  stage: {
    name: 'What I decided',
    heading: 'Take away doubt, don’t add pressure',
    items: [
      {
        title: 'Two doors, not one',
        text: 'One still picture, then gifts or engagement rings',
        why: 'People come in December for two reasons, a gift or a proposal. The old page had one button, for designing a piece.',
        cost: 'Designing your own piece moves one step down.',
        pic: 'live/hero',
        view: [285, 400, 870, 560],
        spot: [440, 836, 562, 84],
        near: [276, 590, 888, 370],
        alt: 'The live Christmas home page, with one button for gifts and one for engagement rings'
      },
      {
        title: 'Gifts by person',
        text: 'For her, for him, for yourself, for the couple',
        why: 'People know who the gift is for long before they know what it is.',
        pic: 'live/gifts',
        view: [420, 90, 1020, 680],
        spot: [966, 144, 444, 62],
        near: [760, 100, 680, 480],
        alt: 'The gift section, with a tab for each person'
      },
      {
        title: 'One honest date',
        text: 'When to order, so it arrives in time',
        why: 'Each piece is made by hand, so a real date takes away more doubt than a ticking clock.',
        cost: 'It has to be changed for every holiday.',
        pic: 'live/date',
        view: [80, 380, 870, 580],
        spot: [374, 784, 502, 48],
        near: [80, 660, 840, 230],
        alt: 'The line under the lookbook that says when to order and when to approve the design'
      },
      {
        title: 'Rings by shape',
        text: 'Ten shapes, each one a tap',
        why: 'Couples take months to choose. A shape is an easy place to start.',
        pic: 'live/shapes',
        view: [0, 90, 1300, 867],
        spot: [46, 238, 1206, 68],
        near: [8, 100, 720, 480],
        alt: 'The engagement ring section, with a row of ten stone shapes'
      }
    ]
  },
  versions: {
    name: 'Four versions',
    heading: 'From a catalogue to a page for the season',
    last: 'Live',
    items: [
      { id: 'iterations/home-1', name: 'Every category', text: 'Jewelry next to chairs, vases and masks' },
      { id: 'iterations/home-2', name: 'One bold line', text: 'A clear promise and big blocks of colour' },
      { id: 'iterations/home-3', name: 'Start here', text: 'You describe a piece right on the home page' },
      { id: 'live/hero', name: 'Christmas first', text: 'The whole first screen is for the season' }
    ]
  },
  seasons: {
    name: 'One section, three seasons',
    heading: 'One slot changes with each holiday, so the rest of the page can stay',
    items: [
      { pic: 'iterations/home-4', name: 'Halloween', text: 'Where the idea started', alt: 'The Halloween section, Treats, not tricks, with four autumn pieces' },
      { pic: 'home-christmas', name: 'Christmas', text: 'The same slot became a lookbook', alt: 'The design for Shop the Christmas Look, with five photos and a dot on each piece' },
      { pic: 'live/look', name: 'Valentine’s', text: 'Live now. Each photo names the piece and its price', alt: 'The live section, now called Shop the Valentine’s Look' }
    ]
  },
  tries: {
    name: 'Seven tries',
    heading: 'I drew the engagement rings seven ways before picking one',
    items: ['Centred', 'Split', 'Three large', 'One hero', 'Arches', 'On plum', 'By shape'],
    picked: 'By shape',
    note: 'It’s on the live home page'
  }
};

/* ---------- 7. Decision: product page and checkout ---------- */

export const BUYING = {
  heading: 'For the other three worries: touch, delivery and returns',
  research: {
    name: 'What we found',
    heading: 'Too much to choose, and too little to see',
    facts: [
      { figure: 'No shop', found: 'People bought from inside the community feed', source: 'My audit' },
      { figure: '1 photo', found: 'of a ring they can’t touch', source: 'My audit' },
      { figure: '3 pickers', found: 'to choose one metal', source: 'My audit' },
      { figure: '3–\u20605 weeks', found: 'of crafting, and no arrival date', source: 'The old product page' }
    ]
  },
  shop: {
    name: 'Shop page',
    heading: 'Shopping gets a place of its own',
    alt: 'The new Takshila Shop page: a festive hero, shop by category, filters and a grid of pieces to customise',
    // What each place is for, and the one thing that moved from the first to the second.
    split: {
      label: 'Show it as it is now',
      words: ['Before', 'Now'],
      places: [
        { name: 'Community', items: ['Browse', 'Follow'] },
        { name: 'Shop', items: [] }
      ],
      moves: 'Buy'
    },
    more: {
      label: 'Why I pushed for it',
      text: ['I pushed for it before the festive season, so the platform could drive sales and not just engagement. Two tasks on one screen compete for the same attention (cognitive load), so browsing and buying each get a place.']
    }
  },
  product: {
    name: 'Product page',
    heading: 'Five changes to the page for one ring',
    items: [
      {
        title: 'Metal in one row',
        text: 'Three pickers became one',
        why: 'It is one decision, so it gets one place.',
        cost: 'Rare combinations aren’t shown up front.',
        pic: 'product-page-new',
        view: [0, 0, 1440, 900],
        spot: [812, 404, 570, 268],
        near: [780, 60, 660, 640],
        was: { pic: 'product-page-old', box: [715, 690, 600, 250], alt: 'The old page, with separate pickers for metal, type and karat' },
        alt: 'The new product page, with metal, colour and karat together'
      },
      {
        title: 'No reviews, for now',
        text: 'Certified stones and free returns carry the trust',
        why: 'A new brand has no reviews yet, and an empty block hurts trust more than none.',
        cost: 'No word from other buyers yet.',
        pic: 'product-page-new',
        view: [0, 0, 1440, 900],
        spot: [812, 128, 570, 260],
        near: [780, 60, 660, 640],
        was: { pic: 'product-page-old', box: [60, 1830, 1340, 520], alt: 'The old page, with four copies of the same placeholder review' },
        alt: 'The top of the new product page, with the name and price and no reviews'
      },
      {
        title: 'Delivery on the page',
        text: 'Type a pincode, see the date',
        why: 'These pieces are for occasions, so they have to arrive before the day.',
        cost: 'A slightly longer page.',
        pic: 'product-page-new',
        view: [0, 1000, 1440, 900],
        spot: [812, 1382, 570, 132],
        near: [780, 1330, 660, 480],
        was: { pic: 'product-page-old', box: [1050, 1560, 350, 190], alt: 'The old page, which only said 3 to 5 week crafting' },
        alt: 'The delivery check on the new product page, with an arrival date'
      },
      {
        title: 'Every view of the piece',
        text: 'One photo became a gallery',
        why: 'People can’t touch jewelry online, so they need to see all of it.',
        cost: 'More photos to take for every piece.',
        pic: 'product-page-new',
        view: [0, 800, 1440, 900],
        spot: [64, 880, 736, 790],
        near: [30, 860, 800, 830],
        was: { pic: 'product-page-old', box: [60, 190, 680, 700], alt: 'The old page, with a single photo of the ring' },
        alt: 'Four more photos of the ring, two of them on a hand'
      },
      {
        title: 'Made for you',
        text: 'Sets built around the ring, like The Proposal Set',
        why: 'It helps people finish the look, and it grows the order.',
        cost: '“You might also like” moves further down.',
        pic: 'product-page-new',
        view: [0, 1980, 1440, 900],
        spot: [54, 2110, 1332, 600],
        near: [40, 2110, 900, 620],
        alt: 'Three sets built around the ring, each with one price'
      }
    ],
    more: {
      label: 'The rule behind it',
      text: ['Of two pages that do the same job, the one with fewer parts is easier to use (Occam’s razor). So I took out every extra step and detail the page didn’t need.']
    }
  },
  versions: {
    name: 'Four versions',
    heading: 'From closed menus to the piece itself',
    last: 'Final',
    items: [
      { id: 'iterations/page-1', name: 'All tucked away', text: 'A small photo and four closed menus' },
      { id: 'product-page-old', name: 'All open', text: 'Ten controls at the same time' },
      { id: 'iterations/page-3', name: 'Grouped', text: 'Short rows, with the stone details folded' },
      { id: 'product-page-new', name: 'The piece first', text: 'Five photos, with the price at the top' }
    ]
  },
  checkout: {
    name: 'Checkout',
    heading: 'Guest checkout, in half the clicks',
    rows: [
      { label: 'Before', value: '10–\u206012 clicks', clicks: 12, sure: 10 },
      { label: 'After', value: '5–\u20606 clicks', clicks: 6, sure: 5, after: true }
    ],
    race: { start: 'Click through both', next: 'Click again', late: 'The new one is done. Keep clicking' },
    decision: {
      before: 'Sign up first, then pay',
      now: 'A one-time code and Apple Pay',
      why: 'A forced sign-up loses buyers',
      cost: 'Fewer accounts, so guests are harder to bring back',
      law: 'Jakob’s law, Tesler’s law'
    },
    more: {
      label: 'Why these two',
      text: ['Customers had to sign up, and there was no familiar way to pay. A one-time code and Apple Pay are ways people already know. Some effort can’t be removed, only moved, and here the product carries it (Tesler’s law).']
    },
    screens: [
      { pic: 'checkout-old', name: 'The old checkout', text: 'The address twice, and seven lines of cost', alt: 'The old checkout: one long form with the address asked twice' },
      { pic: 'bag', name: 'The new bag that leads to it', text: 'What you picked, one total, and what’s free', alt: 'The new bag, with three pieces, a subtotal and one checkout button' }
    ],
    note: 'Guest checkout is designed, not live yet'
  }
};

/* ---------- 8. Redesign ---------- */

export const REDESIGN = {
  heading: 'Then the rest of the site had to match',
  first: {
    name: 'Before and after',
    heading: 'Six more screens, simpler and easier to use',
    more: {
      label: 'Two ideas behind them',
      items: [
        { name: 'Visibility of system status', text: 'People worry less when they can see what is happening, so an order shows its steps, its dates and its maker.' },
        { name: 'Aesthetic-usability effect', text: 'People see a good-looking product as easier to use.' }
      ]
    }
  },
  words: ['Before', 'Now'],
  screens: [
    { id: 'orders', name: 'My Orders', text: 'The piece, its maker, its status, the next step' },
    { id: 'tracking', name: 'Order tracking', text: 'One line of steps with dates, today’s in gold' },
    { id: 'edit', name: 'Edit product', text: 'One page, in clear groups' },
    { id: 'community', name: 'Community', text: 'From a grid of products to makers, stories and challenges' },
    { id: 'profile', name: 'Profile', text: 'The maker first, then their feed, store and salon' },
    { id: 'material', name: 'Material selection', text: 'Metal, size, stone and price on one page' }
  ],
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
      text: ['It suits discovery, but hurts recall (Campbell et al.; NN/g, Loranger). People also remember how a visit ended, so this one ends on a choice.']
    }
  },
  process: {
    name: 'How it really went',
    heading: 'Five stages, and three loops back',
    stages: [
      { name: 'Discover', text: 'Research plan, screener, interviews, competitors' },
      { name: 'Define', text: 'Affinity map, JTBD statements, the four forces' },
      { name: 'Ideate', text: 'FigJam ideation, design principles, research papers' },
      { name: 'Design', text: 'Flows and information architecture, wireframes, then high fidelity' },
      { name: 'Review and build', text: 'Team reviews, dev handoff, checks on the live site' }
    ],
    // from and to count the stages from 0. In the order of the words about them, below.
    loops: [
      { from: 2, to: 0 },
      { from: 3, to: 3 },
      { from: 4, to: 3 }
    ],
    more: {
      label: 'Where it looped back, and why',
      items: [
        { name: 'Back to research', text: 'The Design Studio questions sent us back to papers and a written guess before we settled on three options.' },
        { name: 'Rounds inside design', text: 'Most screens took two or three, and the main ones took four. The first was structure: what goes where, and why. The second came after team pushback, like splitting the Studio into two paths, or the Profile shell.' },
        { name: 'Back from the build', text: 'Only where the build didn’t match the design, like Orders.' }
      ]
    }
  },
  build: {
    name: 'Developer handoff',
    heading: 'On Orders the build didn’t match, so I asked for a weekly sync',
    labels: { designed: 'Designed', built: 'Built' },
    // Drawn by id in src/components/takshila/figures.jsx.
    gaps: [
      { id: 'font', name: 'Font', act: 'Fix the font' },
      { id: 'colour', name: 'Colour', act: 'Fix the colour' },
      { id: 'size', name: 'Size', act: 'Fix the size' }
    ],
    note: 'Redrawn to show the kind of gaps I found on Orders',
    sync: { name: 'Every week, with the tech team', items: ['What’s still open', 'What wasn’t clear', 'What tech can’t do'] },
    more: {
      label: 'How I caught it',
      text: ['I inspected the live site myself. The colours and sizes on the order journey were off, and the font wasn’t the one in our design system. A mismatch that small still changes how the whole brand reads. It’s fixed now, in the right font and colours.']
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

/* ---------- 9. Outcome ---------- */

// Photographed on the real site in December 2026.
export const OUTCOME = {
  heading: 'The home page, the Shop and the product page are live',
  note: 'On takshila.co, December 2026',
  link: { to: 'https://takshila.co/', label: 'Open takshila.co' },
  items: [
    { pic: 'live/shop', name: 'Shop', text: 'Dressed for the holidays', alt: 'The live Shop page: A gift that’s never been made before' },
    { pic: 'live/product', name: 'Product page', text: 'The price on the first screen', alt: 'The live product page of the Ruby Heart Ring' },
    { pic: 'live/delivery', name: 'Delivery check', text: 'Right above Buy now', alt: 'The live product page further down, with the delivery check' },
    { pic: 'live/categories', name: 'Home page, categories', text: 'Rings, earrings, necklaces', alt: 'The live category row on the home page' },
    { pic: 'live/describe', name: 'Home page, describe a piece', text: 'The Studio’s first question', alt: 'The live home page, with a box to describe a piece and three examples to start from' },
    { pic: 'live/studio', name: 'Design Studio', text: 'People sign in, so their designs are saved', alt: 'The live Design Studio page, asking people to log in or sign up' }
  ]
};

/* ---------- 10. Success metrics ---------- */

export const METRICS = {
  heading: 'It’s too early for numbers. These are the six I’d watch first',
  // way: where it should go, up or down.
  ways: { up: 'Should go up', down: 'Should go down' },
  hint: 'Turn one over to see how I’d measure it',
  items: [
    {
      way: 'up',
      name: 'Checkout conversion',
      text: 'Does the shorter checkout sell more?',
      back: 'Share of carts that become paid orders. Tests the shorter 5–\u20606 click checkout and guest checkout, and drives festive-season revenue.'
    },
    {
      way: 'down',
      name: 'Drop-off at each step',
      text: 'Which step should I fix next?',
      back: 'Where people leave, from cart to payment. Shows which step to fix next, instead of guessing.'
    },
    {
      way: 'up',
      name: 'Guests who sign up later',
      text: 'Does guest checkout lose people?',
      back: 'Guests who create an account after their first order. Checks the trade-off of guest checkout: is it harder to bring guests back?'
    },
    {
      way: 'down',
      name: 'Versions per design',
      text: 'Did the questions catch the idea?',
      back: 'How many versions people generate before they settle on one, and which version they choose. Fewer rounds means the questions up front captured their idea, instead of people regenerating until it looks close.'
    },
    {
      way: 'up',
      name: 'First-set checkouts',
      text: 'Was asking first worth it?',
      back: 'Share of Studio sessions where people pick a design from the first set and go on to checkout. The clearest test of asking before generating: did the questions get it right the first time?'
    },
    {
      way: 'down',
      name: '“Where is my order?”',
      text: 'Did showing the date calm people?',
      back: 'Support questions about delivery, per 100 orders. Tests whether delivery dates on the product page and order tracking calm delivery anxiety.'
    }
  ]
};

/* ---------- 11. Looking back ---------- */

export const LOOKING_BACK = {
  heading: 'Most of my time went into deciding what the screens were for',
  reflection: {
    name: 'What I take with me',
    columns: [
      { heading: 'What went well', sign: 'tick', items: ['Found the user AI would fail, and designed for them', 'Made the business case for the Shop'] },
      { heading: 'What I’d do differently', sign: 'again', items: ['Test “three options” early, in an afternoon', 'Check my three prompting groups with real people'] }
    ],
    more: {
      label: 'What I’d test first',
      text: ['“Three options” and the spec questions could each have been tested in an afternoon. My three prompting groups (no idea, can’t prompt it, can prompt it) came from my own reasoning, so I’d check them with real people.']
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
