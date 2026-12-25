// All copy for the Grub'n Grab case study (/work/grub-n-grab), in page order. Edit text here. The page is
// put together in src/pages/GrubNGrab.jsx, which also says where the numbered notes sit on the screens.
// What shows on the page is a few words at a time. `more` holds the longer version: it sits in a closed
// row under the part it belongs to. **Double stars** mark the few words a skimming reader should catch.

export const HERO = {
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
  actions: [{ label: 'Try the prototype', to: '#try-it' }],
  alt: 'Three Grub’n Grab screens: the home screen, an item page and the swap feed, with the seller’s verified badge enlarged',
  // The whole story, for someone who reads nothing else.
  story: [
    { label: 'The problem', text: 'Students trade in WhatsApp groups, with sellers nobody can verify' },
    { label: 'What students told me', text: '6 of 10 trust a fellow student more than a stranger' },
    { label: 'The solution', text: 'A campus-only marketplace where everyone is verified' },
    { label: 'The result', text: 'A clickable app, from sign-up to a swap' }
  ],
  numbers: [
    { value: '10', name: 'students and graduates interviewed' },
    { value: '4', name: 'apps and groups compared' },
    { value: '1 ID + selfie', name: 'to get verified' },
    { value: '6', name: 'error states designed' }
  ]
};

// The bar that follows the reader down the page. Each id is a chapter below.
export const CHAPTERS = [
  { id: 'decisions', label: 'Decisions' },
  { id: 'try-it', label: 'Prototype' },
  { id: 'research', label: 'Research' },
  { id: 'design', label: 'Design' },
  { id: 'iterations', label: 'Iterations' },
  { id: 'ui-kit', label: 'UI kit' },
  { id: 'testing', label: 'Testing' },
  { id: 'success-metrics', label: 'Success metrics' },
  { id: 'learned', label: 'Looking back' }
];

/* ---------- 1. Decisions ---------- */

// Each links to the part of the design that explains it.
export const DECISIONS = {
  heading: 'Three choices that shaped the app, and three smaller ones',
  big: [
    {
      id: 'verified',
      to: 'verify',
      title: 'Only verified students get in',
      text: 'In a WhatsApp group, anyone can sell'
    },
    {
      id: 'swap',
      to: 'list',
      title: 'Swap built into the sell form',
      text: 'For when nobody has cash'
    },
    {
      id: 'offers',
      to: 'offer',
      title: 'Price offers in one step',
      text: 'Almost every campus sale starts with bargaining'
    }
  ],
  smallerHeading: 'Three smaller ones',
  smaller: [
    { text: 'Verify once, at sign-up', to: 'verify' },
    { text: 'Distance on every item', to: 'browse' },
    { text: 'A fix in every error', to: 'errors' }
  ]
};

/* ---------- 2. Prototype ---------- */

export const TRY = {
  heading: 'Tap through it yourself, or watch it in seven seconds',
  first: { name: 'Click through it' },
  title: 'Grub’n Grab prototype',
  clip: { name: 'Short preview', label: 'Grub’n Grab prototype walkthrough' }
};

/* ---------- 3. Research ---------- */

export const RESEARCH = {
  heading: 'Ten interviews, and what they changed',
  steps: {
    name: 'Steps',
    heading: 'From ten interviews to a second version',
    more: {
      label: 'What happened in each step, and where it looped back',
      items: [
        { name: 'Interviews', text: '8 college students and 2 recent graduates, about buying and selling on campus.' },
        { name: 'Grouping', text: 'What they said went on 31 notes, sorted into eight groups. Four themes came up most: access, trust, waste and money.' },
        { name: 'Comparing', text: 'Three apps and WhatsApp groups, checked for what a campus needs.' },
        { name: 'Wireframes', text: 'The main screens in grey, without any styling.' },
        { name: 'Screens', text: 'The final screens and a design system, as a clickable prototype.' },
        { name: 'Version 2', text: 'It went back to the interviews. Home and the item page were redone, and two screens the first version never had were added. The reasons are under Iterations.' },
        { name: 'Next loop', text: '5 students try two tasks.' }
      ]
    }
  },
  stages: [
    { name: 'Interviews', text: '10 people' },
    { name: 'Grouping', text: '31 notes' },
    { name: 'Wireframes', text: 'In plain grey' },
    { name: 'Screens', text: 'Version 1' },
    { name: 'Test plan', text: '5 students' }
  ],
  // from, to: stages, counted from 0. A planned loop hasn't happened yet, so its line is dotted.
  loops: [
    { from: 3, to: 0 },
    { from: 4, to: 3, planned: true }
  ],
  // Their own words, from my affinity diagram. said: how many of the ten brought it up.
  interviews: {
    name: 'Interviews',
    heading: 'Finding someone, and trusting them, came up most',
    who: [
      { n: 8, name: 'college students' },
      { n: 2, name: 'recent graduates' }
    ],
    quotes: [
      {
        id: 'access',
        from: 'Access',
        said: 7,
        of: 10,
        text: '“Wanted to sell books and notes but didn’t get the right platform”',
        so: 'Everyone on campus sees what’s for sale'
      },
      {
        id: 'trust',
        from: 'Trust',
        said: 6,
        of: 10,
        text: '“I’d rather trust a college junior/senior than an unknown local”',
        so: 'Every member is a verified student'
      },
      {
        id: 'waste',
        from: 'Waste',
        said: 3,
        of: 10,
        text: '“My books and notes pile up in my room after each semester”',
        so: 'Listing an item takes one short form'
      },
      {
        id: 'money',
        from: 'Money',
        said: 3,
        of: 10,
        text: '“On a scale of 10, saving money is 10 for me”',
        so: 'Swapping is built in, for when nobody has cash'
      }
    ],
    board: {
      alt: 'The affinity diagram: 31 notes from the interviews in eight groups, from piled-up belongings to openness to a thrift app',
      caption: 'All 31 notes from the interviews, in eight groups'
    },
    more: {
      label: 'What else they told me',
      items: [
        { name: '9 of 10', text: 'Liked the idea of a thrift app for campus.' },
        { name: '6 of 10', text: 'Asked for online verification and trusted sellers.' },
        { name: '4 of 10', text: 'Get money from home, so saving isn’t much of a priority for them.' },
        { name: '3 of 10', text: 'Brought up scams and fraud in thrift apps.' },
        { name: '2 of 10', text: 'Trust someone from college because they can go back to them if there is a problem.' },
        { name: '1 of 10', text: 'Wanted to give things to juniors, found it too hard to reach one, and threw them away.' }
      ]
    }
  },
  // The two people the interviews added up to, side by side.
  people: {
    name: 'Personas',
    heading: 'A final-year has a mattress to sell, a first-year needs one',
    middle: 'One mattress',
    ends: [
      { name: 'Akash, the seller', text: 'Fourth year, moving out' },
      { name: 'Rashmi, the buyer', text: 'First year, just arrived' }
    ],
    pairs: [
      { name: 'Wants', a: ['A fair price', 'A quick sale'], b: ['A low price', 'To check it first'] },
      { name: 'Stuck on', a: ['Little time', 'Who needs it?'], b: ['Knows no seniors', 'Who to trust?'] }
    ],
    more: {
      label: 'Akash and Rashmi in full',
      items: [
        { name: 'Akash', text: '22, from Mumbai. Wants to sell a mattress, textbooks and a kettle before leaving, and give notes to juniors. Can’t take heavy things on a flight, and doesn’t want to throw useful things away.' },
        { name: 'Rashmi', text: '18, from Kerala. Wants a comfortable mattress and good notes from seniors on a tight budget. Local vendors ask for too much, and it’s hard to tell which sellers are safe.' }
      ]
    }
  },
  // The first three rows are what the heading is about. WhatsApp groups get no dot for trust, since
  // unverified sellers are the problem this project starts from. Y: yes, N: no.
  others: {
    name: 'Alternatives',
    heading: 'Nobody else offers swaps, or a campus with verified sellers',
    label: 'What four alternatives offer, next to Grub’n Grab',
    columns: ['OLX', 'FreeUp', 'Depop', 'WhatsApp', 'Grub’n Grab'],
    ours: 'Grub’n Grab',
    words: { Y: 'Yes', N: 'No' },
    rows: [
      { name: 'Swap', marks: 'NNNNY', gap: true },
      { name: 'Campus focused', marks: 'NNNYY', gap: true },
      { name: 'Trust and safety', marks: 'NYYNY', gap: true },
      { name: 'Student pricing', marks: 'NNNYY' },
      { name: 'Community feel', marks: 'NNNYY' },
      { name: 'Books and stationery', marks: 'YYNYY' },
      { name: 'Chat', marks: 'YYYYY' }
    ]
  }
};

/* ---------- 4. Design ---------- */

// Each part: which of the themes from the interviews it answers, its screens, and the decision behind it.
// `notes` are the smaller decisions, numbered on the screens.
export const DESIGN = {
  heading: 'The five parts of version 1, and what each one answers',
  // One sale, the way students told me it goes today, and the way it goes in the app.
  flows: {
    name: 'One sale',
    heading: 'The item answers the questions before anyone asks',
    lines: [
      {
        name: 'In a WhatsApp group',
        count: '5 steps',
        steps: ['Someone posts an item', '“Where are you?”', '“Are you legit?”', 'Bargaining in chat', 'Meeting']
      },
      { name: 'In Grub’n Grab', count: '3 steps', ours: true, steps: ['Open the item', 'Send an offer or a swap', 'Meeting'] }
    ],
    more: {
      label: 'What happens in each step',
      text: ['A sale in a WhatsApp group is mostly questions: where, who and how much. The app puts the answers on the item itself.'],
      items: [
        { name: 'In a WhatsApp group', text: 'Anyone can post. Buyers ask “Where are you?” to find out how far it is, “Are you legit?” to find out who is selling, then bargain message by message.' },
        { name: 'In Grub’n Grab', text: 'Distance, price and a verified seller are already on the item. An offer or a swap takes one step, with a suggested price.' }
      ]
    }
  },
  verify: {
    id: 'verify',
    name: 'Verification',
    heading: 'A college ID and a selfie, and you’re in',
    answers: { text: 'Answers **trust**' },
    screens: [
      { id: 'welcome', name: 'Welcome', text: 'Log in or sign up' },
      { id: 'signup', name: 'Details', text: 'Roll number, college, year, course' },
      { id: 'verify', name: 'ID card', text: 'College ID and a selfie' },
      { id: 'submit', name: 'Uploaded', text: 'Both files, ready to send' },
      { id: 'submitted', name: 'Submitted', text: 'Now wait for the check' }
    ],
    notes: [
      { text: '“Step 1 of 2” shows how much is left' },
      { text: 'A tick and the file name prove it worked' },
      { text: 'Says how long the check takes' }
    ],
    decision: {
      before: 'Anyone in the group can sell',
      now: 'Everyone is verified once, at sign-up',
      why: 'Every profile is a real student, so buyers trust the whole app',
      cost: 'A longer sign-up, so it’s two short steps'
    },
    more: {
      label: 'Why everyone, and not only sellers',
      text: [
        'Buyers couldn’t tell who was really a student. I also considered verifying only sellers, before their first sale. Verifying everyone when they join means every profile can be trusted.',
        'Sign-up asks for a roll number, college, year and course, then a college ID and a selfie.'
      ]
    }
  },
  browse: {
    id: 'browse',
    name: 'Browsing',
    heading: 'Every item says how far it is and who’s selling',
    answers: { text: 'Answers **trust** and **access**' },
    screens: [
      { id: 'home', name: 'Home', text: 'Search, categories and nearby items' },
      { id: 'product', name: 'Item', text: 'Price, distance, condition and the seller' }
    ],
    notes: [
      { text: 'The things students trade most: clothes, stationery, electronics, books' },
      { text: 'A tag for what’s new, to help people scan' }
    ],
    decision: {
      before: '“Where are you?” and “Are you legit?” in every chat',
      now: 'Distance, rating and a verified badge on the item',
      why: 'The two most asked questions are answered before the chat'
    }
  },
  list: {
    id: 'list',
    name: 'Selling',
    heading: 'One short form, to sell or to swap',
    answers: { text: 'Answers **waste** and **money**' },
    screens: [
      { id: 'sell', name: 'Sell', text: 'Photos, details, condition and price' },
      { id: 'swap-item', name: 'Swap', text: 'What you want back, instead of a price' },
      { id: 'swaps', name: 'Swap feed', text: 'Every item open to a swap' }
    ],
    notes: [
      { text: 'One switch between selling and swapping' },
      { text: 'Condition takes one tap' },
      { text: 'Says what the owner wants in return' }
    ],
    decision: {
      instead: 'Two flows to learn, one for each',
      now: 'The same form, with a switch at the top',
      why: 'People learn one form, and unused things find a new owner'
    },
    more: {
      label: 'What else the form asks',
      items: [
        { name: 'Campus location', text: 'Asked because students meet in person.' },
        { name: 'Save draft', text: 'A listing can be finished later.' },
        { name: 'All the fields', text: 'Photos, title, size, category, condition, then a price or what you want in return.' }
      ]
    }
  },
  offer: {
    id: 'offer',
    name: 'Offers',
    heading: 'Bargaining happens in one step',
    answers: { text: 'Answers **money**' },
    screens: [{ id: 'proposal', name: 'Proposal', text: 'A price, a lower one or your own, and a message' }],
    notes: [{ text: 'The suggested price stands out, so it’s the easiest one to accept' }],
    decision: {
      before: 'Bargaining in chat, message by message',
      now: 'One offer, with a suggested price',
      why: 'Offers and swaps fit into the same step',
      cost: 'One more tap than a Buy button'
    }
  },
  errors: {
    id: 'errors',
    name: 'Errors',
    heading: 'Six things can go wrong, and each one says how to fix it',
    answers: { text: 'Stops people **giving up halfway**' },
    screens: [
      { id: 'err-roll', name: 'Roll number', text: 'In the wrong format' },
      { id: 'err-college', name: 'College', text: 'Not selected' },
      { id: 'err-3', name: 'File type', text: 'Lists the ones that work' },
      { id: 'err-size', name: 'File size', text: 'Too large, with the limit' },
      { id: 'err-failed', name: 'Failed', text: 'Try again, or get help' },
      { id: 'err-rejected', name: 'Rejected', text: 'With the reasons' }
    ],
    notes: [
      { text: 'Next to the field, in red, in plain words' },
      { text: 'Says exactly what to upload again' }
    ],
    decision: {
      before: 'A vague “try again”',
      now: 'The reason, and the next step',
      why: 'People fix it themselves and finish signing up'
    }
  }
};

/* ---------- 5. Iterations ---------- */

// Every version is a frame from my Figma file, and so are the reasons. The screens above are version 1.
// The ring on each is placed in src/pages/GrubNGrab.jsx.
export const ITERATIONS = {
  heading: 'What I changed when I went back to the first version',
  home: {
    name: 'Home',
    heading: 'From two buttons on every card to one tap',
    last: 'Latest',
    items: [
      { id: 'iterations/home-0', name: 'Wireframe', text: 'Chat and Buy on every card' },
      { id: 'iterations/home-1', name: 'Version 1', text: 'The buttons push half the items off the screen' },
      { id: 'iterations/home-2', name: 'Version 2', text: 'The whole card opens the item, so more fit' },
      { id: 'iterations/home-3', name: 'Version 3', text: 'Filters, and a tag on what you can swap' }
    ],
    more: {
      label: 'Why each thing changed',
      items: [
        { name: 'No buttons on cards', text: 'Chat and Buy asked people to trust a seller before they had looked at the item, and cut the visible listings roughly in half. A card now shows the photo, price, title, condition and distance.' },
        { name: 'Words for categories', text: 'The photo circles were cropped in different ways and read as noise.' },
        { name: 'No “New” tag', text: 'It was on every card, so it said nothing.' },
        { name: 'Filter and sort', text: 'The journey map assumed filters, and the first version had none.' },
        { name: 'Swap in the feed', text: 'Swapping only lived in the bottom bar. Now it’s a tag and a filter.' }
      ]
    }
  },
  item: {
    name: 'Item page',
    heading: 'From “Send proposal” to buy, offer or swap',
    last: 'Latest',
    items: [
      { id: 'iterations/item-1', name: 'Version 1', text: '“Proposal” is a word no student used' },
      { id: 'iterations/item-2', name: 'Version 2', text: 'The seller comes first, then a public place to meet' },
      { id: 'iterations/item-3', name: 'Version 3', text: 'All three ways to get it, in one place' }
    ],
    more: {
      label: 'Why each thing changed',
      items: [
        { name: 'Make an offer', text: 'Nobody in the interviews used the word proposal.' },
        { name: 'Seller first', text: 'Students decide on trust before price, so the badge, the rating and the reply time come before the description.' },
        { name: 'A place to meet', text: 'What students feared was the meet-up, so the seller suggests a public spot.' },
        { name: 'Buy now', text: 'Home had a Buy button, but this page had none.' },
        { name: 'No “Great deal”', text: 'It was a claim with nothing behind it.' },
        { name: 'A real description', text: 'It even points out a small ink mark on the cuff.' }
      ]
    }
  },
  added: {
    id: 'added',
    name: 'New screens',
    heading: 'Two moments the first version had no screen for',
    screens: [
      { id: 'iterations/empty', name: 'An empty hostel', text: 'The first day on a new campus' },
      { id: 'iterations/offer', name: 'An offer in chat', text: 'Where the price is settled' }
    ],
    notes: [
      { text: 'Asks for the first item, since day one starts with none' },
      { text: 'Accept, counter or decline, so the price doesn’t get lost in chat' },
      { text: 'Meet in a public place, then rate the seller' }
    ],
    more: {
      label: 'Why a marketplace needs both',
      items: [
        { name: 'An empty hostel', text: 'A new campus has no listings, so the first students would only see an empty grid. The screen asks them to list something, and says why now: final-years clear their rooms in June, and first-years arrive in July.' },
        { name: 'An offer in chat', text: 'The first version had ratings and an inbox, but no way to agree on a price, and no moment when a rating could be given.' }
      ]
    }
  }
};

/* ---------- 6. UI kit ---------- */

// Real components cropped from the final screens, colours from those screens, and contrast ratios
// measured on the exported designs (WCAG 2.2).
export const KIT = {
  heading: 'The parts the app is built from, cropped from the final screens',
  colors: [
    { name: 'Campus green', hex: '#024A3F', use: 'Primary buttons, app bar, nav' },
    { name: 'Off-white', hex: '#FFFAF9', use: 'Screen background' },
    { name: 'Field grey', hex: '#EAECED', use: 'Input fills' },
    { name: 'Lime', hex: '#E2EABA', use: '“New” badge' },
    { name: 'Error red', hex: '#9C2B27', use: 'Error text and borders' },
    { name: 'Info blue', hex: '#0C8DEA', use: 'Privacy note icon' }
  ],
  // span: how much of a row of six it takes. rows: how many rows. half: half a row is enough in a
  // narrow window.
  components: [
    { img: 'primary-button', label: 'Primary and text button', span: 2, half: true },
    { img: 'text-field', label: 'Text field', span: 2, half: true },
    { img: 'product-card', label: 'Product card', span: 2, rows: 3, half: true },
    { img: 'error-field', label: 'Error state', span: 2, half: true },
    { img: 'search-bar', label: 'Search', span: 2, half: true },
    { img: 'bottom-nav', label: 'Bottom navigation', span: 4 }
  ],
  contrast: [
    { what: 'White on green buttons', pair: ['#FFFFFF', '#024A3F'], ratio: '10.2:1', result: 'Passes AAA' },
    { what: 'Error text on the background', pair: ['#9C2B27', '#FFFAF9'], ratio: '7.3:1', result: 'Passes AAA' }
  ],
  more: {
    label: 'The accessibility checks I ran',
    items: [
      { name: 'Not colour alone', text: 'Every error has a red border, an icon and a written fix, so it reads for people who can’t see red.' },
      { name: 'Tap targets', text: 'Continue is about 50pt tall and category chips about 52pt, above the 44pt touch guideline. Chat and Buy are about 38pt: fine for WCAG’s 24pt minimum, but I’d want 44pt. Version 2 takes them off the cards.' }
    ]
  }
};

/* ---------- 7. Testing ---------- */

export const TESTING = {
  heading: 'Not tested with students yet, so here is the plan',
  first: { name: 'Test plan', heading: 'Five students, two tasks' },
  who: [{ n: 5, name: 'students' }],
  goals: [
    { n: 4, of: 5, name: '4 of 5 get verified', text: 'Without any help' },
    { time: '2 min', name: 'Find a book, send an offer', text: 'In under 2 minutes' }
  ],
  // What I would track once the app is live. Nothing here was measured.
  metrics: {
    name: 'Numbers to watch',
    heading: 'Five numbers I’d track first once it’s live',
    items: [
      { way: 'up', metric: 'Verification completion', text: 'The step most likely to make people quit' },
      { way: 'up', metric: 'Self-fixed errors', text: 'Do the six errors help?' },
      { way: 'down', metric: 'Time to first listing', text: 'Is one form enough?' },
      { way: 'up', metric: 'Listings that end in a deal', text: 'Within 14 days' },
      { way: 'down', metric: 'Reports per 100 deals', text: 'Is every profile a real student?' }
    ],
    more: {
      label: 'What each number is, and why it matters',
      text: ['The app wasn’t launched, so none of these were measured. Each one is tied to a decision above.'],
      items: [
        { name: 'Verification completion', text: 'Students who start sign-up and finish the ID and selfie checks. The whole app’s trust depends on it.' },
        { name: 'Self-fixed errors', text: 'Sign-up errors people fix on their own, without contacting support. Tests whether the six error states help people recover.' },
        { name: 'Time to first listing', text: 'Minutes from verified to first item posted. Tests the single form for selling and swapping.' },
        { name: 'Listings that end in a deal', text: 'Listings that end in a sale or swap within 14 days. Shows whether listed things find a new owner.' },
        { name: 'Reports per 100 deals', text: 'Scam, no-show or dispute reports. The real test of “every profile is a real student”.' }
      ]
    }
  }
};

/* ---------- 8. Looking back ---------- */

export const LEARNED = {
  heading: 'Trust was the real product',
  columns: [
    {
      heading: 'What I learned',
      sign: 'tick',
      items: ['Students decide on trust before price', 'Use their words: offer, not proposal', 'The empty first day needs a design too']
    },
    {
      heading: 'What comes next',
      sign: 'right',
      items: ['Test verification first, where people are most likely to quit', 'Then time the second task: find a book, send an offer']
    }
  ]
};
