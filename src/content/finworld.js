// All copy for the Finworld case study (/work/finworld). Same shape as Sylus and Grub'n Grab: a hook,
// numbers, an overview, one real task walked through, then each tool told as a decision tied to the
// problem it solves. Screens are keys into src/assets/finworld/screens.

export const INTRO = {
  title: 'Finworld, a financial modeling tool for beginners and experts',
  tags: ['Design assignment', 'FinTech', 'Web app'],
  hook: 'Turn a spreadsheet into answers, without writing a formula.',
  stats: [
    { value: '55 hrs', label: 'solo design sprint' },
    { value: '4 tools', label: 'dashboard, model, import, AI' },
    { value: '2 users', label: 'beginner and expert, one product' },
    { value: '3 min', label: 'target from file to dashboard' }
  ],
  overview: [
    { label: 'Problem', text: 'Financial models are hard to read, share and learn.' },
    { label: 'Solution', text: 'One tool where beginners see answers and experts keep full control.' },
    { label: 'Result', text: 'Import, model, dashboard and an AI helper, designed end to end.' }
  ],
  paragraphs: [
    'Finworld helps analysts build financial models and read them as clear charts, **without getting lost in spreadsheet formulas**.',
    'It was a **55-hour design assignment** for a financial platform. I worked alone, with no real company data and no users to test with.'
  ],
  facts: [
    { label: 'Role', value: 'Solo product designer' },
    { label: 'Timeline', value: '55 hours' },
    { label: 'Type', value: 'Design assignment' }
  ]
};

export const DECISIONS = {
  strategic: ['One dashboard for beginners and experts', 'Answers first: revenue, profit, cash', 'AI in a side panel beside the work'],
  micro: ['A Map columns step at import', 'Data issues flagged before modeling', 'Save and continue later on every step']
};

// The three problems behind the project. Each decision below names which of these it solves.
export const ISSUES = {
  title: 'Three problems with financial models today',
  items: [
    { theme: 'Clarity', text: 'Formulas are buried in spreadsheets, so nobody sees how numbers connect.' },
    { theme: 'Learning', text: 'Beginners get lost, while experts need full flexibility.' },
    { theme: 'Teamwork', text: 'Files get copied and versions clash, so work can’t be reused.' }
  ]
};

// The two people the design had to serve at once.
export const USERS = {
  title: 'Two users, opposite needs',
  items: [
    { name: 'Riya, the Explorer', role: 'Junior investment analyst', thinks: 'Thinks in ideas and outcomes.', needs: 'Templates, guidance and outputs she can read.' },
    { name: 'Aryan, the Builder', role: 'Senior financial analyst', thinks: 'Thinks in logic and structure.', needs: 'Custom formulas, reusable parts and version control.' }
  ]
};

// One real task, start to end, so the reader sees what the product is for.
export const TASK = {
  title: 'One task, start to end',
  question: 'Riya needs to know: will the company’s cash last 6 months?',
  steps: [
    { label: 'Upload', text: 'She drops in last quarter’s spreadsheet.' },
    { label: 'Check', text: 'Finworld flags 3 bad numbers and a missing date.' },
    { label: 'Match', text: 'She matches her columns to Finworld fields.' },
    { label: 'Answer', text: 'The dashboard shows cash forecast at the top. Nova warns cash runs low in 6 months.' }
  ]
};

export const FEATURES = [
  {
    id: 'fw-import',
    title: 'Getting data in',
    what: 'A four-step import: upload, preview, map columns, confirm. Nova sits beside each step.',
    solves: { theme: 'Clarity', problem: 'One wrongly read column breaks every chart after it.' },
    decision: {
      hook: 'Add a “Map columns” step',
      before: 'Most tools guess what each column means and move on.',
      decision: 'After preview, each column is matched to a Finworld field, with problems flagged.',
      result: '**Mistakes are caught at import**, before they reach a report. The cost is one more step, even for clean files.'
    },
    micro: ['Preview flags invalid numbers and missing values before anything is built.', 'Tips for a clean upload sit beside the drop zone.', 'Save & continue later on every step.'],
    screens: [
      { label: 'Upload', img: 'upload', alt: 'Upload: drag in a spreadsheet or import from Drive, OneDrive or a database' },
      { label: 'Preview', img: 'preview', alt: 'Preview: detected issues like invalid numbers and missing values' },
      { label: 'Map columns', img: 'map', alt: 'Map columns: each file column matched to a Finworld field' }
    ]
  },
  {
    id: 'fw-dashboard',
    title: 'The dashboard',
    what: 'Revenue, net profit and cash forecast across the top, with drivers on the left and insights below.',
    solves: { theme: 'Learning', problem: 'Beginners and experts would need two different tools.' },
    decision: {
      hook: 'One screen for beginners and experts',
      before: 'Tools either hide the controls experts need, or show them all and scare beginners.',
      decision: 'One dashboard. Key numbers stay open; advanced inputs fold into side panels.',
      result: '**Teams share one screen**, and beginners grow into the panels. Experts need one extra click.'
    },
    micro: ['Revenue, profit and cash come first, since every model asks: are we making money, and will the cash last?', 'Changing an input updates the charts, so people see cause and effect.'],
    screens: [
      { label: 'Dashboard', img: 'dashboard', alt: 'Dashboard: revenue, net profit and cash forecast on top, drivers on the left' },
      { label: 'Home', img: 'home', alt: 'Home: start a new model, import data or pick a template' }
    ]
  },
  {
    id: 'fw-model',
    title: 'Building the model',
    what: 'Model Analysis shows inputs, calculations and outputs as connected blocks, with a formula editor below.',
    solves: { theme: 'Clarity', problem: 'In a spreadsheet, you can’t see how one number feeds another.' },
    decision: {
      hook: 'Show the model as connected blocks',
      before: 'Formulas live inside cells, so the logic is invisible.',
      decision: 'Inputs, calculations and outputs sit in three columns, with an audit trail and dependencies view.',
      result: '**Anyone can trace where a number comes from.** Experts still write their own formulas.'
    },
    micro: ['Data sources live in a side list, so they can be reused across models.', 'An audit trail shows who changed what.'],
    screens: [{ label: 'Model', img: 'model', alt: 'Model Analysis: inputs, calculations and outputs, with the formula editor and Nova' }]
  },
  {
    id: 'fw-nova',
    title: 'Nova, the AI helper',
    what: 'Nova suggests formulas, explains numbers and spots risks, like cash running low.',
    solves: { theme: 'Learning', problem: 'Beginners don’t know which formula to write or what a number means.' },
    decision: {
      hook: 'Nova as a side panel',
      before: 'AI chat in a new tab loses sight of the numbers being asked about.',
      decision: 'Nova sits beside the model. It suggests, you apply, and it shows the numbers it used.',
      result: 'Questions get **answered in context**, and people stay in control. The trade-off is less room for long chats.'
    },
    micro: ['Nova only suggests; nothing changes until the person applies it.'],
    screens: [{ label: 'Nova', img: 'dashboard', alt: 'Nova on the dashboard: insights like “Cash reserves low in 6 months”' }]
  }
];

export const TEST = {
  title: 'How I would test it',
  text: 'There were no real users in the sprint, so **this is the plan, not a result**.',
  tasks: [
    'Who: 5 junior analysts like Riya and 3 senior analysts like Aryan.',
    'Task: import a spreadsheet and tell if cash lasts 6 months, in under 3 minutes.',
    'Success: 4 of 5 beginners import without help, and experts find advanced settings alone.'
  ]
};

export const REFLECTION = {
  title: 'Looking back',
  well: ['Two clear users shaped every screen.', 'One design language across four tools.', 'A full flow, import to insight, in 55 hours.'],
  differently: ['Talk to 3 real analysts first.', 'Check the three problems with them before solving them.', 'Test import with real, messy files.']
};

// What I would track once the product is live. Nothing here was measured; it was a design assignment.
export const METRICS = {
  intro: 'There were no real users in the sprint, so these are the numbers I would track first, each tied to a decision above.',
  items: [
    { metric: 'Time to first dashboard', what: 'Minutes from file upload to the first chart', why: 'The core promise: a spreadsheet becomes answers, with a target of under 3 minutes.' },
    { metric: 'Import without help', what: 'Imports that finish the Map columns step with no errors or support', why: 'Tests the Map columns step and flagging data issues before modeling.' },
    { metric: 'Beginner activation', what: 'New users like Riya who answer a real question in their first session', why: 'Checks that one dashboard works for beginners, not just experts.' },
    { metric: 'Nova apply rate', what: 'Nova suggestions applied, compared with dismissed', why: 'Shows whether the AI helper is useful while people stay in control.' },
    { metric: 'Model reuse', what: 'Models built from saved data sources or shared with a teammate', why: 'Tests the teamwork problem: fewer copied files and clashing versions.' }
  ]
};

// UI kit: real components cropped from the final Finworld screens, colours from those screens and the
// coded prototype, and contrast ratios measured on the exported designs (WCAG 2.2).
const fwKit = import.meta.glob('../assets/finworld/kit/*.webp', { eager: true, import: 'default' });
const fw = k => fwKit[`../assets/finworld/kit/${k}.webp`];
export const KIT = {
  intro: 'The parts the four tools share, cropped from the final screens, with the accessibility checks I ran on them.',
  colors: [
    { name: 'Finworld blue', hex: '#2266FF', use: 'Primary buttons, sidebar, links' },
    { name: 'Ink', hex: '#1D2134', use: 'Headings and text' },
    { name: 'Muted', hex: '#6B7280', use: 'Helper text' },
    { name: 'Canvas', hex: '#F6F8FC', use: 'Panels' },
    { name: 'Success green', hex: '#269C74', use: 'Mapped, positive change' },
    { name: 'Line', hex: '#E5E7EB', use: 'Borders, dividers' }
  ],
  components: [
    { img: fw('buttons'), label: 'Secondary and primary buttons' },
    { img: fw('search'), label: 'Search' },
    { img: fw('stepper'), label: 'Step tabs' },
    { img: fw('mapping-rows'), label: 'Column mapping row' },
    { img: fw('status-legend'), label: 'Status legend' },
    { img: fw('progress-bars'), label: 'Progress bars' }
  ],
  a11y: {
    contrast: [
      { what: 'White text on blue buttons', pair: ['#FFFFFF', '#2266FF'], ratio: '4.5:1', result: 'pass', note: 'Passes AA, just. No lighter blue for text buttons.' }
    ],
    notes: [
      'Not colour alone: mapping status uses an icon, a word and a count (Mapped, Required, Missing, Skipped), and change badges use an arrow as well as green or red.',
      'Click targets: the smallest controls, the + and − steppers, are about 28px, above the WCAG 2.2 minimum of 24px.'
    ]
  }
};
