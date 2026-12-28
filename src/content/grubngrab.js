// All copy for the Grub'n Grab case study (/work/grub-n-grab), in page order. Edit text here. The page is
// put together in src/pages/GrubNGrab.jsx, and its figures are in src/components/grub/tray/.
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
    { label: 'Type', value: 'Academic project, student‑to‑student mobile app' }
  ],
  actions: [{ label: 'Try the prototype', to: '#try-it' }],
  // The three things to do in the app. The tags on the four items turn over with each one. Prices and swaps
  // are the ones on the screens.
  ways: {
    label: 'What you can do in the app',
    items: [
      { id: 'buy', name: 'Buy', note: 'Price', alt: 'The home screen: things for sale near your hostel' },
      { id: 'sell', name: 'Sell', note: 'Your price', alt: 'The form to list an item' },
      { id: 'swap', name: 'Swap', note: 'Swap for', alt: 'The swap feed: every item says what its owner wants' }
    ],
    things: [
      { id: 'jacket', name: 'A jacket', buy: '₹249', swap: 'Badminton' },
      { id: 'shoes', name: 'Running shoes', buy: '₹899', swap: 'Guitar' },
      { id: 'curtains', name: 'Curtains', buy: '₹349', swap: 'Mattress' },
      { id: 'table', name: 'A study table', buy: '₹1,200', swap: 'Cricket kit' }
    ],
    blank: '₹'
  },
  numbers: [
    { value: '10', name: 'students and graduates interviewed' },
    { value: '4', name: 'apps and groups compared' },
    { value: '1 ID', name: 'and a selfie to get verified' },
    { value: '6', name: 'error states designed' }
  ],
  // The whole story, for someone who reads nothing else.
  story: [
    { label: 'The problem', text: 'Students trade in WhatsApp groups, with sellers nobody can verify' },
    { label: 'What students told me', text: '6 of 10 trust a fellow student more than a stranger' },
    { label: 'The solution', text: 'A campus-only marketplace where everyone is verified' },
    { label: 'The result', text: 'A clickable app, from sign-up to a swap' }
  ]
};

// The bar that follows the reader down the page. Each id is a chapter below.
export const CHAPTERS = [
  { id: 'problem', label: 'Problem' },
  { id: 'research', label: 'Research' },
  { id: 'process', label: 'Process' },
  { id: 'design', label: 'Design' },
  { id: 'iterations', label: 'Iterations' },
  { id: 'ui-kit', label: 'UI kit' },
  { id: 'try-it', label: 'Prototype' },
  { id: 'testing', label: 'Testing' },
  { id: 'success-metrics', label: 'Success metrics' },
  { id: 'looking-back', label: 'Looking back' }
];

/* ---------- 1. Problem ---------- */

export const PROBLEM = {
  heading: 'Students trade in group chats, with sellers nobody can verify',
  slide: ['Where are you?', 'Are you legit?'],
  // My own photos and my own trip, from the first slides of my presentation.
  room: {
    name: 'Where it started',
    heading: 'My own hostel room, and a suitcase that takes 15 kg',
    limit: { value: '15 kg', note: 'Flight home' },
    trip: { from: 'Hostel', to: 'Home', text: '3,000 km' },
    photos: [
      { id: 'bed', alt: 'My hostel bed, with a blanket, headphones and papers on it' },
      { id: 'shelf', alt: 'My window shelf, with mugs, bottles and toothbrushes' },
      { id: 'desk', alt: 'My desk, with a laptop, a pen stand and sticky notes on the wall' },
      { id: 'books', alt: 'My bookshelf' },
      { id: 'bag', alt: 'My suitcase, with a bag on top' }
    ]
  },
  // One sale, the way students told me it goes today. `steps` are theirs. The replies are an example.
  chat: {
    name: 'One sale in a group chat',
    heading: 'Five steps, and you still can’t tell who’s selling',
    hint: 'Ask the seller',
    steps: ['Someone posts an item', '“Where are you?”', '“Are you legit?”', 'Bargaining in chat', 'Meeting'],
    group: 'Campus group',
    post: { thing: 'table', text: 'For sale, ₹1,200' },
    // step: which of the five it belongs to. A turn without a reply never gets one.
    turns: [
      { say: 'Where are you?', reply: 'Hostel 5', step: 1 },
      { say: 'Are you legit?', step: 2 },
      { say: '₹900?', reply: '₹1,100', step: 3 },
      { say: '₹1,000?', reply: 'Ok', step: 3 },
      { say: 'Where do we meet?', reply: 'Main Gate', step: 4 }
    ],
    typing: 'Still typing',
    end: { text: 'One question never got an answer', action: 'Start again' }
  },
  costs: {
    heading: 'What it costs students',
    items: [
      { name: 'Money', text: 'They buy new what a senior is throwing away' },
      { name: 'Trust', text: 'Informal buying and selling feels risky' },
      { name: 'Time', text: 'They search in many places for one thing' }
    ]
  }
};

/* ---------- 2. Research ---------- */

export const RESEARCH = {
  heading: 'Ten interviews on one sheet of paper',
  // My handwritten notes, in the order they stand on the sheet. The names are blurred. The quotes are what the
  // sheet says, with the spelling tidied.
  interviews: {
    name: 'Interviews',
    heading: '8 college students and 2 recent graduates, about buying and selling on campus',
    label: 'Whose notes to read',
    all: 'All ten',
    alt: 'My handwritten notes from ten interviews, in ten columns, with red stars on what mattered most',
    people: [
      { who: 'BBA, 2nd year', quote: 'Some books are not available in the library, but seniors have them' },
      { who: 'BTech, 4th year', quote: 'I want to give some items to juniors, but the process is too hectic, so I prefer to dispose of them' },
      { who: 'BSc, 4th year', quote: 'We used to give clothes and stationery to maids and their children' },
      { who: 'BDes, 3rd year', quote: 'Saving money is 10 out of 10 for me, top priority' },
      { who: 'MTech, 1st year', quote: 'I purchased a good mattress and wanted to sell it, but didn’t get a good candidate, and didn’t have much time' },
      { who: 'BHM, 3rd year', quote: 'If it was usable I give it to a junior, or else dump it' },
      { who: 'BTech, graduated', quote: 'Leaving the hostel, we can’t take everything with us on a flight' },
      { who: 'BTech, 4th year', quote: 'We had to buy a drawing tool for one subject, which wasted lots of money' },
      { who: 'BTech, 3rd year', quote: 'I wanted to buy a camera from my friend, but due to some miscommunication it got sold to someone else' },
      { who: 'BTech, graduated', quote: 'Wanted to sell books to get some side income' }
    ]
  },
  // Their own words, from my affinity diagram. said: how many of the ten brought it up. so: what it became.
  themes: {
    name: 'What came up most',
    heading: 'Finding someone, and trusting them',
    label: 'The four themes',
    next: 'Next note',
    of: 10,
    items: [
      { id: 'access', name: 'Access', said: 7, text: 'Wanted to sell books and notes but didn’t get the right platform', so: 'Everyone on campus sees what’s for sale' },
      { id: 'trust', name: 'Trust', said: 6, text: 'I’d rather trust a college junior/senior than an unknown local', so: 'Every member is a verified student' },
      { id: 'waste', name: 'Waste', said: 3, text: 'My books and notes pile up in my room after each semester', so: 'Listing an item takes one short form' },
      { id: 'money', name: 'Money', said: 3, text: 'On a scale of 10, saving money is 10 for me', so: 'Swapping is built in, for when nobody has cash' }
    ]
  },
  board: {
    name: 'The board',
    heading: '31 notes from the interviews, in eight groups',
    alt: 'The affinity diagram: 31 notes in eight groups, from piled-up belongings to openness to a thrift app',
    said: [
      { n: 9, text: 'Liked the idea of a thrift app for campus' },
      { n: 6, text: 'Asked for online verification and trusted sellers' },
      { n: 4, text: 'Get money from home, so saving isn’t much of a priority' },
      { n: 3, text: 'Brought up scams and fraud in thrift apps' },
      { n: 2, text: 'Trust someone from college, because they can go back to them if there is a problem' },
      { n: 1, text: 'Threw things away, because reaching a junior was too hard' }
    ]
  },
  // WhatsApp groups don't have trust, since unverified sellers are the problem this project starts from.
  others: {
    name: 'Alternatives',
    heading: 'Nobody else offers swaps, or a campus with verified sellers',
    label: 'What a campus needs',
    hint: 'Pick what you need, and see who’s left',
    needs: [
      { id: 'swap', name: 'Swap' },
      { id: 'campus', name: 'Campus focused' },
      { id: 'trust', name: 'Trust and safety' },
      { id: 'price', name: 'Student pricing' },
      { id: 'community', name: 'Community feel' },
      { id: 'books', name: 'Books and stationery' },
      { id: 'chat', name: 'Chat' }
    ],
    apps: [
      { id: 'olx', name: 'OLX', has: ['books', 'chat'] },
      { id: 'freeup', name: 'FreeUp', has: ['trust', 'books', 'chat'] },
      { id: 'depop', name: 'Depop', has: ['trust', 'chat'] },
      { id: 'whatsapp', name: 'WhatsApp', has: ['campus', 'price', 'community', 'books', 'chat'] },
      { id: 'grub', name: 'Grub’n Grab', has: ['swap', 'campus', 'trust', 'price', 'community', 'books', 'chat'] }
    ]
  },
  // The two people the interviews added up to.
  people: {
    name: 'Personas',
    heading: 'A final-year has a mattress to sell, a first-year needs one',
    thing: { note: 'One', name: 'Mattress' },
    label: 'What they want, or what stops them',
    ways: ['Wants', 'Stuck on'],
    ends: [
      { id: 'akash', name: 'Akash', role: 'Fourth year, moving out', wants: ['A fair price', 'A quick sale'], stuck: ['Little time', 'Who needs it?'] },
      { id: 'rashmi', name: 'Rashmi', role: 'First year, just arrived', wants: ['A low price', 'To check it first'], stuck: ['Knows no seniors', 'Who to trust?'] }
    ],
    more: {
      label: 'Akash and Rashmi in full',
      items: [
        { name: 'Akash', text: '22, from Mumbai. Wants to sell a mattress, textbooks and a kettle before leaving, and give notes to juniors. Can’t take heavy things on a flight, and doesn’t want to throw useful things away.' },
        { name: 'Rashmi', text: '18, from Kerala. Wants a comfortable mattress and good notes from seniors on a tight budget. Local vendors ask for too much, and it’s hard to tell which sellers are safe.' }
      ]
    }
  }
};

/* ---------- 3. Process ---------- */

export const PROCESS = {
  heading: 'Seven steps, and one trip back to the first',
  route: {
    label: 'The seven steps',
    steps: [
      { id: 'interviews', name: 'Interviews', text: 'Ten people' },
      { id: 'grouping', name: 'Grouping', text: '31 notes, eight groups, four main themes' },
      { id: 'comparing', name: 'Comparing', text: 'Three apps and WhatsApp groups, checked for what a campus needs' },
      { id: 'wireframes', name: 'Wireframes', text: 'The main screens in grey, without any styling' },
      { id: 'screens', name: 'Screens', text: 'Version 1 and a design system, as a clickable prototype' },
      { id: 'version-2', name: 'Version 2', text: 'Home and the item page redone, and two screens added' },
      { id: 'test', name: 'Test', text: 'Five students, two tasks. Still to come' }
    ],
    back: 'Back to what the ten had said',
    // What happens after the last one.
    then: 'Then back to the screens'
  }
};

/* ---------- 4. Design ---------- */

// The names of the sides of a choice.
const SIDES = { before: 'Before', now: 'Now', why: 'Why', cost: 'The cost' };

export const DESIGN = {
  heading: 'Five parts, and what each one answers',
  sides: SIDES,
  verify: {
    id: 'verify',
    name: 'Verification',
    heading: 'A college ID and a selfie, and you’re in',
    label: 'The five steps of signing up',
    screens: [
      { id: 'welcome', name: 'Welcome', text: 'Log in or sign up' },
      { id: 'signup', name: 'Details', text: 'Roll number, college, year and course. “Step 1 of 2” shows how much is left' },
      { id: 'verify', name: 'ID card', text: 'A photo of the college ID, then a selfie with it' },
      { id: 'submit', name: 'Uploaded', text: 'A tick and the file name prove it worked' },
      { id: 'submitted', name: 'Submitted', text: 'Says how long the check takes' }
    ],
    choice: {
      before: 'Anyone in the group can sell',
      now: 'Everyone is verified once, at sign-up',
      why: 'Every profile is a real student, so buyers trust the whole app',
      cost: 'A longer sign-up, so it’s two short steps'
    },
    more: {
      label: 'Why everyone, and not only sellers',
      text: ['Buyers couldn’t tell who was really a student. I also considered verifying only sellers, before their first sale. Verifying everyone when they join means every profile can be trusted.']
    }
  },
  item: {
    id: 'browse',
    name: 'The item',
    heading: 'It answers the questions before anyone asks',
    label: 'What buyers ask first',
    asks: [
      { ask: 'Where are you?', answer: '550 m away' },
      { ask: 'How much?', answer: '₹249, open to a swap' },
      { ask: 'Are you legit?', answer: 'Verified, 4.5 stars, 120 swaps' }
    ],
    alt: 'The item page of a denim shirt',
    // One sale in the app, next to the five steps in a group chat.
    steps: { was: 5, now: 3, text: 'steps to a sale', items: ['Open the item', 'Send an offer or a swap', 'Meet'] },
    home: {
      heading: 'And the home screen helps people scan',
      alt: 'The home screen, version 1',
      notes: [{ text: 'What students trade most: clothes, stationery, electronics, books' }, { text: 'A tag for what’s new' }]
    }
  },
  sell: {
    id: 'list',
    name: 'Selling and swapping',
    heading: 'One short form for both',
    label: 'Sell or swap',
    ways: ['Sell', 'Swap'],
    notes: ['One switch between selling and swapping', 'Condition takes one tap', 'A price, or what you want back'],
    alts: ['The form to sell an item, with a price', 'The same form to swap an item, with what you want back'],
    // The swap feed: what each owner wants, and what they give for it.
    match: {
      heading: 'And a feed that says what each owner wants',
      label: 'What you have',
      ask: 'I have a',
      get: 'Swap it for',
      items: [
        { id: 'jacket', have: 'Badminton racket', name: 'Brown Windcheater' },
        { id: 'shoes', have: 'Guitar', name: 'Redtape Shoes' },
        { id: 'curtains', have: 'Mattress', name: 'White Curtains' },
        { id: 'table', have: 'Cricket kit', name: 'Study Table' }
      ],
      alt: 'The swap feed'
    },
    choice: {
      before: 'Two flows to learn, one for each',
      now: 'The same form, with a switch at the top',
      why: 'People learn one form, and unused things find a new owner'
    },
    more: {
      label: 'What the form asks',
      items: [
        { name: 'The fields', text: 'Photos, title, size, category, condition, then a price or what you want in return.' },
        { name: 'Campus location', text: 'Asked because students meet in person.' },
        { name: 'Save draft', text: 'A listing can be finished later.' }
      ]
    }
  },
  offer: {
    id: 'offer',
    name: 'Offers',
    heading: 'Bargaining happens in one step',
    label: 'What to offer',
    listed: '₹249',
    thing: 'Vintage Denim Shirt',
    prices: [{ name: '₹180' }, { name: '₹200', note: 'Suggested' }, { name: 'Other' }],
    own: 'Your price',
    note: 'My offer',
    alt: 'The proposal: a price, a lower one or your own, and a message',
    choice: {
      before: 'Almost every campus sale starts with bargaining, message by message',
      now: 'One offer, with a suggested price that is easy to accept',
      why: 'Offers and swaps fit into the same step',
      cost: 'One more tap than a Buy button'
    }
  },
  errors: {
    id: 'errors',
    name: 'Errors',
    heading: 'Six things can go wrong, and each one says how to fix it',
    label: 'Six things that can go wrong',
    items: [
      { id: 'err-roll', name: 'Wrong roll number', text: 'Next to the field, in red, in plain words' },
      { id: 'err-college', name: 'No college picked', text: 'Points at the one field that’s missing' },
      { id: 'err-3', name: 'Wrong kind of file', text: 'Lists the ones that work' },
      { id: 'err-size', name: 'File too large', text: 'Says the limit' },
      { id: 'err-failed', name: 'The check failed', text: 'Try again, or get help' },
      { id: 'err-rejected', name: 'The ID was rejected', text: 'Says exactly what to upload again' }
    ],
    choice: {
      before: 'A vague “try again”',
      now: 'The reason, and the next step',
      why: 'People fix it themselves and finish signing up'
    }
  }
};

/* ---------- 5. Iterations ---------- */

// Every version is a frame from my Figma file, and so are the reasons. The screens above are version 1.
export const ITERATIONS = {
  heading: 'What changed when I went back to the first version',
  home: {
    name: 'Home',
    heading: 'From two buttons on every card to one tap',
    label: 'Four versions of the home screen',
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
    name: 'New screens',
    heading: 'Two moments the first version had no screen for',
    screens: [
      {
        id: 'iterations/empty',
        name: 'An empty hostel',
        alt: 'The home screen of a hostel with no listings yet',
        notes: ['Day one starts with nothing, so it asks for the first item']
      },
      {
        id: 'iterations/offer',
        name: 'An offer in chat',
        alt: 'A chat with an offer of ₹200, accepted, and a place to meet',
        notes: ['Accept, counter or decline, so the price doesn’t get lost in chat', 'Meet in a public place, then rate the seller']
      }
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

// Colours from the final screens, and contrast ratios measured on the exported designs (WCAG 2.2).
export const KIT = {
  heading: 'The parts the app is built from',
  colors: {
    name: 'Colours',
    heading: 'One green, and a few that only mean one thing',
    items: [
      { name: 'Campus green', hex: '#024A3F', use: 'Buttons, app bar, navigation', light: true },
      { name: 'Off-white', hex: '#FFFAF9', use: 'Screen background' },
      { name: 'Field grey', hex: '#EAECED', use: 'Input fields' },
      { name: 'Lime', hex: '#E2EABA', use: 'The “New” tag' },
      { name: 'Error red', hex: '#9C2B27', use: 'Error text and borders', light: true },
      { name: 'Info blue', hex: '#0C8DEA', use: 'Privacy note' }
    ],
    contrast: [
      { what: 'White on green buttons', pair: ['#FFFFFF', '#024A3F'], ratio: '10.2:1', result: 'Passes AAA' },
      { what: 'Error text on the background', pair: ['#9C2B27', '#FFFAF9'], ratio: '7.3:1', result: 'Passes AAA' }
    ]
  },
  parts: {
    name: 'Components',
    heading: 'The same few parts on every screen. These ones work',
    nav: { name: 'Bottom navigation', items: ['Home', 'Swap', 'Sell', 'Inbox', 'Profile'] },
    field: {
      name: 'Text field and its error',
      label: 'Roll Number',
      hint: 'Eg- 23/MC/08 or 23/MC/26',
      bad: '12-XX/56/abc',
      error: 'Invalid roll number format',
      action: 'Continue'
    },
    condition: { name: 'Condition', label: 'Condition', items: ['New', 'Like New', 'Good', 'Used', 'Heavily Used'] },
    card: { name: 'Product card', alt: 'The card of a denim shirt: ₹249, 4.5 stars, a verified seller, Chat and Buy' },
    search: { name: 'Search', alt: 'The search field' },
    more: {
      label: 'The accessibility checks I ran',
      items: [
        { name: 'Not colour alone', text: 'Every error has a red border, an icon and a written fix, so it reads for people who can’t see red.' },
        { name: 'Tap targets', text: 'Continue is about 50pt tall and category chips about 52pt, above the 44pt touch guideline. Chat and Buy are about 38pt: fine for WCAG’s 24pt minimum, but I’d want 44pt. Version 2 takes them off the cards.' }
      ]
    }
  }
};

/* ---------- 7. Prototype ---------- */

export const TRY = {
  heading: 'Tap through it, from sign-up to a swap',
  title: 'Grub’n Grab prototype',
  clip: { name: 'Short preview', heading: 'Or watch it in seven seconds', label: 'Grub’n Grab prototype walkthrough' }
};

/* ---------- 8. Testing ---------- */

export const TESTING = {
  heading: 'Not tested with students yet, so here is the plan',
  who: { n: 5, name: 'students', text: 'Two tasks each' },
  goals: [
    { n: 4, of: 5, name: '4 of 5 get verified', text: 'Without any help' },
    { minutes: 2, name: 'Find a book, send an offer', text: 'In under 2 minutes' }
  ]
};

/* ---------- 9. Success metrics ---------- */

// What I would track once the app is live. Nothing here was measured.
export const METRICS = {
  heading: 'Five numbers I’d track first once it’s live',
  hint: 'Nothing is measured yet, so the tags are blank. Turn one over to see what it would answer',
  ways: { up: 'Should go up', down: 'Should go down' },
  items: [
    { way: 'up', name: 'Verification completion', text: 'The step most likely to make people quit' },
    { way: 'up', name: 'Self-fixed errors', text: 'Do the six errors help?' },
    { way: 'down', name: 'Time to first listing', text: 'Is one form enough?' },
    { way: 'up', name: 'Listings that end in a deal', text: 'Within 14 days' },
    { way: 'down', name: 'Reports per 100 deals', text: 'Is every profile a real student?' }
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
};

/* ---------- 10. Looking back ---------- */

export const LEARNED = {
  heading: 'Trust was the real product',
  columns: [
    { heading: 'What I learned', items: ['Students decide on trust before price', 'Use their words: offer, not proposal', 'The empty first day needs a design too'] },
    { heading: 'What comes next', items: ['Test verification first, where people are most likely to quit', 'Then time the second task: find a book, send an offer'] }
  ]
};
