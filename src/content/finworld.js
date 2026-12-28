// All copy for the Finworld case study (/work/finworld), in page order. Edit text here. The page is put
// together in src/pages/Finworld.jsx, and every chapter's figures are in src/components/finworld/tray/.
// What shows on the page is a few words at a time. `more` holds the longer version: it sits in a closed
// row under the part it belongs to. **Double stars** mark the few words a skimming reader should catch.

// The spreadsheet on the import screens, row by row. The page counts with it.
export const FILE = {
  name: 'Financials_Q1_2024.xlsx',
  columns: ['Date', 'Revenue', 'Cost', 'Profit', 'Margin %', 'Region', 'Category'],
  rows: [
    ['01-01-2024', 188449.78, 142912.62, 45537.16, 24.16, 'West', 'SMB'],
    ['02-01-2024', 297568.74, 206341.29, 91227.45, 30.66, 'East', 'Retail'],
    ['03-01-2024', 180994.29, 142428.84, 38565.45, 21.31, 'South', 'SMB'],
    ['04-01-2024', 468663.29, 296432.47, 172230.82, 36.75, 'South', 'SMB'],
    ['05-01-2024', 219222, 149043.9, 70178.1, 32.01, 'North', 'Retail'],
    ['06-01-2024', 130533.38, 80339.21, 50194.17, 38.45, 'East', 'SMB'],
    ['07-01-2024', 268158.54, 161669.74, 106488.8, 39.71, 'North', 'Enterprise'],
    ['08-01-2024', 264706.74, 196793.12, 67913.62, 25.66, 'South', 'SMB'],
    ['09-01-2024', 452400.7, 245792.21, 206608.49, 45.67, 'North', 'SMB'],
    ['10-01-2024', 256098.75, 177610.02, 78488.73, 30.65, 'West', 'Enterprise'],
    ['11-01-2024', 116205.04, 58762.77, 57442.27, 49.43, 'East', 'Enterprise'],
    ['12-01-2024', 104886.37, 68362.2, 36524.17, 34.82, 'North', 'Retail']
  ]
};

export const HERO = {
  title: 'Finworld',
  headline: 'Turn a spreadsheet into answers, without writing a formula',
  summary: [
    'Finworld is a financial modeling tool for beginners and experts. It turns a spreadsheet into clear charts, **without getting lost in formulas**.',
    'I designed it alone in a **55-\u2060hour design assignment** for a financial platform.'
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
  sheet: {
    alt: 'An imported spreadsheet that turns into the Finworld dashboard, with charts for revenue, net profit and cash',
    label: 'How much of the spreadsheet is shown as answers',
    hint: 'Drag the corner'
  },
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
  { id: 'problem', label: 'The problem' },
  { id: 'one-task', label: 'One task' },
  { id: 'process', label: 'Process' },
  { id: 'design', label: 'Design' },
  { id: 'iterations', label: 'Iterations' },
  { id: 'ui-kit', label: 'UI kit' },
  { id: 'try-it', label: 'Try it' },
  { id: 'testing', label: 'Testing' },
  { id: 'success-metrics', label: 'Success metrics' },
  { id: 'looking-back', label: 'Looking back' }
];

/* ---------- 1. Problem ---------- */

export const PROBLEM = {
  heading: 'Three problems, and two people who need opposite things',
  wrong: {
    name: 'What goes wrong',
    heading: 'Financial models are hard to read, learn and share',
    hint: 'Press a cell to look behind it',
    // front and back: what is in the cell, and what is behind it. The numbers come from FILE.
    items: [
      {
        name: 'Clarity',
        text: 'Formulas hide inside cells',
        label: 'Profit, all rows',
        front: '1021399.23',
        back: '=SUM(B2:B13)-SUM(C2:C13)'
      },
      {
        name: 'Learning',
        text: 'Too steep for beginners',
        label: 'Margin in the North',
        front: '=SUMIFS(D2:D13,F2:F13,"North")/SUMIFS(B2:B13,F2:F13,"North")',
        back: '40.2%'
      },
      {
        name: 'Teamwork',
        text: 'Copies clash, so nothing gets reused',
        label: 'One file',
        files: ['Financials_Q1_2024.xlsx', 'Financials_Q1_2024 (1).xlsx', 'Financials_Q1_2024 final.xlsx', 'Financials_Q1_2024 final 2.xlsx']
      }
    ],
    more: {
      label: 'The three problems in full',
      items: [
        { name: 'Clarity', text: 'Formulas are buried in spreadsheets, so nobody sees how numbers connect.' },
        { name: 'Learning', text: 'Beginners get lost, while experts need full flexibility.' },
        { name: 'Teamwork', text: 'Files get copied and versions clash, so work can’t be reused.' }
      ]
    }
  },
  // The two people the design had to serve at once.
  users: {
    name: 'Users',
    heading: 'One product for two people at opposite ends',
    label: 'How much room each of them gets',
    hint: 'Drag the border. Most tools make room for one and squeeze the other',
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

/* ---------- 2. One task ---------- */

// One real task, start to end, so the reader sees what the product is for.
export const TASK = {
  heading: 'Riya asks one question, and gets an answer in four steps',
  label: 'The four steps of the task',
  question: { from: 'Riya', text: 'Will the company’s cash last 6 months?' },
  steps: [
    { id: 'upload', name: 'Upload', text: 'She drops in last quarter’s spreadsheet' },
    { id: 'preview', name: 'Check', text: '3 bad numbers and a missing date, flagged' },
    { id: 'map', name: 'Match', text: 'Her columns, matched to Finworld fields' },
    { id: 'dashboard', name: 'Answer', text: 'Nova warns that cash runs low in 6 months' }
  ]
};

/* ---------- 3. Process ---------- */

export const PROCESS = {
  heading: 'With no real users, every screen went back to two people on paper',
  part: { name: '55 hours, alone', heading: 'Five steps, and where they looped back' },
  stages: [
    { name: 'Problems', text: 'Three problems with financial models: clarity, learning, teamwork' },
    { name: 'Users', text: 'Riya the Explorer and Aryan the Builder, with opposite needs' },
    { name: 'One task', text: 'Will the company’s cash last 6 months? Start to end' },
    { name: 'Design', text: 'Import, dashboard, model builder and Nova, the AI helper' },
    { name: 'Test plan', text: '5 junior and 3 senior analysts, one task under 3 minutes' }
  ],
  // from, to: stages, counted from 0. A planned loop hasn't happened yet, so its line is dotted.
  loops: [
    {
      from: 3,
      to: 1,
      name: 'Design, back to Users',
      text: 'Every screen went back to Riya and Aryan: does a beginner see the answer, and does an expert keep control?'
    },
    {
      from: 4,
      to: 0,
      planned: true,
      name: 'Next loop, planned',
      text: 'Check the three problems with 3 real analysts, then test import with real, messy files.'
    }
  ],
  more: {
    label: 'Why the loops ran on paper',
    text: [
      'A 55-hour solo sprint with no real users to test with. So the loops ran against my two users on paper, and the next one is planned with real analysts.'
    ]
  }
};

/* ---------- 4. Design ---------- */

// Each part: something to try, its real screen, and the decision behind it: what tools usually do, what
// Finworld does, why, and what that costs. `notes` are the smaller decisions, tied to the screen by lines.
export const DESIGN = {
  heading: 'Four tools, one design language',
  // The names of the four sides of a decision.
  sides: { before: 'Usually', now: 'In Finworld', why: 'Why', cost: 'The cost' },
  importing: {
    id: 'import',
    name: 'Import',
    heading: 'Mistakes are caught at import, before they reach a chart',
    // What happens to three charts when two columns are matched the wrong way round.
    match: {
      file: 'Your file',
      fields: 'Finworld field',
      columns: [
        { name: 'Revenue', field: 'Revenue' },
        { name: 'Total Cost', field: 'Cost of Goods Sold' }
      ],
      bars: ['Revenue', 'Cost', 'Profit'],
      swap: 'Match them the wrong way',
      back: 'Match them right',
      right: 'Matched right, the file shows a profit',
      wrong: 'Swapped, the same file shows a loss'
    },
    screen: { id: 'map', name: 'Map columns', text: 'Each column in the file, matched to a Finworld field' },
    first: {
      heading: 'The two steps before it',
      items: [
        { name: 'Upload', text: 'A file, a cloud drive or a database, with tips beside the drop zone' },
        { name: 'Preview', text: 'Bad numbers and gaps, flagged before anything is built' },
        { name: 'On every step', text: 'Save and continue later' }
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
    // The numbers of the live app, and how far each one can be moved.
    play: {
      question: 'Are we making money?',
      yes: 'Yes, {n} after tax',
      no: 'No, we lose {n}',
      inputs: [
        { id: 'price', name: 'Price per unit', value: 1200, min: 400, max: 2000, step: 50 },
        { id: 'units', name: 'Units sold', value: 5000, min: 500, max: 9500, step: 250, count: true }
      ],
      fold: 'Advanced inputs',
      advanced: [
        { id: 'variable', name: 'Variable cost per unit', value: 600, min: 100, max: 1500, step: 50 },
        { id: 'fixed', name: 'Fixed cost', value: 800000, min: 0, max: 3000000, step: 100000 },
        { id: 'tax', name: 'Tax rate', value: 25, min: 0, max: 40, step: 5, percent: true }
      ],
      bars: { revenue: 'Revenue', costs: 'Costs', net: 'Net profit' }
    },
    screen: { id: 'dashboard', name: 'Dashboard', text: 'Key numbers on top, what drives them on the left' },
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
    // from: the blocks a block is worked out from. The values are worked out from the dashboard's inputs.
    trace: {
      hint: 'Press a block to trace it',
      groups: ['Inputs', 'Calculations', 'Output'],
      blocks: [
        { id: 'price', group: 0, name: 'Price per unit' },
        { id: 'units', group: 0, name: 'Units sold' },
        { id: 'variable', group: 0, name: 'Variable cost per unit' },
        { id: 'fixed', group: 0, name: 'Fixed cost' },
        { id: 'tax', group: 0, name: 'Tax rate' },
        { id: 'margin', group: 1, name: 'Gross margin', from: ['price', 'variable'], formula: '(Price per unit − Variable cost per unit) ÷ Price per unit' },
        { id: 'revenue', group: 1, name: 'Total revenue', from: ['price', 'units'], formula: 'Price per unit × Units sold' },
        {
          id: 'ebitda',
          group: 1,
          name: 'EBITDA',
          from: ['revenue', 'units', 'variable', 'fixed'],
          formula: 'Total revenue − Variable cost per unit × Units sold − Fixed cost'
        },
        { id: 'net', group: 2, name: 'Net profit', from: ['ebitda', 'tax'], formula: 'EBITDA × (1 − Tax rate)' }
      ]
    },
    screen: { id: 'model', name: 'Model Analysis', text: 'Inputs, calculations and outputs, with the formula editor below' },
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
    suggest: {
      cell: 'Net profit margin',
      empty: 'Not calculated',
      value: '27.5%',
      who: 'Nova',
      text: 'Net profit ÷ Total revenue',
      used: 'Uses ₹16,50,000 and ₹60,00,000',
      apply: 'Apply',
      dismiss: 'Dismiss',
      applied: 'You applied it',
      dismissed: 'You dismissed it, so nothing changed',
      undo: 'Undo'
    },
    placesHeading: 'It sits beside the numbers, on every screen',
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

/* ---------- 5. Iterations ---------- */

// Every version is a frame from my Figma file. Where the ring on each stands is in Iterations.jsx.
export const ITERATIONS = {
  heading: 'The dashboard took four versions, the home page three',
  history: 'Version history',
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

/* ---------- 6. UI kit ---------- */

// Real components cropped from the final screens, and colours from those screens and the coded prototype.
export const KIT = {
  heading: 'The parts all four tools share',
  colour: { name: 'Colours', heading: 'Pick two, and see if people can read them' },
  sides: ['Text', 'Behind it'],
  sample: 'Net profit ₹16,50,000',
  levels: ['Too hard to read', 'Large text only', 'Passes AA', 'Passes AAA'],
  parts: { name: 'Components', heading: 'Cropped from the final screens' },
  colors: [
    { name: 'Finworld blue', hex: '#2266FF', use: 'Primary buttons, sidebar, links' },
    { name: 'Ink', hex: '#1D2134', use: 'Headings and text' },
    { name: 'Muted', hex: '#6B7280', use: 'Helper text' },
    { name: 'Canvas', hex: '#F6F8FC', use: 'Panels' },
    { name: 'Success green', hex: '#269C74', use: 'Mapped, positive change' },
    { name: 'Line', hex: '#E5E7EB', use: 'Borders, dividers' }
  ],
  components: [
    { img: 'stepper', label: 'Step tabs' },
    { img: 'progress-bars', label: 'Progress bars' },
    { img: 'mapping-rows', label: 'Column mapping row' },
    { img: 'buttons', label: 'Secondary and primary buttons' },
    { img: 'search', label: 'Search' },
    { img: 'status-legend', label: 'Status legend' }
  ],
  // The three pairs the screens use, as places in the list of colours. White comes last.
  contrast: [
    { what: 'Headings and text', pair: [1, 6] },
    { what: 'Helper text', pair: [2, 6] },
    { what: 'Blue buttons', pair: [6, 0] }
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

/* ---------- 7. Try it ---------- */

export const TRY = {
  heading: 'Click it, open it or watch it',
  first: { name: 'Prototype', heading: 'The real screens, the way a user would see them' },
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

/* ---------- 8. Testing ---------- */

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
  // The results sheet, still empty. fits: the goals that count for this group.
  sheet: {
    who: [
      { n: 5, name: 'Junior', fits: [0, 1] },
      { n: 3, name: 'Senior', fits: [0, 2] }
    ],
    goals: [
      { name: 'Can tell if the cash lasts 6 months', goal: '3 min' },
      { name: 'Imports without help', goal: '4 of 5' },
      { name: 'Finds the advanced settings alone', goal: '3 of 3' }
    ],
    total: 'Goal',
    empty: 'Not tested yet'
  }
};

/* ---------- 9. Success metrics ---------- */

// What I would track once the product is live. Nothing here was measured. way: where each number should go.
export const METRICS = {
  heading: 'Five numbers to watch once it’s live',
  part: { name: 'What to measure', heading: 'Each one checks a decision above' },
  items: [
    {
      way: 'down',
      name: 'Time to first dashboard',
      text: 'Under 3 minutes is the promise',
      full: 'Minutes from file upload to the first chart. The core promise: a spreadsheet becomes answers, with a target of under 3 minutes.'
    },
    {
      way: 'up',
      name: 'Import without help',
      text: 'Does the Map columns step work?',
      full: 'Imports that finish the Map columns step with no errors or support. Tests the Map columns step and flagging data issues before modeling.'
    },
    {
      way: 'up',
      name: 'Beginner activation',
      text: 'A real question answered on day one',
      full: 'New users like Riya who answer a real question in their first session. Checks that one dashboard works for beginners as well as experts.'
    },
    {
      way: 'up',
      name: 'Nova apply rate',
      text: 'Is the AI helper useful?',
      full: 'Nova suggestions applied, compared with dismissed. Shows whether the AI helper is useful while people stay in control.'
    },
    {
      way: 'up',
      name: 'Model reuse',
      text: 'Fewer copied files',
      full: 'Models built from saved data sources or shared with a teammate. Tests the teamwork problem: fewer copied files and clashing versions.'
    }
  ],
  note: 'There were no real users in the sprint, so these are the numbers I would track first.'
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
