// All copy for the Sylus AI case study (/work/sylus-ai), in page order. Edit text here. The figures are in
// src/components/sylus/tray/. What shows on the page is a few words at a time. `more` holds the longer version:
// it sits in a closed row under the part it belongs to. **Double stars** mark the few words a skimming reader
// should catch. Places on a screen are [x, y, width, height] in the screen's own pixels.

export const HERO = {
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
  actions: [{ label: 'Try the prototype', to: '#try-it' }],
  // The brand in the designs. Its link unfolds into the board Sylus drafts from it.
  brand: {
    label: 'A link becomes a brand',
    ask: 'Tell us about your brand',
    placeholder: 'Paste your website URL',
    link: 'www.acen.com',
    next: 'Continue',
    back: 'Back',
    logo: 'Logo',
    tagline: { name: 'Tagline', text: 'One Platform Limitless Growth.' },
    images: { name: 'Images', alt: 'The brand’s logo on a T-shirt' },
    types: { name: 'Typography', items: ['Archivo', 'Inter'] },
    colors: {
      name: 'Color palette',
      // ink: the colour of the logo on it.
      items: [
        { id: 'lime', name: 'Lime', hex: '#88E755', ink: '#100D0D' },
        { id: 'black', name: 'Black', hex: '#100D0D', ink: '#88E755' },
        { id: 'pale', name: 'Pale green', hex: '#EAFFDE', ink: '#100D0D' },
        { id: 'green', name: 'Green', hex: '#39A300', ink: '#EAFFDE' }
      ]
    },
    hint: 'The AI only drafts it. Pick another colour or typeface, and the brand follows'
  },
  // The whole story, for someone who reads nothing else.
  story: [
    { label: 'The problem', text: 'AI tools forget the brand, and agencies juggle too many tools' },
    { label: 'The constraint', text: 'It had to be fast, with no time for user research' },
    { label: 'The solution', text: 'One CRM that learns the brand once and reuses it' },
    { label: 'The result', text: 'Two workspaces, designed from login to reports' }
  ],
  numbers: [
    { value: '1 link', name: 'to set up a whole brand' },
    { value: '3 answers', name: 'to plan a month of posts' },
    { value: '4 steps', name: 'from brief to a ready post' },
    { value: '30+ screens', name: 'designed end to end' }
  ]
};

// The list that follows the reader down the page. Each id is a chapter below.
export const CHAPTERS = [
  { id: 'problem', label: 'Problem', title: 'The problem' },
  { id: 'process', label: 'Process' },
  { id: 'design', label: 'Design' },
  { id: 'iterations', label: 'Iterations' },
  { id: 'ui-kit', label: 'UI kit' },
  { id: 'try-it', label: 'Prototype' },
  { id: 'success-metrics', label: 'Success metrics' },
  { id: 'looking-back', label: 'Looking back' }
];

/* ---------- 1. Problem ---------- */

export const PROBLEM = {
  heading: 'Most AI tools ask who you are again, every time',
  slide: 'Describe your company',
  part: { name: 'The usual way', heading: 'Five jobs the tools hand back to you' },
  hint: 'Pick one to see where it goes wrong',
  jobs: {
    form: {
      text: 'A long form: voice, audience, colours, products',
      fields: ['Brand name', 'Description', 'Category', 'Services', 'Voice', 'Audience', 'Colours', 'Products']
    },
    calendar: { text: 'A blank calendar, filled slot by slot' },
    page: {
      text: 'Everything for a post on one page',
      fields: ['Topic', 'Platforms', 'Caption', 'Hashtags', 'Image', 'Schedule']
    },
    links: { text: 'Research that ends at a list of links' },
    agency: { text: 'An agency treated as one big user', one: '1 user' }
  }
};

// The clients in the designs, with the letters and colours of their marks there.
export const BRANDS = [
  { id: 'aurelia', name: 'Aurelia', short: 'Au' },
  { id: 'halcyon', name: 'Halcyon', short: 'Ha' },
  { id: 'northbay', name: 'Northbay Coffee', short: 'Nb' },
  { id: 'lumen', name: 'Lumen Studio', short: 'Lu' },
  { id: 'verdant', name: 'Verdant', short: 'Ve' },
  { id: 'kindred', name: 'Kindred Books', short: 'Ki' }
];

/* ---------- 2. Process ---------- */

export const PROCESS = {
  heading: 'With no time for research, every flow went back to the founder',
  steps: {
    name: 'Steps',
    heading: '1.5 months, from a brief to a clickable product',
    more: {
      label: 'Where it looped back, and why',
      text: ['1.5 months, no time for user research. The loop that kept the work honest was the founder: every flow went back before I moved on.'],
      items: [
        { name: 'Founder review, back to flows', text: 'Regular reviews to check every flow before I moved on to the next one.' },
        { name: 'Screens, back to principles', text: 'With no research, each decision went back to a UX principle or a competitor pattern I could defend.' },
        { name: 'Next loop', text: '3 quick calls with marketers or agency owners in week 1, then test onboarding first.' }
      ]
    }
  },
  drag: 'Move along the project',
  hint: 'Drag along the line',
  // The line goes up to the founder once for each flow.
  top: { name: 'Founder', text: 'A review of every flow' },
  start: [
    { name: 'Brief', text: 'Ready fast: onboarding, Individual and Agency' },
    { name: 'Principles', text: 'And competitor tools, in place of research' }
  ],
  flows: ['Onboarding', 'Create a post', 'Planner', 'Research', 'Agency'],
  end: { name: '30+ screens', text: 'End to end, as a clickable prototype' },
  next: 'Next time: 3 calls with marketers or agency owners in week 1',

  method: {
    name: 'How I decided',
    heading: 'Three things stood in for user research',
    items: [
      { name: 'UX principles', text: 'For choices I could defend' },
      { name: 'Competitor tools', text: 'What marketers already know' },
      { name: 'Founder reviews', text: 'A check on every flow' }
    ]
  },
  // Each principle, and where it is on the screens. view: the part shown, as wide as [x, y, width].
  laws: [
    { name: 'Recognition over recall', text: 'Correcting a draft you can see is easier than remembering it', on: 'brand-vibe', view: [205, 262, 950], spot: [214, 268, 936, 498] },
    { name: 'User control and freedom', text: 'People trust AI more when they can change it', on: 'brand-vibe', view: [214, 262, 470], spot: [373, 282, 36, 36] },
    { name: 'Progressive disclosure', text: 'Individual or Agency comes first, since it changes the whole workspace', on: 'workspace', view: [300, 206, 762], spot: [325, 306, 712, 348] },
    { name: 'Goal-gradient effect', text: 'People push harder when they can see the finish line', on: 'post-caption', view: [560, 724, 400], spot: [686, 976, 136, 34] },
    { name: 'Error prevention', text: 'The last step shows the post as it will appear', on: 'post-preview', view: [262, 240, 830], spot: [590, 298, 464, 664] },
    { name: 'Hick’s law', text: 'Fewer choices means a faster decision', on: 'planner', view: [420, 226, 830], spot: [438, 392, 804, 196] },
    { name: 'Fitts’s law', text: 'Big tap targets are faster than typing', on: 'planner-mix', view: [900, 366, 420], spot: [1060, 476, 98, 34] },
    { name: 'Least privilege', text: 'Each person can open only what their work needs', on: 'team-roles', view: [205, 212, 740], spot: [232, 344, 290, 100] }
  ],
  lawAlt: 'Where this is on the screens'
};

/* ---------- 3. Design ---------- */

export const DESIGN = {
  heading: 'One setup, then one of two workspaces',

  // The whole product on one picture: what the setup asks, and what each workspace’s menu holds.
  map: {
    name: 'Product map',
    heading: 'One answer during setup decides which workspace opens',
    setup: { name: 'Setup', steps: ['Log in', 'Choose a workspace', 'Set up the brand', 'Connect accounts'], asks: 1 },
    menu: 'In its menu',
    workspaces: [
      {
        name: 'Individual',
        text: 'For one brand',
        on: 'dashboard',
        alt: 'The home screen of the Individual workspace',
        // Where the menu is on the screen.
        spot: [6, 92, 232, 678],
        screens: ['Dashboard', 'Create post', 'Content planner', 'Calendar', 'Research', 'Automation', 'Competitors', 'AI consultant', 'Library', 'Review', 'Team chat', 'Settings']
      },
      {
        name: 'Agency',
        text: 'For many brands, with a team',
        on: 'agency-overview',
        alt: 'The home screen of the Agency workspace',
        spot: [0, 88, 60, 400],
        screens: ['Overview', 'Brands', 'Team and roles', 'Tasks', 'Team chat', 'Reports', 'Shared library', 'Settings']
      }
    ]
  },

  onboarding: {
    id: 'onboarding',
    name: 'Onboarding',
    heading: 'Paste a link, and the AI drafts your brand',
    why: 'Reviewing a draft is easier than writing from memory',
    steps: [
      { id: 'login-final', name: 'Login', text: 'Tells people from an ad what Sylus does, beside the form' },
      { id: 'workspace', name: 'Workspace', text: 'One brand, or many. Asked first, since it changes everything after it' },
      { id: 'brand-upload', name: 'Brand setup', text: 'Drop files, or paste a link' },
      { id: 'brand-vibe', name: 'Brand Vibe', text: 'Logo, colours and type, from the website. All of it can be edited' },
      { id: 'connect-accounts', name: 'Connect', text: 'Social accounts, or skip for now' }
    ],
    back: 'Back',
    next: 'Continue',
    more: {
      label: 'How the setup works, and why',
      text: [
        'Seven short steps, one question each, from sign up to connected accounts.',
        'Describing a brand is the slowest part of setup. So Sylus reads a website link and drafts it, and people start from a draft they can edit. A manual form stays as a fallback.'
      ],
      items: [{ name: 'Brand Vibe', text: 'Made from the website: logo, colours, type and mockups.' }]
    }
  },

  create: {
    id: 'create',
    name: 'Create a post',
    heading: 'Four steps, with one small job in each',
    why: 'Each screen has one job, and the preview catches mistakes',
    label: 'The post, step by step',
    count: (n, all) => `Step ${n} of ${all}`,
    back: 'Back',
    // box: the part of the screen that matters in this step.
    steps: [
      { id: 'post-brief', name: 'Brief', text: 'Say what the post is about', next: 'Generate', box: [425, 262, 840, 560] },
      { id: 'post-caption', name: 'Caption', text: 'The AI writes the words and hashtags, for each platform separately', next: 'Add media', box: [285, 285, 810, 540] },
      { id: 'post-media', name: 'Media', text: 'Generate a picture or upload one', next: 'Preview', box: [285, 285, 810, 540] },
      { id: 'post-preview', name: 'Preview', text: 'The real post, before anyone else sees it. Publish, schedule or save as a draft', next: 'Start again', box: [262, 240, 830, 553] }
    ],
    alt: 'A finished post with the words Ideas shape futures',
    more: {
      label: 'Why four steps, not one page',
      text: [
        'Topic, platforms, caption, hashtags, image and schedule all sat on one page, and every field competed. Now you describe the post once, and AI writes and illustrates it.',
        'A step counter shows how close you are to done. The last step previews the post as it will appear, to catch mistakes before they go public.'
      ]
    }
  },

  planner: {
    id: 'planner',
    name: 'Monthly planner',
    heading: 'Three answers fill a month of posts',
    why: 'People answer what they know, and the AI fills in the rest',
    often: {
      ask: 'How often would you like to plan?',
      items: [
        { posts: 7, name: 'A week' },
        { posts: 15, name: '15 days' },
        { posts: 30, name: 'A month' }
      ]
    },
    mix: {
      ask: 'Set your content mix',
      items: [
        { id: 'image', name: 'Image', n: 4 },
        { id: 'carousel', name: 'Carousel', n: 2 },
        { id: 'video', name: 'Video', n: 1 },
        { id: 'reel', name: 'Reel', n: 1 }
      ],
      less: 'Fewer',
      more: 'More'
    },
    brief: {
      ask: 'Pick trends to weave in',
      items: ['Slow morning rituals', 'Vitamin C 12% formulas', 'Cold brew flights', 'Tiny indie bookshops']
    },
    days: 30,
    posts: n => (n === 1 ? '1 post' : `${n} posts`),
    day: 'Day',
    label: 'The month these answers make',
    note: 'A small working copy of the planner, made for this page',
    screens: [
      { id: 'planner', name: 'How often', text: 'A week, 15 days, a month or your own', alt: 'The planner asks how often you would like to plan', box: [395, 250, 900, 480] },
      { id: 'planner-mix', name: 'Which formats', text: 'How many of each, and on which platforms', alt: 'The planner asks how many of each format, with plus and minus buttons', box: [395, 262, 900, 480] }
    ],
    more: {
      label: 'Why the planner asks only three things',
      text: [
        'Posting every week is the hard part, and a blank calendar made people decide every slot themselves. The planner asks only what people know: cadence, content mix and a short brief. AI builds the plan, and it is reviewed before anything is scheduled.'
      ]
    }
  },

  research: {
    id: 'research',
    name: 'Trend research',
    heading: 'Every trend can become a post in one click',
    why: 'Finding an idea and using it happen in one place',
    label: 'News for this brand',
    ask: 'What’s your post about?',
    empty: 'Press Post on a story',
    from: 'Story from',
    post: { label: 'Post', long: 'Post about it' },
    reach: 'engagements',
    // box: the picture of each story on the real screen. middle: what is in it, from 0 on the left to 1.
    stories: [
      {
        source: 'TechCrunch',
        ago: '2h ago',
        title: 'NGL Universities train more students in AI than engineering for first time',
        tags: ['ai', 'education', 'technology'],
        reach: '24.5k',
        box: [295, 344, 260, 147],
        middle: 0.6
      },
      {
        source: 'BBC Sport',
        ago: '4h ago',
        title: 'Young Simon in Spotlight at Gao International Masters round three',
        tags: ['sports', 'golf'],
        reach: '18.2k',
        box: [573, 344, 260, 147],
        middle: 0.32
      },
      {
        source: 'Forbes',
        ago: '5h ago',
        title: 'Sam Leath Ventures to rebrand series with renewed agency focus',
        tags: ['business', 'branding'],
        reach: '12.7k',
        box: [851, 344, 260, 147],
        middle: 0.5
      },
      {
        source: 'Wired',
        ago: '6h ago',
        title: 'A new era in Generative Data sees the same thing about the same companies',
        tags: ['ai', 'data', 'tech'],
        reach: '31.1k',
        box: [1129, 344, 260, 147],
        middle: 0.62
      }
    ],
    rivals: {
      heading: 'All competitors in one table, so you see who leads in what',
      columns: [
        { id: 'followers', name: 'Followers', unit: 'k' },
        { id: 'posts', name: 'Posts a week', unit: '' },
        { id: 'engagement', name: 'Engagement', unit: '%' }
      ],
      rows: [
        { name: 'Aurelia Studio', you: 'You', followers: 146, posts: 9, engagement: 8.4 },
        { name: 'Lumière Skin', followers: 284, posts: 12, engagement: 6.2 },
        { name: 'Neroli & Co', followers: 98, posts: 5, engagement: 4.8 },
        { name: 'Maison Verte', followers: 210, posts: 14, engagement: 5.1 }
      ],
      sort: 'Put the highest first by',
      note: 'Sample numbers from the design'
    },
    more: {
      label: 'What the Post button does',
      text: ['Each trending story has a Post button that opens Create Post with the story as the brief. The Competitors page sits next to it, with followers, frequency and engagement in one table.']
    }
  },

  agency: {
    id: 'agency',
    name: 'Agency workspace',
    heading: 'Every client on one home screen',
    why: 'Approvals don’t get lost, and people only see their own clients',
    approvals: {
      heading: 'Approvals from every brand wait in one place',
      name: 'Pending approvals',
      approve: 'Approve',
      done: 'Approved',
      again: 'Start again',
      items: [
        { title: 'Verdant Summer Launch Campaign', brand: 'verdant' },
        { title: 'Aurelia Collab Drop', brand: 'aurelia' },
        { title: 'Kindred Books Collection', brand: 'kindred' }
      ]
    },
    roles: {
      heading: 'Roles are set per brand, not per person',
      label: 'Whose view',
      locked: 'Can’t open',
      // face: where the photo is on the Team and roles screen. can: what they do for each client they work on.
      people: [
        { name: 'Maya Chen', role: 'Content Creator', face: [235, 249, 40, 40], can: { aurelia: 'Content', halcyon: 'Content', kindred: 'Writer' } },
        { name: 'Jordan Reyes', role: 'Strategist', face: [599, 249, 40, 40], can: { aurelia: 'Strategy', lumen: 'Strategy', northbay: 'Strategy' } }
      ]
    },
    tasks: {
      heading: 'The same tasks, as a board or a calendar',
      label: 'Show the tasks as',
      words: ['Board', 'Calendar'],
      board: ['To do', 'In progress', 'In review', 'Changes', 'Done'],
      calendar: ['Mon 1', 'Tue 2', 'Wed 3', 'Thu 4', 'Fri 5'],
      // at: the column on the board, and the day.
      items: [
        { title: 'Shoot 3 product flat-lays', brand: 'aurelia', level: 'High', at: [0, 2] },
        { title: 'Draft launch caption for Vitamin C 12%', brand: 'aurelia', level: 'High', at: [1, 1] },
        { title: 'Edit cold brew reel', brand: 'northbay', level: 'Med', at: [2, 0] }
      ]
    },
    screensHeading: 'Its eight screens',
    screens: [
      { id: 'agency-overview', name: 'Overview', text: 'Clients, posts and approvals' },
      { id: 'agency-tasks', name: 'Tasks', text: 'On a board' },
      { id: 'calendar', name: 'Calendar', text: 'The same tasks, by date' },
      { id: 'brands', name: 'Brands', text: 'Every client' },
      { id: 'team-roles', name: 'Team and roles', text: 'Who does what, per brand' },
      { id: 'team-chat', name: 'Chat', text: 'A channel per brand' },
      { id: 'library', name: 'Library', text: 'Files, by brand' },
      { id: 'reports', name: 'Reports', text: 'One per brand' }
    ],
    more: {
      label: 'How an agency works in it',
      text: [
        'An agency runs many clients at once, so home shows today’s posts and pending approvals across brands. A designer on one brand can’t see another client’s drafts.',
        'Clients and teammates are added during setup, so day one is useful. Tasks show as a board or a calendar, the same data for different ways to plan, and every report can be exported.'
      ]
    }
  }
};

/* ---------- 4. Iterations ---------- */

// Every version is a frame from my Figma file. box: the part of it to show. ring: what changed in it.
export const ITERATIONS = {
  heading: 'Four screens, from their first version to the final one',
  rounds: [
    {
      name: 'Agency home',
      heading: 'From one lonely number to a calm overview',
      items: [
        { id: 'iterations/home-1', name: 'One number', text: 'One number on top, and a lot of empty space', box: [0, 0, 1440, 900], ring: [280, 264, 220, 160] },
        { id: 'iterations/home-2', name: 'Four colours', text: 'Four numbers on top, and every card shouts', box: [0, 0, 1440, 900], ring: [246, 180, 1166, 190] },
        { id: 'agency-overview', name: 'One dark button', text: 'Colour is left for the clients’ logos', box: [0, 0, 1440, 900], ring: [1166, 104, 152, 54] }
      ]
    },
    {
      name: 'Planner',
      heading: 'From cards without a question to four clear answers',
      items: [
        { id: 'iterations/planner-1', name: 'No question', text: 'Three cards, with numbers too pale to read', box: [391, 174, 900, 562], ring: [472, 320, 740, 228] },
        { id: 'iterations/planner-2', name: 'A question and a list', text: 'It asks how often, and adds 15 days', box: [395, 222, 900, 562], ring: [636, 286, 420, 62] },
        { id: 'planner', name: 'The number first', text: 'How many posts is the first thing you see', box: [395, 210, 900, 562], ring: [482, 410, 726, 96] }
      ]
    },
    {
      name: 'Workspace choice',
      heading: 'From a choice made for you to one you make',
      items: [
        { id: 'iterations/space-1', name: 'Already ticked', text: 'Individual was picked before you read it', box: [0, 16, 1280, 800], ring: [296, 262, 336, 358] },
        { id: 'iterations/space-2', name: 'Five labelled steps', text: 'Nothing is ticked, and you can go back', box: [0, 16, 1280, 800], ring: [326, 134, 624, 68] },
        { id: 'workspace', name: 'One thin bar', text: 'Step 1 of 5, with a way to skip', box: [42, 18, 1280, 800], ring: [376, 162, 614, 54] }
      ]
    },
    {
      name: 'Brand setup',
      heading: 'From files only to files or a link',
      items: [
        { id: 'iterations/brand-1', name: 'Files only', text: 'No use if you have no brand files at hand', box: [0, 16, 1280, 800], ring: [412, 432, 480, 168] },
        { id: 'brand-upload', name: 'Files or a link', text: 'A website address is enough', box: [42, 18, 1280, 800], ring: [322, 546, 720, 82] }
      ]
    }
  ],
  last: 'Final',
  first: 'First'
};

/* ---------- 5. UI kit ---------- */

// Colours from the final screens, and contrast ratios measured on the exported designs (WCAG 2.2).
export const KIT = {
  heading: 'The parts Sylus is built from',
  colour: { name: 'Colour', heading: 'Quiet greys, and a gradient kept for moving on' },
  colorHint: 'Pick a colour to find it on a screen',
  // on: the screen to find it on. The coloured parts of it are in src/assets/sylus/kit/.
  colors: [
    { id: 'charcoal', name: 'Charcoal', hex: '#232323', use: 'Primary buttons, active pills', on: 'planner-mix' },
    { id: 'slate', name: 'Slate', hex: '#8D9CA7', use: 'Secondary text', on: 'planner-mix' },
    { id: 'tint', name: 'Slate tint', hex: '#F1F5F9', use: 'Chips, active nav', on: 'planner-mix' },
    { id: 'violet', name: 'Violet', hex: '#C56ED4', use: 'Gradient start', on: 'brand-upload' },
    { id: 'rose', name: 'Rose', hex: '#EA6D99', use: 'Gradient end', on: 'brand-upload' },
    { id: 'magenta', name: 'Magenta', hex: '#AE00A1', use: 'Progress', on: 'brand-upload' }
  ],
  parts: { name: 'Components', heading: 'Rebuilt in code for this page, so you can press them' },
  pieces: {
    button: { name: 'Primary button', label: 'New post' },
    steps: { name: 'Progress bar, with Back and Continue', back: 'Back', next: 'Continue', n: 5 },
    input: { name: 'Text input', label: 'Brand name', placeholder: 'your company name' },
    pills: { name: 'Segmented pills', items: ['LinkedIn', 'IG', 'X'] },
    chips: { name: 'Hashtag chips', items: ['BrandStrategy', 'CreativeAgency', 'ContentMarketing', 'DesignThinking'], remove: 'Remove', add: 'Add tag' }
  },
  reading: { name: 'Contrast', heading: 'Measured on the exported designs' },
  contrast: [
    { what: 'White on charcoal buttons', pair: ['#FFFFFF', '#232323'], ratio: '15.7:1', result: 'Passes AAA' },
    { what: 'The progress bar on white', pair: ['#AE00A1', '#FFFFFF'], ratio: '6.3:1', result: 'Passes, a bar needs 3:1' }
  ],
  more: {
    label: 'The accessibility checks I ran',
    items: [
      { name: 'Not colour alone', text: 'The onboarding bar also says “3 / 5”, and a valid brand name gets a check icon as well as a green border.' },
      { name: 'Click targets', text: 'The LinkedIn, IG and X pills are about 24px tall, right at the WCAG 2.2 minimum. I’d make them 32px. Skip is about 36px.' }
    ]
  }
};

/* ---------- 6. Prototype ---------- */

export const TRY = {
  heading: 'Click through the real screens, the way a user would',
  title: 'Sylus AI prototype',
  first: { name: 'Prototype', heading: 'From login to a published post' },
  clips: {
    name: 'Recordings',
    heading: 'Each flow, from its first screen to its last',
    items: [
      { id: 'onboarding', name: 'Onboarding', text: 'Login, workspace choice, brand setup, Brand Vibe and connecting accounts' },
      { id: 'create', name: 'Create a post', text: 'Brief, caption, media and the final preview' },
      { id: 'planner', name: 'Planner', text: 'Choosing a cadence, then the content mix' },
      { id: 'research', name: 'Research', text: 'Trending stories, then competitor tracking' },
      { id: 'agency', name: 'Agency', text: 'Overview, tasks, calendar, team roles and the library' }
    ]
  }
};

/* ---------- 7. Success metrics ---------- */

// What I would track once the product is live. Nothing here was measured.
export const MEASURE = {
  heading: 'Not live yet, so here are five numbers I’d watch first',
  part: { name: 'After launch', heading: 'Each card waits for its first real number' },
  ways: { up: 'Should go up', down: 'Should go down' },
  items: [
    {
      way: 'up',
      metric: 'Onboarding completion',
      text: 'From a pasted link to a finished brand',
      full: 'People who paste a link and finish with a brand set up. Onboarding is the step most likely to lose people.'
    },
    {
      way: 'up',
      metric: 'AI brand kept as is',
      text: 'Can a link replace the long form?',
      full: 'Brands accepted without edits after reading the link. Tests whether learning the brand from a link replaces the long form.'
    },
    {
      way: 'down',
      metric: 'Time to first post',
      text: 'Do the four steps work?',
      full: 'Minutes from sign-up to the first post scheduled. Tests the four-step post flow.'
    },
    {
      way: 'up',
      metric: 'Planned posts published',
      text: 'Do three answers make a usable month?',
      full: 'Share of posts from the monthly planner that go out. Shows whether three answers give a usable month of content.'
    },
    {
      way: 'down',
      metric: 'Client approval time',
      text: 'Does the agency home help?',
      full: 'Hours from draft to client sign-off in the Agency workspace. Tests the agency home built around clients.'
    }
  ],
  note: 'First I would measure onboarding drop-off, how often the AI brand is kept as is, and client approval time'
};

/* ---------- 8. Looking back ---------- */

export const REFLECTION = {
  heading: 'Fast work, but next time I’d talk to users first',
  columns: [
    {
      heading: 'What went well',
      items: ['30+ screens across two workspaces', 'Done in 1.5 months', 'A clear reason behind every decision']
    },
    {
      heading: 'What I’d do differently',
      items: ['Call 3 marketers or agency owners in week 1', 'Test onboarding first, where people are most likely to leave']
    }
  ]
};
