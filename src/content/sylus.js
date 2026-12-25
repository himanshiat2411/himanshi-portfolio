// All copy for the Sylus AI case study (/work/sylus-ai), in page order. Edit text here. The page is put
// together in src/pages/Sylus.jsx, which also says where the numbered notes sit on the screens.
// What shows on the page is a few words at a time. `more` holds the longer version: it sits in a closed
// row under the part it belongs to. **Double stars** mark the few words a skimming reader should catch.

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
  alt: 'The Sylus AI dashboard, with a brand’s logo, colours and fonts on one side and a finished post on the other',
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
    { value: '30+', name: 'screens designed end to end' }
  ]
};

// The bar that follows the reader down the page. Each id is a chapter below.
export const CHAPTERS = [
  { id: 'decisions', label: 'Decisions' },
  { id: 'try-it', label: 'Prototype' },
  { id: 'process', label: 'Process' },
  { id: 'design', label: 'Design' },
  { id: 'iterations', label: 'Iterations' },
  { id: 'ui-kit', label: 'UI kit' },
  { id: 'success-metrics', label: 'Success metrics' },
  { id: 'looking-back', label: 'Looking back' }
];

/* ---------- 1. Decisions ---------- */

// Each links to the part of the design that explains it.
export const DECISIONS = {
  heading: 'Three choices that shaped Sylus, and four smaller ones',
  big: [
    {
      id: 'brand-link',
      to: 'onboarding',
      title: 'Learn the brand from a link',
      text: 'Describing a brand is the slowest part of setup'
    },
    {
      id: 'workspaces',
      to: 'onboarding',
      title: 'Separate Individual and Agency workspaces',
      text: 'A creator runs one brand, an agency runs many'
    },
    {
      id: 'clients',
      to: 'agency',
      title: 'Agency home built around clients',
      text: 'Agencies were treated as one big user'
    }
  ],
  smallerHeading: 'Four smaller ones',
  smaller: [
    { text: 'Four-step post flow', to: 'create' },
    { text: 'Three-question planner', to: 'planner' },
    { text: 'Post button on every trend', to: 'research' },
    { text: 'Roles set per brand', to: 'agency' }
  ]
};

/* ---------- 2. Prototype ---------- */

export const TRY = {
  heading: 'Click through the real screens, the way a user would',
  title: 'Sylus AI prototype'
};

/* ---------- 3. Process ---------- */

export const PROCESS = {
  heading: 'With no time for research, every flow went back to the founder',
  first: {
    name: 'Steps',
    heading: '1.5 months, from a brief to a clickable product',
    more: {
      label: 'Where it looped back, and why',
      text: ['1.5 months, no time for user research. The loop that kept the work honest was the founder: every flow went back before I moved on.'],
      items: [
        { name: 'Founder review, back to Flows', text: 'Regular reviews to check every flow before I moved on to the next one.' },
        { name: 'Screens, back to Principles', text: 'With no research, each decision went back to a UX principle or a competitor pattern I could defend.' },
        { name: 'Next loop', text: '3 quick calls with marketers or agency owners in week 1, then test onboarding first.' }
      ]
    }
  },
  stages: [
    { name: 'Brief', text: 'Ready fast: onboarding, Individual and Agency workspaces' },
    { name: 'Principles', text: 'Proven UX principles and competitor tools in place of research' },
    { name: 'Flows', text: 'Onboarding, post creation, planner, research, agency CRM' },
    { name: 'Screens', text: '30+ screens end to end, as a clickable prototype' },
    { name: 'Founder review', text: 'Regular reviews to check every flow' }
  ],
  // from, to: stages, counted from 0. A planned loop hasn't happened yet, so its line is dotted.
  loops: [
    { from: 4, to: 2 },
    { from: 3, to: 1 },
    { from: 4, to: 0, planned: true }
  ],
  // What stood in for user research.
  method: {
    name: 'How I decided',
    heading: 'Three things stood in for user research',
    items: [
      { id: 'principles', name: 'UX principles', text: 'For choices I could defend' },
      { id: 'competitors', name: 'Competitor tools', text: 'What marketers already know' },
      { id: 'founder', name: 'Founder reviews', text: 'A check on every flow' }
    ],
    to: 'Every decision on this page'
  }
};

/* ---------- 4. Design ---------- */

// Each part: a recording of it, the decision behind it, and its screens. `notes` are the smaller
// decisions, numbered on the screens.
export const DESIGN = {
  heading: 'One setup, then one of two workspaces',
  first: { name: 'Product map', heading: 'One answer during setup decides which workspace opens' },
  // The whole product on one picture: what the setup asks, and what each workspace’s menu holds.
  map: {
    start: { name: 'Setup', steps: ['Log in', 'Choose a workspace', 'Set up the brand', 'Connect accounts'] },
    workspaces: [
      {
        name: 'Individual workspace',
        text: 'For one brand',
        screens: ['Dashboard', 'Create post', 'Content planner', 'Calendar', 'Research', 'Automation', 'Competitors', 'AI consultant', 'Library', 'Review', 'Team chat', 'Settings']
      },
      {
        name: 'Agency workspace',
        text: 'For many brands, with a team',
        screens: ['Overview', 'Brands', 'Team and roles', 'Tasks', 'Team chat', 'Reports', 'Shared library', 'Settings']
      }
    ]
  },
  onboarding: {
    id: 'onboarding',
    name: 'Onboarding',
    heading: 'Paste a link, and the AI drafts your brand',
    clip: 'Walkthrough: login, workspace choice, brand setup, Brand Vibe and connecting accounts',
    decision: {
      before: 'A long form: voice, audience, colours, products',
      now: 'Paste a link or drop files, then edit the draft',
      why: 'Reviewing a draft is easier than writing from memory',
      law: 'Recognition over recall'
    },
    screens: [
      { id: 'login-final', name: 'Login', text: 'What Sylus does, beside the form' },
      { id: 'workspace', name: 'Workspace', text: 'One brand, or many' },
      { id: 'brand-upload', name: 'Brand setup', text: 'Drop files or paste a link' },
      { id: 'brand-vibe', name: 'Brand Vibe', text: 'Logo, colours and type, from the website' },
      { id: 'connect-accounts', name: 'Connect', text: 'Social accounts, or skip for now' }
    ],
    notes: [
      { text: 'Tells people from an ad what Sylus does' },
      { text: 'Asked first, since it changes the whole workspace' },
      { text: 'Everything the AI fills in can be edited' }
    ],
    more: {
      label: 'How the setup works, and why',
      text: [
        'Seven short steps, one question each, from sign up to connected accounts.',
        'Describing a brand is the slowest part of setup. So Sylus reads a website link and drafts it, and people start from a draft they can edit. Correcting what you can see is easier than remembering it, which is recognition over recall. A manual form stays as a fallback.'
      ],
      items: [
        { name: 'Workspace first', text: 'Individual or Agency is asked first, since it changes the whole workspace. This is progressive disclosure.' },
        { name: 'Editable AI', text: 'Every AI field stays editable, because people trust AI more when they can change it. This is user control and freedom.' },
        { name: 'Brand Vibe', text: 'Made from the website: logo, colours, type and mockups.' }
      ]
    }
  },
  create: {
    id: 'create',
    name: 'Create a post',
    heading: 'Four steps, with one small job in each',
    clip: 'Walkthrough: brief, caption, media and the final preview',
    decision: {
      before: 'Topic, caption, image and schedule on one page',
      now: 'Brief, Caption, Media and Preview, one at a time',
      why: 'Each screen has one job, and the preview catches mistakes',
      law: 'Goal-gradient effect'
    },
    screens: [
      { id: 'post-brief', name: 'Brief', text: 'Say what the post is about' },
      { id: 'post-caption', name: 'Caption', text: 'The AI writes the words and hashtags' },
      { id: 'post-media', name: 'Media', text: 'Generate a picture or upload one' },
      { id: 'post-preview', name: 'Preview', text: 'Publish, schedule or save as a draft' }
    ],
    notes: [
      { text: 'Written separately for each platform' },
      { text: 'Shows how close you are to done' },
      { text: 'The real post, before anyone else sees it' }
    ],
    more: {
      label: 'Why four steps, not one page',
      text: [
        'Topic, platforms, caption, hashtags, image and schedule all sat on one page, and every field competed. Now you describe the post once, and AI writes and illustrates it.',
        'A step counter shows how close you are to done, because people push harder when they can see the finish line. This is the goal-gradient effect. The last step previews the post as it will appear, to catch mistakes before they go public. This is error prevention.'
      ]
    }
  },
  planner: {
    id: 'planner',
    name: 'Monthly planner',
    heading: 'Three answers fill a month of posts',
    clip: 'Walkthrough: choosing a cadence, then the content mix',
    decision: {
      before: 'A blank calendar, filled slot by slot',
      now: 'Say how often, which formats and a short brief',
      why: 'People answer what they know, and the AI fills in the rest',
      law: 'Hick’s law'
    },
    screens: [
      { id: 'planner', name: 'How often', text: 'A week, 15 days, a month or your own' },
      { id: 'planner-mix', name: 'Which formats', text: 'How many of each, and on which platforms' }
    ],
    notes: [{ text: 'Plus and minus are quicker than typing' }],
    more: {
      label: 'Why the planner asks only three things',
      text: [
        'Posting every week is the hard part, and a blank calendar made people decide every slot themselves. The planner asks only what people know: cadence, content mix and a short brief. AI builds the plan, and it is reviewed before anything is scheduled.',
        'Fewer choices means a faster decision, which is Hick’s law. The plus and minus steppers are there because big tap targets are faster than typing, which is Fitts’s law.'
      ]
    }
  },
  research: {
    id: 'research',
    name: 'Trend research',
    heading: 'Every trend can become a post in one click',
    clip: 'Walkthrough: trending stories, then competitor tracking',
    decision: {
      before: 'Research tools end at a list of links',
      now: 'Each story has a Post button',
      why: 'Finding an idea and using it happen in one place'
    },
    screens: [
      { id: 'trends', name: 'Trends', text: 'News for this brand, each with a Post button' },
      { id: 'competitors', name: 'Competitors', text: 'Followers, posts per week and engagement' }
    ],
    notes: [{ text: 'All competitors in one table' }],
    more: {
      label: 'What the Post button does',
      text: ['Each trending story has a Post button that opens Create Post with the story as the brief. The Competitors page sits next to it, with followers, frequency and engagement in one table.']
    }
  },
  agency: {
    id: 'agency',
    name: 'Agency workspace',
    heading: 'Every client on one home screen',
    clip: 'Walkthrough: agency overview, tasks, calendar, team roles and the library',
    decision: {
      before: 'An agency was treated as one big user',
      now: 'Home shows every client, with roles set per brand',
      why: 'Approvals don’t get lost, and people only see their own clients',
      law: 'Least privilege'
    },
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
    notes: [{ text: 'Switch between a board and a calendar' }],
    more: {
      label: 'How an agency works in it',
      text: [
        'An agency runs many clients at once, so home shows today’s posts and pending approvals across brands. Roles are set per brand: a designer on one brand can’t see another client’s drafts. This is least privilege: each person can open only what their work needs.',
        'Clients and teammates are added during setup, so day one is useful. Tasks show as a board or a calendar, the same data for different ways to plan, and every report can be exported.'
      ]
    }
  }
};

/* ---------- 5. Iterations ---------- */

// Every version is a frame from my Figma file. The ring on each is placed in src/pages/Sylus.jsx.
export const ITERATIONS = {
  heading: 'Four screens, from their first version to the final one',
  home: {
    name: 'Agency home',
    heading: 'From one lonely number to a calm overview',
    last: 'Final',
    items: [
      { id: 'iterations/home-1', name: 'One number', text: 'One number on top, and a lot of empty space' },
      { id: 'iterations/home-2', name: 'Four colours', text: 'Four numbers on top, and every card shouts' },
      { id: 'agency-overview', name: 'One dark button', text: 'Colour is left for the clients’ logos' }
    ]
  },
  planner: {
    name: 'Planner',
    heading: 'From cards without a question to four clear answers',
    last: 'Final',
    items: [
      { id: 'iterations/planner-1', name: 'No question', text: 'Three cards, with numbers too pale to read' },
      { id: 'iterations/planner-2', name: 'A question and a list', text: 'It asks how often, and adds 15 days' },
      { id: 'planner', name: 'The number first', text: 'How many posts is the first thing you see' }
    ]
  },
  space: {
    name: 'Workspace choice',
    heading: 'From a choice made for you to one you make',
    last: 'Final',
    items: [
      { id: 'iterations/space-1', name: 'Already ticked', text: 'Individual was picked before you read it' },
      { id: 'iterations/space-2', name: 'Five labelled steps', text: 'Nothing is ticked, and you can go back' },
      { id: 'workspace', name: 'One thin bar', text: 'Step 1 of 5, with a way to skip' }
    ]
  },
  brand: {
    name: 'Brand setup',
    heading: 'From files only to files or a link',
    last: 'Final',
    items: [
      { id: 'iterations/brand-1', name: 'Files only', text: 'No use if you have no brand files at hand' },
      { id: 'brand-upload', name: 'Files or a link', text: 'A website address is enough' }
    ]
  }
};

/* ---------- 6. UI kit ---------- */

// Real components cropped from the final screens, colours from those screens, and contrast ratios
// measured on the exported designs (WCAG 2.2).
export const KIT = {
  heading: 'The parts Sylus is built from, cropped from the final screens',
  colors: [
    { name: 'Charcoal', hex: '#232323', use: 'Primary buttons, active pills' },
    { name: 'Violet', hex: '#C56ED4', use: 'Gradient start' },
    { name: 'Rose', hex: '#EA6D99', use: 'Gradient end' },
    { name: 'Magenta', hex: '#AE00A1', use: 'Progress' },
    { name: 'Slate tint', hex: '#F1F5F9', use: 'Chips, active nav' },
    { name: 'Slate', hex: '#8D9CA7', use: 'Secondary text' }
  ],
  // span: how much of a row of six it takes. half: half a row is enough in a narrow window.
  components: [
    { img: 'dark-button', label: 'Primary button', span: 2, half: true },
    { img: 'nav-buttons', label: 'Back and gradient Continue', span: 4 },
    { img: 'text-input', label: 'Text input', span: 4 },
    { img: 'segmented', label: 'Segmented pills', span: 2, half: true },
    { img: 'hashtag-chips', label: 'Hashtag chips', span: 3, wide: true },
    { img: 'progress', label: 'Progress bar', span: 3 }
  ],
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

/* ---------- 7. Measuring ---------- */

// What I would track once the product is live. Nothing here was measured.
export const MEASURE = {
  heading: 'Not live yet, so here are five numbers I’d watch first',
  items: [
    { way: 'up', metric: 'Onboarding completion', text: 'From a pasted link to a finished brand' },
    { way: 'up', metric: 'AI brand kept as is', text: 'Can a link replace the long form?' },
    { way: 'down', metric: 'Time to first post', text: 'Do the four steps work?' },
    { way: 'up', metric: 'Planned posts published', text: 'Do three answers make a usable month?' },
    { way: 'down', metric: 'Client approval time', text: 'Does the agency home help?' }
  ],
  more: {
    label: 'What each number is, and why it matters',
    text: ['Sylus isn’t live yet, so there are no usage numbers. First I would measure onboarding drop-off, how often the AI brand is kept as is, and client approval time.'],
    items: [
      { name: 'Onboarding completion', text: 'People who paste a link and finish with a brand set up. Onboarding is the step most likely to lose people.' },
      { name: 'AI brand kept as is', text: 'Brands accepted without edits after reading the link. Tests whether learning the brand from a link replaces the long form.' },
      { name: 'Time to first post', text: 'Minutes from sign-up to the first post scheduled. Tests the four-step post flow.' },
      { name: 'Planned posts published', text: 'Share of posts from the monthly planner that go out. Shows whether three answers give a usable month of content.' },
      { name: 'Client approval time', text: 'Hours from draft to client sign-off in the Agency workspace. Tests the agency home built around clients.' }
    ]
  }
};

/* ---------- 8. Looking back ---------- */

export const REFLECTION = {
  heading: 'Fast work, but next time I’d talk to users first',
  columns: [
    {
      heading: 'What went well',
      sign: 'tick',
      items: ['30+ screens across two workspaces', 'Done in 1.5 months', 'A clear reason behind every decision']
    },
    {
      heading: 'What I’d do differently',
      sign: 'again',
      items: ['Call 3 marketers or agency owners in week 1', 'Test onboarding first, where people are most likely to leave']
    }
  ]
};
