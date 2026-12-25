// All copy for the Finworld case study (/work/finworld), in page order. Edit text here. The page is put
// together in src/pages/Finworld.jsx, which also says where the numbered notes sit on the screens.
// What shows on the page is a few words at a time. `more` holds the longer version: it sits in a closed
// row under the part it belongs to. **Double stars** mark the few words a skimming reader should catch.

export const HERO = {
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
    { label: 'Try the prototype', to: '#try-it' },
    { label: 'Open the live app', to: 'https://finworld-phi.vercel.app' }
  ],
  alt: 'An imported spreadsheet in front of the Finworld dashboard, with charts for revenue, net profit and cash',
  // The whole story, for someone who reads nothing else.
  story: [
    { label: 'The problem', text: 'Financial models are hard to read, share and learn' },
    { label: 'The constraint', text: 'Working alone, with no company data and no users to test with' },
    { label: 'The solution', text: 'Beginners see answers, experts keep full control' },
    { label: 'The result', text: 'Import, model, dashboard and an AI helper, end to end' }
  ],
  numbers: [
    { value: '4 tools', name: 'dashboard, model, import, AI' },
    { value: '2 users', name: 'beginner and expert, one product' },
    { value: '4 versions', name: 'drawn for the dashboard' },
    { value: '3 minutes', name: 'target from file to dashboard' }
  ]
};

// The bar that follows the reader down the page. Each id is a chapter below.
export const CHAPTERS = [
  { id: 'decisions', label: 'Decisions' },
  { id: 'try-it', label: 'Prototype' },
  { id: 'problem', label: 'Problem' },
  { id: 'one-task', label: 'One task' },
  { id: 'process', label: 'Process' },
  { id: 'design', label: 'Design' },
  { id: 'iterations', label: 'Iterations' },
  { id: 'ui-kit', label: 'UI kit' },
  { id: 'testing', label: 'Testing' },
  { id: 'success-metrics', label: 'Success metrics' },
  { id: 'looking-back', label: 'Looking back' }
];

/* ---------- 1. Decisions ---------- */

// Each links to the part of the design that explains it.
export const DECISIONS = {
  heading: 'Three choices that shaped Finworld, and three smaller ones',
  big: [
    {
      id: 'one-dashboard',
      to: 'dashboard',
      title: 'One dashboard for beginners and experts',
      text: 'Otherwise they would need two different tools'
    },
    {
      id: 'answers-first',
      to: 'dashboard',
      title: 'Answers first: revenue, profit, cash',
      text: 'Are we making money, and will the cash last?'
    },
    {
      id: 'ai-beside',
      to: 'nova',
      title: 'AI in a panel beside the work',
      text: 'In a new tab, it loses sight of the numbers'
    }
  ],
  smallerHeading: 'Three smaller ones, all at import',
  smaller: [
    { text: 'A Map columns step', to: 'import' },
    { text: 'Data issues flagged before modeling', to: 'import' },
    { text: 'Save and continue later on every step', to: 'import' }
  ]
};

/* ---------- 2. Prototype ---------- */

export const TRY = {
  heading: 'Click it, open it or watch it',
  first: { name: 'Click through it', heading: 'The real screens, the way a user would see them' },
  title: 'Finworld prototype',
  live: {
    name: 'Live app',
    heading: 'A working first version, which I coded with AI tools',
    alt: 'The live Finworld app: a dashboard with revenue, margin and profit charts, built from a template',
    steps: ['Upload a spreadsheet', 'It builds the dashboard', 'Nova guides you along the way'],
    link: { label: 'Open the live app', to: 'https://finworld-phi.vercel.app' },
    more: {
      label: 'What this version is for',
      text: [
        'I turned the whole idea into a working app, coding it with AI tools. Upload an Excel or CSV file and it builds the dashboard, and Nova, the AI helper, guides you along the way.',
        'It is a basic first version, built to test that the ideas work.'
      ]
    }
  },
  film: {
    name: 'Walkthrough video',
    heading: 'I walk you through it in just under 4 minutes',
    label: 'Narrated walkthrough of Finworld'
  }
};

/* ---------- 3. Problem ---------- */

// The three problems behind the project. Each part of the design below names which of these it solves.
export const PROBLEM = {
  heading: 'Three problems, and two people who need opposite things',
  first: {
    name: 'What goes wrong',
    heading: 'Financial models are hard to read, learn and share',
    more: {
      label: 'The three problems in full',
      items: [
        { name: 'Clarity', text: 'Formulas are buried in spreadsheets, so nobody sees how numbers connect.' },
        { name: 'Learning', text: 'Beginners get lost, while experts need full flexibility.' },
        { name: 'Teamwork', text: 'Files get copied and versions clash, so work can’t be reused.' }
      ]
    }
  },
  items: [
    { id: 'clarity', name: 'Clarity', text: 'Formulas hide inside cells' },
    { id: 'learning', name: 'Learning', text: 'Too steep for beginners' },
    { id: 'teamwork', name: 'Teamwork', text: 'Copies clash, so nothing gets reused' }
  ],
  // The two people the design had to serve at once.
  users: {
    name: 'Users',
    heading: 'One product for two people at opposite ends',
    middle: 'Finworld',
    ends: [
      { name: 'Riya, the Explorer', text: 'Junior investment analyst' },
      { name: 'Aryan, the Builder', text: 'Senior financial analyst' }
    ],
    // What each of them would say, side by side.
    pairs: [
      { name: 'Thinks in', a: ['Ideas', 'Outcomes'], b: ['Logic', 'Structure'] },
      { name: 'Needs', a: ['Templates', 'Guidance', 'Clear outputs'], b: ['Custom formulas', 'Reusable parts', 'Version control'] }
    ]
  }
};

/* ---------- 4. One task ---------- */

// One real task, start to end, so the reader sees what the product is for.
export const TASK = {
  heading: 'Riya asks one question, and gets an answer in four steps',
  question: { from: 'Riya', text: 'Will the company’s cash last 6 months?' },
  steps: [
    { id: 'upload', name: 'Upload', text: 'She drops in last quarter’s spreadsheet' },
    { id: 'preview', name: 'Check', text: '3 bad numbers and a missing date, flagged' },
    { id: 'map', name: 'Match', text: 'Her columns, matched to Finworld fields' },
    { id: 'dashboard', name: 'Answer', text: 'Nova warns that cash runs low in 6 months' }
  ]
};

/* ---------- 5. Process ---------- */

export const PROCESS = {
  heading: 'With no real users, every screen went back to two people on paper',
  stages: [
    { name: 'Problems', text: 'Three problems with financial models: clarity, learning, teamwork' },
    { name: 'Users', text: 'Riya the Explorer and Aryan the Builder, with opposite needs' },
    { name: 'One task', text: 'Will the company’s cash last 6 months? Start to end' },
    { name: 'Design', text: 'Import, dashboard, model builder and Nova, the AI helper' },
    { name: 'Test plan', text: '5 junior and 3 senior analysts, one task under 3 minutes' }
  ],
  // from, to: stages, counted from 0. A planned loop hasn't happened yet, so its line is dotted.
  loops: [
    { from: 3, to: 1 },
    { from: 4, to: 0, planned: true }
  ],
  more: {
    label: 'Where it looped back, and why',
    text: [
      'A 55-hour solo sprint with no real users to test with. So the loops ran against my two users on paper, and the next one is planned with real analysts.'
    ],
    items: [
      { name: 'Design, back to Users', text: 'Every screen went back to Riya and Aryan: does a beginner see the answer, and does an expert keep control?' },
      { name: 'Next loop', text: 'Check the three problems with 3 real analysts, then test import with real, messy files.' }
    ]
  }
};

/* ---------- 6. Design ---------- */

// Each part: its screens, the problem it solves (an id from PROBLEM above), and the decision behind it.
// `notes` are the smaller decisions, numbered on the screens.
export const DESIGN = {
  heading: 'Four tools, one design language',
  importing: {
    id: 'import',
    name: 'Import',
    heading: 'Mistakes are caught at import, before they reach a chart',
    solves: 'clarity',
    screens: [{ id: 'map', name: 'Map columns', text: 'Each column in the file, matched to a Finworld field' }],
    first: {
      heading: 'The two steps before it',
      screens: [
        { id: 'upload', name: 'Upload', text: 'A file, a cloud drive or a database' },
        { id: 'preview', name: 'Preview', text: 'Bad numbers and gaps, flagged' }
      ],
      notes: [
        { text: 'Tips sit beside the drop zone' },
        { text: 'Save and continue later, on every step' },
        { text: 'Problems show before anything is built' }
      ]
    },
    decision: {
      before: 'Tools guess what each column means',
      now: 'You match each column, with problems flagged',
      why: 'One wrongly read column breaks every chart after it',
      cost: 'One more step, even for clean files'
    },
    more: {
      label: 'The four steps, and why I added “Map columns”',
      text: [
        'A four-step import: upload, preview, map columns, confirm. Nova sits beside each step.',
        'One wrongly read column breaks every chart after it. Most tools guess what each column means and move on. In Finworld, each column is matched to a field after preview, with problems flagged.'
      ],
      items: [
        { name: 'Upload', text: 'Drag in a spreadsheet or import from Drive, OneDrive or a database. Tips for a clean upload sit beside the drop zone.' },
        { name: 'Preview', text: 'Detected issues like invalid numbers and missing values, before anything is built.' },
        { name: 'Map columns', text: 'Each file column matched to a Finworld field.' }
      ]
    }
  },
  dashboard: {
    id: 'dashboard',
    name: 'Dashboard',
    heading: 'Beginners see answers, experts keep control',
    solves: 'learning',
    screens: [{ id: 'dashboard', name: 'Dashboard', text: 'Key numbers on top, what drives them on the left' }],
    notes: [
      { text: 'Revenue, profit and cash come first' },
      { text: 'Change an input, and the charts follow' }
    ],
    decision: {
      before: 'Tools hide what experts need, or scare beginners',
      now: 'One dashboard, with the advanced inputs folded away',
      why: 'Teams share one screen, and beginners grow into it',
      cost: 'One more click for experts'
    },
    more: {
      label: 'Why these numbers, and why one screen',
      text: [
        'Revenue, net profit and cash forecast sit across the top, with drivers on the left and insights below. They come first, since every model asks: are we making money, and will the cash last?',
        'Changing an input updates the charts, so people see cause and effect.',
        'Tools either hide the controls experts need, or show them all and scare beginners. Here the key numbers stay open and the advanced inputs fold into side panels. Teams share one screen, and beginners grow into the panels. Experts need one extra click.'
      ]
    }
  },
  model: {
    id: 'model',
    name: 'Financial model',
    heading: 'Anyone can trace where a number comes from',
    solves: 'clarity',
    screens: [{ id: 'model', name: 'Model Analysis', text: 'Inputs, calculations and outputs, with the formula editor below' }],
    notes: [
      { text: 'Data sources stay in a list, to reuse in other models' },
      { text: 'The audit trail shows who changed what' }
    ],
    decision: {
      before: 'Formulas live inside cells, out of sight',
      now: 'Inputs, calculations and outputs, as connected blocks',
      why: 'The logic is visible, and experts still write their own formulas'
    },
    more: {
      label: 'How the model screen works',
      text: [
        'In a spreadsheet, you can’t see how one number feeds another. Formulas live inside cells, so the logic is invisible.',
        'Model Analysis shows inputs, calculations and outputs in three columns of connected blocks, with a formula editor, an audit trail and a dependencies view. Data sources live in a side list, so they can be reused across models.'
      ]
    }
  },
  nova: {
    id: 'nova',
    name: 'AI helper',
    heading: 'Nova suggests, and people decide',
    solves: 'learning',
    screens: [
      { id: 'upload', name: 'During import', text: 'Tips for this step' },
      { id: 'model', name: 'In the model', text: 'Calculations to try' },
      { id: 'dashboard', name: 'On the dashboard', text: 'Risks to look at' }
    ],
    decision: {
      before: 'An AI chat in a new tab',
      now: 'A panel beside the numbers',
      why: 'Answers come in context, and nothing changes until you apply it',
      cost: 'Less room for long chats'
    },
    more: {
      label: 'What Nova does',
      text: [
        'Beginners don’t know which formula to write or what a number means. Nova suggests formulas, explains numbers and spots risks, like cash running low.',
        'AI chat in a new tab loses sight of the numbers being asked about. Nova sits beside the model. It suggests, you apply, and it shows the numbers it used. Nothing changes until the person applies it.'
      ]
    }
  }
};

/* ---------- 7. Iterations ---------- */

// Every version is a frame from my Figma file. The ring on each is placed in src/pages/Finworld.jsx.
export const ITERATIONS = {
  heading: 'The dashboard took four versions, the home page three',
  dashboard: {
    name: 'Dashboard',
    heading: 'From a wall of charts to three numbers first',
    last: 'Final',
    items: [
      { id: 'iterations/dashboard-1', name: 'All charts, no order', text: 'Numbers sit on the charts, and one chart shows twice' },
      { id: 'iterations/dashboard-2', name: 'Answers on top', text: 'Revenue, profit and cash lead the page' },
      { id: 'iterations/dashboard-3', name: 'Inputs beside the charts', text: 'Change a number and see what it does' },
      { id: 'screens/dashboard', name: 'Room for every tool', text: 'The menu shrinks to icons, and search is always there' }
    ]
  },
  home: {
    name: 'Home',
    heading: 'From an empty page to three ways to start',
    last: 'Final',
    items: [
      { id: 'iterations/home-1', name: 'Only a menu', text: 'Nothing tells you what to do first' },
      { id: 'iterations/home-2', name: 'Three ways to start', text: 'New model, import data or pick a template' },
      { id: 'screens/home', name: 'A menu in groups', text: 'Build, analyze, collaborate, in the order of the work' }
    ]
  }
};

/* ---------- 8. UI kit ---------- */

// Real components cropped from the final screens, colours from those screens and the coded prototype,
// and contrast ratios measured on the exported designs.
export const KIT = {
  heading: 'The parts all four tools share, cropped from the final screens',
  colors: [
    { name: 'Finworld blue', hex: '#2266FF', use: 'Primary buttons, sidebar, links' },
    { name: 'Ink', hex: '#1D2134', use: 'Headings and text' },
    { name: 'Muted', hex: '#6B7280', use: 'Helper text' },
    { name: 'Canvas', hex: '#F6F8FC', use: 'Panels' },
    { name: 'Success green', hex: '#269C74', use: 'Mapped, positive change' },
    { name: 'Line', hex: '#E5E7EB', use: 'Borders, dividers' }
  ],
  // span: how much of a row of six it takes. half: half a row is enough in a narrow window.
  components: [
    { img: 'buttons', label: 'Secondary and primary buttons', span: 3, half: true },
    { img: 'search', label: 'Search', span: 3, half: true },
    { img: 'stepper', label: 'Step tabs', span: 4, wide: true },
    { img: 'progress-bars', label: 'Progress bars', span: 2, half: true },
    { img: 'mapping-rows', label: 'Column mapping row', span: 3.5, wide: true },
    { img: 'status-legend', label: 'Status legend', span: 2.5, half: true }
  ],
  contrast: [
    { what: 'Headings and text', pair: ['#1D2134', '#FFFFFF'], ratio: '15.9:1', result: 'Passes AAA' },
    { what: 'Helper text', pair: ['#6B7280', '#FFFFFF'], ratio: '4.8:1', result: 'Passes AA' },
    { what: 'Blue buttons', pair: ['#FFFFFF', '#2266FF'], ratio: '4.8:1', result: 'Passes AA' }
  ],
  more: {
    label: 'The accessibility checks I ran',
    items: [
      { name: 'Button contrast', text: 'White on blue is 4.8:1, just above the 4.5:1 that AA asks for. No lighter blue for text buttons.' },
      { name: 'Not colour alone', text: 'Mapping status uses an icon, a word and a count (Mapped, Required, Missing, Skipped), and change badges use an arrow as well as green or red.' },
      { name: 'Click targets', text: 'The smallest controls, the + and − steppers, are about 28px, above the WCAG 2.2 minimum of 24px.' }
    ]
  }
};

/* ---------- 9. Testing ---------- */

export const TESTING = {
  heading: 'Not tested yet, so here is the plan',
  first: {
    name: 'Test plan',
    heading: 'Eight analysts, one task, three minutes',
    more: {
      label: 'The plan in full',
      text: ['There were no real users in the sprint, so **this is still a plan**.'],
      items: [
        { name: 'Who', text: '5 junior analysts like Riya and 3 senior analysts like Aryan.' },
        { name: 'Task', text: 'Import a spreadsheet and tell if cash lasts 6 months, in under 3 minutes.' },
        { name: 'Success', text: '4 of 5 beginners import without help, and experts find advanced settings alone.' }
      ]
    }
  },
  who: [
    { n: 5, name: 'junior analysts' },
    { n: 3, name: 'senior analysts' }
  ],
  goals: [
    { time: '3 min', name: 'From a file to an answer', text: 'Will the cash last 6 months?' },
    { n: 4, of: 5, name: '4 of 5 beginners', text: 'Import without help' },
    { n: 3, group: 2, name: 'The experts', text: 'Find the advanced settings alone' }
  ],
  // What I would track once the product is live. Nothing here was measured.
  metrics: {
    name: 'What to measure',
    heading: 'Five numbers to watch once it’s live',
    items: [
      { way: 'down', metric: 'Time to first dashboard', text: 'Under 3 minutes is the promise' },
      { way: 'up', metric: 'Import without help', text: 'Does the Map columns step work?' },
      { way: 'up', metric: 'Beginner activation', text: 'A real question answered on day one' },
      { way: 'up', metric: 'Nova apply rate', text: 'Is the AI helper useful?' },
      { way: 'up', metric: 'Model reuse', text: 'Fewer copied files' }
    ],
    more: {
      label: 'What each number is, and why it matters',
      text: ['There were no real users in the sprint, so these are the numbers I would track first, each tied to a decision above.'],
      items: [
        { name: 'Time to first dashboard', text: 'Minutes from file upload to the first chart. The core promise: a spreadsheet becomes answers, with a target of under 3 minutes.' },
        { name: 'Import without help', text: 'Imports that finish the Map columns step with no errors or support. Tests the Map columns step and flagging data issues before modeling.' },
        { name: 'Beginner activation', text: 'New users like Riya who answer a real question in their first session. Checks that one dashboard works for beginners as well as experts.' },
        { name: 'Nova apply rate', text: 'Nova suggestions applied, compared with dismissed. Shows whether the AI helper is useful while people stay in control.' },
        { name: 'Model reuse', text: 'Models built from saved data sources or shared with a teammate. Tests the teamwork problem: fewer copied files and clashing versions.' }
      ]
    }
  }
};

/* ---------- 10. Looking back ---------- */

export const REFLECTION = {
  heading: 'A clear structure, but no real users yet',
  columns: [
    {
      heading: 'What went well',
      sign: 'tick',
      items: ['Two clear users shaped every screen', 'One design language across four tools', 'A full flow, import to insight, in 55 hours']
    },
    {
      heading: 'What I’d do differently',
      sign: 'again',
      items: ['Talk to 3 real analysts first', 'Check the three problems with them before solving them', 'Test import with real, messy files']
    }
  ]
};
