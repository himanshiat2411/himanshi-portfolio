// All copy for the Earnings Season Desk case study (/work/earnings-season-desk), in page order. Edit text
// here. The page is put together in src/pages/EarningsDesk.jsx, and every chapter's figures are in
// src/components/earnings/tray/. What shows on the page is a few words at a time. `more` holds the longer
// version: it sits in a closed row under the part it belongs to.
// **Double stars** mark the few words a skimming reader should catch.

const PROTOTYPE = { label: 'Open the prototype', to: 'https://earnings-desk-cyan.vercel.app' };

export const HERO = {
  title: 'Earnings Season Desk',
  headline: 'AI reads the company results, a person checks and signs them',
  summary: [
    'When companies publish results, a research team has about **three hours** to see what changed. AI is faster, but its mistakes are hard to spot.',
    'I designed and built a desktop app for that morning, alone, in **48 hours**.'
  ],
  meta: [
    { label: 'My role', value: 'Solo designer' },
    { label: 'Timeline', value: '48 hours' },
    { label: 'Type', value: 'Design exercise' }
  ],
  actions: [PROTOTYPE, { label: 'Follow one morning', to: '#one-morning' }],
  // The mistake the whole app is built around. The page does the sums with these numbers.
  mistake: {
    label: 'Operating margin',
    unchecked: 'The AI’s number',
    checked: 'Checked by a person',
    forecast: 12.5,
    profit: 966,
    revenue: 9200,
    charge: 140,
    forecastLabel: 'Forecast',
    gap: 'points below the forecast',
    drag: 'Highlight the note the AI missed',
    hint: 'Drag the highlighter',
    paper: {
      company: 'VoltTech',
      kind: 'Press release, page 3',
      title: 'Profit and loss, ₹ crore',
      columns: ['Q3 FY26', 'Q2 FY26', 'Q3 FY25'],
      rows: [
        ['Revenue from operations', '9,200', '9,650', '9,480'],
        ['Other income', '85', '70', '66'],
        ['Total expenses (note 4)', '8,234', '8,420', '8,060'],
        ['Operating profit', '966', '1,230', '1,420'],
        ['Finance costs', '112', '108', '96'],
        ['Profit before tax', '939', '1,192', '1,390']
      ],
      note: 'Note 4: Total expenses include a one-time restructuring charge of ₹140 crore for closing the Pune plant.'
    }
  },
  // The whole story, for someone who reads nothing else.
  story: [
    { label: 'The problem', text: 'Nobody can see which numbers a person has checked' },
    { label: 'What I found', text: 'Four tools show the numbers, none shows who checked them' },
    { label: 'The solution', text: 'The source opens beside every AI number, and a person signs' },
    { label: 'The result', text: 'A working prototype, not yet tested with real analysts' }
  ],
  numbers: [
    { value: '5 places', name: 'to check for each company, now one' },
    { value: '4 tools', name: 'studied before drawing anything' },
    { value: '5 papers', name: 'read on when to trust AI' },
    { value: '3 versions', name: 'drawn before I built one' }
  ]
};

// The bar that follows the reader down the page. Each id is a chapter below.
export const CHAPTERS = [
  { id: 'problem', label: 'Problem' },
  { id: 'research', label: 'Research' },
  { id: 'process', label: 'Process' },
  { id: 'one-morning', label: 'One morning' },
  { id: 'design', label: 'Design' },
  { id: 'iterations', label: 'Iterations' },
  { id: 'try-it', label: 'Prototype' },
  { id: 'success-metrics', label: 'Success metrics' },
  { id: 'outcome', label: 'Outcome' }
];

/* ---------- 1. Problem ---------- */

export const PROBLEM = {
  heading: 'Three hours between the results and the market',
  // The first and the last minute of the morning. Every tick on the slide is one of them.
  from: { time: '05:58', name: 'First result' },
  to: { time: '09:15', name: 'Market opens' },
  first: {
    name: 'What goes wrong',
    heading: 'The work is scattered, gets missed and goes unchecked',
    more: {
      label: 'The three problems in full',
      text: [
        'The first big result lands at 05:58, and the market opens at 09:15. In between, the team has to answer three questions about every company. Did it do better or worse than expected? What does it say about the months ahead? Should we change our mind about it?'
      ],
      items: [
        {
          name: 'Scattered',
          text: 'The results are in a PDF, the forecasts in a terminal, the sums in Excel, the discussion in a team chat and the tracker in a spreadsheet. An analyst goes through all five for every company.'
        },
        {
          name: 'Missed',
          text: 'Who looks at which company is agreed in messages. Two people can study the same one while another has nobody, and the lead finds out late.'
        },
        {
          name: 'Unchecked',
          text: 'AI pulls the numbers out quickly, but it can misread a table. Nobody can see which numbers a person has looked at, or who that was.'
        }
      ]
    }
  },
  scattered: {
    name: 'Scattered',
    text: 'Five places to open for every company',
    label: 'Where an analyst has to look',
    ways: ['Today', 'In the app'],
    places: [
      { id: 'pdf', name: 'PDF', text: 'The results' },
      { id: 'terminal', name: 'Terminal', text: 'The forecasts', rows: [['REVENUE', '10,000'], ['OP MARGIN', '12.5%'], ['EPS', '15.8']] },
      { id: 'excel', name: 'Excel', text: 'The sums', rows: [['966', '9,200'], ['=A1/B1', '10.5%']] },
      { id: 'chat', name: 'Team chat', text: 'The discussion', rows: ['Who has VoltTech?', 'Rahul, but he’s on leave'] },
      { id: 'tracker', name: 'Spreadsheet', text: 'The tracker', rows: [['VoltTech', 'Rahul'], ['PharmaCo', 'Anita'], ['CompCo', 'Anita']] }
    ],
    one: { name: 'One page per company', text: 'Results, forecasts, checks, questions and a signature' }
  },
  missed: {
    name: 'Missed',
    text: 'Two people on one company, nobody on the next',
    companies: [
      { name: 'PharmaCo', people: ['Karan', 'Anita'] },
      { name: 'VoltTech', people: [] }
    ]
  },
  unchecked: { name: 'Unchecked', text: 'AI misreads a table, and nobody notices', values: ['10.5%', '₹14.2', '9,200', '5%'], by: 'Checked by' },
  numbers: {
    name: 'The numbers',
    heading: 'The price moves on the surprise, not on the result',
    steps: [
      { id: 'brokers', name: 'Brokers', text: 'Forecast the results' },
      { id: 'average', name: 'Data providers', text: 'Average the forecasts' },
      { id: 'result', name: 'The company', text: 'Publishes the real results' },
      { id: 'gap', name: 'The research team', text: 'Compares the two' },
      { id: 'price', name: 'Portfolio managers', text: 'Buy, sell or hold' }
    ],
    hint: 'Drag the real result',
    label: 'The real result, when brokers expect 100',
    says: { down: 'The price tends to fall', up: 'The price tends to rise', same: 'No surprise, so it barely moves' },
    wordsHeading: 'Four words you’ll meet again',
    words: [
      { id: 'consensus', name: 'Consensus', text: 'What brokers expect, on average' },
      { id: 'surprise', name: 'Surprise', text: 'How far the real result is from it' },
      { id: 'guidance', name: 'Guidance', text: 'What the company expects next' },
      { id: 'read-across', name: 'Read-across', text: 'What it says about another company' }
    ],
    more: {
      label: 'How the numbers travel',
      text: [
        'I don’t come from finance, so I learned how the numbers travel before I drew a screen.',
        'Brokers forecast every company’s results, and the average of their forecasts is called the consensus. The share price already reflects it. What moves the price is the gap between the consensus and the real result, **the surprise**.'
      ],
      items: [
        { name: 'Consensus', text: 'What brokers expect on average. A result is only good or bad compared with this.' },
        { name: 'Guidance', text: 'The company’s own forecast. Cutting it can move the price more than the result itself.' },
        { name: 'Read-across', text: 'What one company’s results say about another, like its supplier.' }
      ]
    }
  },
  stakeholders: {
    name: 'Stakeholders',
    heading: 'The closer to the work, the more of the app they get',
    // From the closest to the work outwards.
    rings: [
      { id: 'team', name: 'The team', note: 'The full workspace', people: ['Team lead', 'Analyst'] },
      { id: 'next', name: 'Next to the team', note: 'A short signed summary', people: ['Portfolio manager', 'Covering colleague', 'Analyst on a linked company'] },
      { id: 'firm', name: 'Across the firm', note: 'One record of who decided what', people: ['Compliance', 'Data and IT', 'Owner on leave', 'Other readers'] },
      { id: 'outside', name: 'Outside', note: 'No screens, only a connection', people: ['Data providers', 'Brokers', 'Exchanges', 'Companies', 'News wires'] }
    ],
    more: {
      label: 'Everyone in each group',
      text: ['I placed everyone by how close they are to the work, because that decides what they need. The sources get no screens at all. The app connects to them.'],
      items: [
        { name: 'The team', text: 'The team lead and the analyst. The board, a desk of their own, the checks and publishing.' },
        {
          name: 'Next to the team',
          text: 'The portfolio manager, a covering colleague and the analyst on a linked company. A short signed summary, with the sources one click away.'
        },
        { name: 'Across the firm', text: 'Compliance, data and IT, other readers and the owner on leave. One record of who concluded what, and when.' },
        { name: 'Outside', text: 'Data providers, brokers, exchanges, companies and news wires. A connection that brings their data in.' }
      ]
    }
  },
  people: {
    name: 'Users',
    heading: 'Four people from desk research, each with one need',
    items: [
      { name: 'Priya', role: 'Team lead', text: 'An owner for every big result by 06:15' },
      { name: 'Karan', role: 'Analyst', text: 'To check a company he doesn’t know, fast' },
      { name: 'Anita', role: 'Analyst', text: 'To hear early what changes her own company' },
      { name: 'David', role: 'Portfolio manager', text: 'An answer in ten seconds that he can believe' }
    ],
    more: {
      label: 'Who they are, and where they come from',
      text: ['They come from desk research. In 48 hours I couldn’t get time with real analysts, so talking to them is the first thing I’d do next.'],
      items: [
        { name: 'Priya', text: 'Needs an owner for every big result by 06:15. Today she finds the gaps late, by asking in chat.' },
        {
          name: 'Karan',
          text: 'Covers for a colleague on leave, so he starts from zero on a company he doesn’t know. He has to check its numbers fast, and be able to trust them.'
        },
        { name: 'Anita', text: 'Looks after a supplier of the company with the bad news. She needs to hear it early, because it changes her view too.' },
        { name: 'David', text: 'Decides whether to buy, sell or hold. He needs the answer in ten seconds, and a reason to believe it.' }
      ]
    }
  }
};

/* ---------- 2. Research ---------- */

export const RESEARCH = {
  heading: 'Every tool shows the numbers, none shows who checked them',
  slide: 'Checked by',
  first: { name: 'Tools analysts use', heading: 'One idea to borrow from each, and one gap in each' },
  tools: {
    has: 'The original',
    used: 'How I used it',
    lacks: 'Not there, so I added it',
    source: 'A still from a public video of the tool',
    items: [
      { id: 'bloomberg', name: 'Bloomberg', has: 'Result, forecast and surprise side by side', used: 'Revenue, forecast and surprise on one row', lacks: 'An owner for each company' },
      { id: 'alphasense', name: 'AlphaSense', has: 'Watchlists, and a desk made of cards', used: 'My companies and what to check, as cards', lacks: 'A mark for what was checked' },
      { id: 'daloopa', name: 'Daloopa', has: 'Every number links to its document', used: 'Each number opens the table it came from', lacks: 'Who verified the number' },
      { id: 'hebbia', name: 'Hebbia', has: 'AI agents that prepare the work', used: 'Agents pull the numbers and compare them with forecasts', lacks: 'A person checking the agents' }
    ]
  },
  mistakes: {
    name: 'AI mistakes',
    heading: 'AI got 6 of 10 answers right, finance experts 9 of 10',
    chartLabel: 'Two tests on real company reports, 2021',
    note: 'Models have improved since',
    scores: [
      { name: 'Finance experts', of100: 91, show: 'around 91%' },
      { name: 'Best AI model', of100: 60, show: 'around 60%' }
    ],
    more: {
      label: 'What was hard for the AI',
      text: [
        'Two tests built on real company reports, FinQA and TAT-QA, compare AI with people. The hard parts for AI were sums with several steps, and tables that only make sense together with the text beside them.',
        'Both papers are from 2021, and models have improved since. The design doesn’t depend on how often the AI is wrong. **It makes each mistake easy to catch.**'
      ]
    }
  },
  findings: {
    name: 'Findings',
    heading: 'Five papers, and what each one changed in the app',
    so: 'So in the app',
    items: [
      {
        id: 'tables',
        paper: 'FinQA and TAT-QA',
        year: '2021',
        title: 'AI slips on sums, tables and the notes beside them',
        text: 'Numbers the AI is unsure about come first, with the source open beside them'
      },
      {
        id: 'filings',
        paper: 'FinanceBench',
        year: '2023',
        title: 'Even a strong model got most questions about company filings wrong, or didn’t answer',
        text: 'The AI never publishes anything'
      },
      {
        id: 'think',
        paper: 'Buçinca and others',
        year: '2021',
        title: 'People lean on AI less when the design makes them think first',
        text: 'There is no “approve all” button, and a correction needs a reason'
      },
      {
        id: 'trust',
        paper: 'Lee and See',
        year: '2004',
        title: 'Trust should match how reliable a system really is',
        text: 'The AI’s work is called a draft, a person’s work is signed, and every step carries a name'
      },
      {
        id: 'show',
        paper: 'Amershi and others',
        year: '2019',
        title: 'Show how the AI got there, and make it easy to correct',
        text: 'Every number shows its working, the cells it used are outlined, and it can be corrected in place'
      }
    ]
  },
  question: {
    name: 'The new question',
    heading: 'The research changed what I was solving',
    no: 'How do I make the AI faster?',
    yes: 'How do I make its mistakes easy to catch?'
  }
};

/* ---------- 3. Process ---------- */

export const PROCESS = {
  heading: 'Three versions in 48 hours',
  first: {
    name: 'Steps',
    heading: 'One company, one morning, one flow, drawn three times',
    more: {
      label: 'What happened at each step, and where it looped back',
      text: ['I kept the scope small and went deep: one company, one morning, one flow from the first result to the signed view.'],
      items: [
        { name: 'Research', text: 'How the numbers travel, four tools, and papers on AI mistakes.' },
        { name: 'One flow', text: 'A storyboard of one morning, from 05:58 to 09:15.' },
        {
          name: 'Wireframes',
          text: 'The same screens in Figma, three times over. Version 1 came from my own reasoning. I went back to the tools I had studied, and version 2 uses patterns that already work there.'
        },
        { name: 'Review', text: 'Checking accessibility, layout and wording sent every screen back once more. That became version 3.' },
        { name: 'Working app', text: 'Built with Next.js and Claude Code.' },
        { name: 'Next loop', text: 'See where real analysts get stuck.' }
      ]
    }
  },
  stages: [
    { name: 'Research', text: 'Four tools, five papers' },
    { name: 'One flow', text: 'A storyboard, 05:58 to 09:15' },
    { name: 'Wireframes', text: 'The same screens, three times' },
    { name: 'Review', text: 'Accessibility, layout, wording' },
    { name: 'Working app', text: 'Next.js and Claude Code' }
  ],
  // Each round of the drawing: the stages it goes through, counted from 0. The last one is still to come.
  rounds: [
    { name: 'Version 1', stops: [0, 1, 2] },
    { name: 'Version 2', stops: [0, 2, 3] },
    { name: 'Version 3', stops: [2, 4] },
    { name: 'Next, with real analysts', stops: [0], planned: true }
  ],
  critique: {
    name: 'Working with AI',
    heading: 'I had to check the AI while I worked, just like Karan',
    out: { heading: 'What I took out', items: ['Status dots that said nothing', 'Features the AI had invented'] },
    assumed: {
      heading: 'What I assumed',
      items: ['All the sources can be connected', 'The consensus comes from a licensed feed', 'The team calendar knows who is in']
    },
    more: {
      label: 'What replaced the dots, and the riskiest assumption',
      text: [
        'I used AI to help with the research and to build the app, so I had to do what Karan does: look at its work and correct it. The status dots looked busy and said nothing, so real progress took their place, like “2 of 4 verified”.',
        'The riskiest assumption is that all the sources can be brought into one place, because everything else depends on it. I also assumed the consensus comes from a licensed data feed, and that the team calendar knows who is in, in a meeting or on leave.'
      ]
    }
  }
};

/* ---------- 4. One morning ---------- */

export const MORNING = {
  heading: 'VoltTech is made up, and a hard case on purpose',
  first: {
    name: 'The company',
    heading: 'Bad results, a cut forecast, and its analyst is away',
    more: {
      label: 'Why I picked this case',
      text: [
        'VoltTech is a made-up maker of consumer electronics. I picked a hard case on purpose: bad results, a cut forecast, and Rahul, the analyst who knows the company best, away on leave until Thursday.',
        'Its revenue is ₹9,200 crore instead of ₹10,000 crore. A crore is ten million. It expects to grow 5% this year instead of 12%, because demand in Europe is weak.'
      ]
    }
  },
  facts: [
    {
      id: 'revenue',
      value: '−8%',
      name: 'Revenue against the forecast',
      bars: [
        { name: 'Expected', value: 10000, show: '₹10,000 crore' },
        { name: 'Real', value: 9200, show: '₹9,200 crore' }
      ]
    },
    {
      id: 'growth',
      value: '12% → 5%',
      name: 'Growth it expects this year',
      bars: [
        { name: 'Before', value: 12, show: '12%' },
        { name: 'Now', value: 5, show: '5%' }
      ]
    },
    { id: 'people', value: '0', name: 'People looking at it', away: 'Rahul, away until Thursday' }
  ],
  timeline: {
    name: 'The morning',
    heading: 'Read, checked and signed with two hours to spare',
    label: 'The time',
    hint: 'Drag the clock',
    spare: '2 h 14 min to spare',
    signed: '07:01',
    // mark: the moment the whole app is built around.
    events: [
      { time: '05:58', who: 'VoltTech', text: 'publishes its results', full: 'The app gathers the press release, the slides and the filing' },
      { time: '06:00', who: 'Priya', text: 'sees VoltTech at the top', full: 'It is the biggest surprise of the day, and nobody has it' },
      { time: '06:05', who: 'Priya', text: 'gives it to Karan', full: 'One step, and his desk updates' },
      { time: '06:10', who: 'Karan', text: 'opens the AI’s draft', full: 'He has never covered VoltTech before' },
      { time: '06:18', who: 'Karan', text: 'catches its mistake', full: 'The AI missed a note under a table, and its margin is wrong', mark: true },
      { time: '06:30', who: 'Karan', text: 'pins a quote from the call', full: 'The company talks about weak demand in Europe' },
      { time: '07:00', who: 'Karan', text: 'signs the team’s view', full: 'He sets it to neutral, and says why' },
      { time: '07:01', who: 'David', text: 'reads it, and so does Anita', full: 'Two hours and 14 minutes before the market opens' }
    ]
  }
};

/* ---------- 5. Design ---------- */

export const DESIGN = {
  heading: 'The platform gathers, the AI prepares, the analyst decides',
  // The names of the four sides of every decision below.
  sides: { before: 'Before', instead: 'Instead of', now: 'Now', why: 'Why', cost: 'The cost' },

  urgent: {
    id: 'urgent-first',
    name: 'The board',
    heading: 'The most urgent company is on top',
    alt: 'Earnings board, 06:00',
    notes: ['One black button, for the one urgent job', 'The reasons, under every name', '“Needs an owner” names the gap'],
    sort: {
      heading: 'Try to find the company with a problem',
      ways: ['A to Z', 'By priority'],
      label: 'How the board is sorted',
      quiet: 'In line with the forecast',
      more: '3 more in line with the forecast',
      rows: [
        { name: 'VoltTech', reason: 'Missed the forecast, cut its own, nobody has it', surprise: '−8.0%', priority: 8.6 },
        { name: 'PharmaCo', reason: 'Beat the forecast, raised its own', surprise: '+6.0%', priority: 5.4 },
        { name: 'CompCo', reason: 'Supplies VoltTech', surprise: '+0.8%', priority: 2.1 },
        { name: 'Lumen Retail', reason: 'Retail', surprise: '+1.2%', priority: 1.6 },
        { name: 'NorthGrid Power', reason: 'Utilities', surprise: '−0.9%', priority: 1.4 },
        { name: 'Aster Foods' },
        { name: 'Kavya Telecom' },
        { name: 'Orbit Logistics' }
      ]
    },
    score: {
      heading: 'What its priority of 8.6 is made of',
      parts: [
        { name: 'Size of the surprise', value: 4.1 },
        { name: 'Guidance cut', value: 2.5 },
        { name: 'Large position in the fund', value: 1.5 },
        { name: 'Read-across', value: 0.5 }
      ]
    },
    decision: {
      instead: 'An alphabetical list',
      now: 'Ranked by priority, with the reasons shown',
      why: 'Nobody has to search for the problem',
      cost: 'Quiet results wait behind “Show 3 more”'
    },
    more: {
      label: 'Why the reasons are written down',
      text: [
        'It is 06:00 and eight companies have reported. VoltTech leads, because it missed the forecast and then cut its own. Nobody has it, and fixing that is the one urgent action here, so it gets the only black button.',
        'With the clock running, the lead shouldn’t have to search for the problem. People also rely on a ranking more when they can see how it was made. Results that matched the forecast move behind “Show 3 more”, still one click away.',
        'The rule behind it is Hick’s law: fewer choices, faster decisions.'
      ]
    }
  },

  owner: {
    id: 'one-owner',
    name: 'The team',
    heading: 'Every company has one owner',
    alt: 'Team and coverage',
    notes: ['Present, in a meeting or on leave', 'How much each person already has', 'One button covers whatever is left'],
    give: {
      heading: 'You’re the lead, so who gets VoltTech?',
      company: 'VoltTech',
      label: 'Who gets VoltTech',
      people: [
        { name: 'Rahul', role: 'Consumer electronics', state: 'On leave until Thursday', has: 0, says: 'He knows it best, but the calendar says he’s away. The app won’t offer him' },
        { name: 'Meera', role: 'Telecom and industrials', state: 'In a meeting until 07:00', has: 2, says: 'She’s in a meeting until 07:00, and it’s 06:05 now' },
        { name: 'Anita', role: 'Healthcare', state: 'Present', has: 3, says: 'She’s here, but she already has three companies' },
        { name: 'Karan', role: 'Consumer and retail', state: 'Present', has: 2, best: true, says: 'The app’s own pick: he knows the sector, has room for one more and is free now' }
      ],
      unit: 'companies'
    },
    pair: [
      { id: 'assign', name: 'Assign cover', text: 'One step, and Rahul’s notes go with it' },
      { id: 'locked', name: 'Not your company', text: 'It stays closed, and says who to ask' }
    ],
    decision: {
      before: 'Coverage agreed in chats',
      now: 'The lead gives each company one owner',
      why: 'Two people never take the same company',
      cost: 'An analyst can point out a gap, not take it'
    },
    more: {
      label: 'Why only the lead assigns',
      text: [
        'Priya sees who is in, who is in a meeting and who is on leave, straight from the team calendar, so she can’t hand work to someone who isn’t there. The app suggests Karan. He knows the sector, he has room for one more, and he is free now. The safety net gives every uncovered company to whoever is in and has the fewest.',
        'Everyone can see every company, only the lead assigns, and only the owner works on it. If anyone could assign, two people would take the same company and another would be left alone. Rahul stays the owner and Karan is credited for the day, so the record stays in one piece.',
        'The rule behind it is diffusion of responsibility: when a job belongs to everyone, each person assumes someone else has it.'
      ]
    }
  },

  draft: {
    id: 'draft',
    name: 'The AI draft',
    heading: 'The AI goes first, and calls its work a draft',
    alt: 'VoltTech overview, 06:10',
    notes: ['“Draft, not yet verified”, with a source on every line', 'It says when it isn’t sure', 'The agents prepare, only a person publishes'],
    desk: {
      id: 'desk',
      name: 'Karan’s desk',
      heading: 'The numbers the AI doubts are first in line',
      text: 'His three companies, and twelve numbers to check'
    },
    more: {
      label: 'What the AI does before Karan arrives',
      text: [
        'By the time Karan opens VoltTech, the app has gathered the documents, pulled out 18 numbers and compared them with 12 broker forecasts. **None of it counts until a person has checked it.** The margin is marked “Check first”, because it may include a one-time cost.'
      ]
    }
  },

  source: {
    id: 'at-the-source',
    name: 'Checking the numbers',
    heading: 'Every AI number is checked at its source',
    alt: 'Check numbers, 06:18: the AI’s number beside the company’s own table',
    notes: [
      'Two of the four are marked “Check first”',
      'The AI shows its sum, and the sum is right',
      'The exact cell is outlined',
      'The note it missed, a one-time ₹140 crore'
    ],
    pair: [
      { id: 'correct', name: 'Correct', text: 'He picks the value that counts, and says why' },
      { id: 'verified', name: 'Verified', text: 'Both numbers stay, with the reason and his name' }
    ],
    decision: {
      before: 'Search a PDF for every number',
      now: 'The source opens beside it, and a correction needs a reason',
      why: 'You only catch a missed note with the source in view',
      cost: 'Checking takes longer than trusting'
    },
    more: {
      label: 'The mistake, step by step',
      text: [
        'The whole app is built around this screen. Karan clicks a number, and the exact line of the company’s own document opens beside it. He confirms instead of searching.',
        'The operating margin is the part of its revenue a company keeps after paying its running costs. Brokers expected 12.5%. A profit of 966 divided by a revenue of 9,200 is 10.5%, so the AI’s sum is right. But the costs include a one-time ₹140 crore for closing a factory in Pune, and the AI missed that note.',
        'It made the miss look **four times worse** than it was. If that number had reached David, he might have sold because of it. A few seconds for each number costs less than a wrong decision at 09:15.',
        'The rule behind it: people can correct an AI they can follow.'
      ]
    }
  },

  shortcuts: {
    id: 'fast-checks',
    name: 'Shortcuts',
    heading: 'Checking is fast, never automatic',
    hint: 'Press the keys, here or on your keyboard',
    label: 'Four numbers to check',
    keys: [
      { key: 'J', name: 'Next number' },
      { key: 'K', name: 'Previous number' },
      { key: 'V', name: 'Verify' },
      { key: 'C', name: 'Correct' }
    ],
    missing: { name: 'Approve all', text: 'Left out on purpose' },
    numbers: [
      { name: 'Operating margin', value: '10.5%', unsure: true, source: '966 ÷ 9,200. Note 4 adds a one-time ₹140 crore', right: '12.0%' },
      { name: 'Earnings per share', value: '₹14.2', unsure: true, source: 'The careful count, with 2.8% more shares' },
      { name: 'Revenue', value: '₹9,200 crore', source: 'Revenue from operations, first line of the table' },
      { name: 'Growth this year', value: '5%', source: '“Full-year growth guidance cut to 5% from 12%”' }
    ],
    states: { unsure: 'Check first', open: 'Quick check', verified: 'Verified', corrected: 'Corrected' },
    // What it says when all four are done, with the margin corrected and without.
    end: { good: '4 of 4 checked, so the view can be signed', bad: 'All verified, but the margin is wrong. Go back and read its source' },
    again: 'Start again',
    fine: 'This one is right as it is',
    decision: {
      instead: 'One button that approves everything',
      now: 'Four keys, and one decision per number',
      why: 'People approve on autopilot unless something stops them',
      cost: 'Someone can still press V over and over'
    },
    more: {
      label: 'The details that make it work',
      text: [
        'A busy morning brings hundreds of numbers. If checking is slow, people skip it. If one click approves everything, they stop looking. This was the hardest one to balance, so in testing I’d look at how long people spend on each number.',
        'The rule behind it is cognitive forcing: a small decision makes people think.'
      ],
      items: [
        { name: 'J and K', text: 'They move down and up a list, the way they do in Gmail.' },
        { name: 'While you type', text: 'The shortcuts switch off, so writing a reason can’t trigger one.' },
        { name: 'A second look', text: 'A number can also go to the lead.' }
      ]
    }
  },

  signed: {
    id: 'signed',
    name: 'Signing the view',
    heading: 'A person sets the view and signs it',
    alt: 'Set view and publish, 07:00: VoltTech goes from positive to neutral',
    notes: ['The view, and how sure he is', 'The reason, shown to every reader', 'Four checks before the button works', 'A summary for each kind of reader'],
    decision: {
      instead: 'The AI publishes its own summary',
      now: 'The AI writes it, and a person signs it',
      why: 'A corrected mistake can’t slip back into the text',
      cost: 'Even a small result waits for a signature'
    },
    more: {
      label: 'What has to happen before he can sign',
      text: [
        'An AI can sound certain and be wrong, so it never says what the team thinks. Karan picks positive, neutral or negative, says how confident he is, and writes down why. Publishing stays closed until four numbers are verified, every claim comes from a checked fact, and there is a view and a reason.',
        'The AI writes the summary from the checked numbers, so Karan’s correction carries over into the text. If he edits a sentence, it is checked against the sources again. It comes in three lengths: detailed for the lead, read-across for the team, three lines for the firm.',
        'The rule behind it is calibrated trust: trust the AI as much as it deserves, and no more.'
      ]
    }
  },

  record: {
    id: 'who-checked',
    name: 'Reading the view',
    heading: 'Readers see who checked it',
    alt: 'Today’s views, 07:01: David reads it in ten seconds',
    notes: ['What changed comes first', 'Verified and signed, with a name', 'He can ask Karan from here', 'The whole morning, with times'],
    decision: {
      before: 'No sign of what was checked',
      now: 'One record, from the first result to the signature',
      why: 'I couldn’t find this in any of the four tools',
      cost: 'David gets the answer without the working'
    },
    more: {
      label: 'What David can open from here',
      text: [
        'David only sees views that are checked and published. The page says what happened, what the team thinks now, why, and who verified it. The three sources are one click away, and the full note is there when he wants it.',
        'He asks Karan his questions here, and the answers are saved with everything else: every fact, correction and decision, and who made it.',
        'The rule behind it is progressive disclosure: the answer first, details on request.'
      ]
    }
  },

  smaller: {
    name: 'Smaller decisions',
    heading: 'Four details most people won’t notice',
    screens: [
      { id: 'board', name: 'News is context', text: 'The number still has to come from the company' },
      { id: 'board-reader', name: 'Only the lead can assign', text: 'Everyone else can remind Priya' },
      { id: 'numbers', name: 'The careful number wins', text: '₹14.2 a share, not ₹14.6' },
      { id: 'desk', name: 'Your desk, your order', text: 'Analysts drag the cards where they want them' }
    ],
    more: {
      label: 'Why ₹14.2 and not ₹14.6, and the four rules behind every screen',
      text: [
        'Earnings per share can be counted in two ways. The AI uses the more careful one, ₹14.2 instead of ₹14.6, because the company now has 2.8% more shares. The analyst checks that choice too.'
      ],
      items: [
        { name: 'Urgent things first', text: 'The most surprising result is always at the top.' },
        { name: 'Ownership you can see', text: 'Everyone knows who has each company, and who is away.' },
        { name: 'AI prepares, a person decides', text: 'The AI pulls out numbers, compares and drafts. Only a named person verifies and publishes.' },
        { name: 'One record per company', text: 'What was reported, what the team concluded and who decided it, all in one place.' }
      ]
    }
  }
};

/* ---------- 6. Iterations ---------- */

// The wireframes are from Figma, in the order I drew them. What each review point was is written there too.
export const ITERATIONS = {
  heading: 'Three rounds of wireframes, then the working app',
  board: {
    name: 'The board',
    heading: 'From four big boxes to one clear job',
    label: 'Versions of the board',
    drag: 'How much of the wireframe is shown',
    hint: 'Drag the line between the two',
    note: 'The orange dots are my own notes in Figma',
    items: [
      { id: 'iterations/board-1', name: 'Four big boxes', text: 'Counts on top, and a small table under them' },
      { id: 'iterations/board-2', name: 'A menu and a search', text: 'Easier to move around, but no button for the gap' },
      { id: 'iterations/board-3', name: 'One banner', text: 'It names the gap, and the button closes it' }
    ],
    last: { id: 'board', name: 'The app', text: 'And a reason under every company' }
  },
  numbers: {
    name: 'Checking a number',
    heading: 'From a lonely note to the company’s own table',
    label: 'Versions of the check',
    items: [
      { id: 'version-1', name: 'Just the note', text: 'You can read it, but not the table it belongs to' },
      { id: 'version-2', name: 'The real table', text: 'The exact cell is outlined beside the number' },
      { id: 'version-3', name: 'Four numbered steps', text: 'You always know what comes next' },
      { id: 'numbers', name: 'The app', text: 'The two numbers the AI doubts come first' }
    ],
    more: {
      label: 'What each version was based on',
      items: [
        {
          name: 'Version 1, my own reasoning',
          text: 'Numbers, source and notes in three columns. You can read the note that matters, but not the table it belongs to.'
        },
        { name: 'Version 2, patterns from real tools', text: 'The company’s own table sits beside the numbers, with the exact cell outlined.' },
        {
          name: 'Version 3, after the review',
          text: 'Four numbered steps show what comes next, both choices are written out in full, and the shortcuts are listed at the bottom.'
        }
      ]
    }
  },
  // Each is drawn in both versions in src/components/earnings/tray/Iterations.jsx, by id.
  review: {
    name: 'What the review changed',
    heading: 'Six fixes between version 2 and version 3',
    label: 'Which version is shown',
    ways: ['Version 2', 'Version 3'],
    items: [
      { id: 'button', name: 'The main job gets a button' },
      { id: 'align', name: 'Numbers line up' },
      { id: 'grey', name: 'Grey text you can read' },
      { id: 'words', name: 'One name for one thing' },
      { id: 'blocked', name: 'It says what comes next' },
      { id: 'black', name: 'Only one thing is black' }
    ],
    more: {
      label: 'What else I fixed',
      items: [
        { name: 'Grey text', text: 'It went from a contrast of 2.56:1 to 5.95:1. Body text needs at least 4.5:1.' },
        { name: 'Black means one thing', text: 'Selected tabs and options were black too. Now only the main button on each screen is.' },
        { name: 'Nothing moves on its own', text: 'The scrolling news strip became a still list, and live updates can be paused.' },
        { name: 'Every icon has a name', text: 'Six bare icons became Board, Mine, Records and Alerts.' }
      ]
    }
  },
  // The words are the ones on the wireframes.
  states: {
    name: 'A bad day',
    heading: 'I had only drawn the perfect morning, so I drew six more',
    items: [
      { id: 'loading', name: 'Still loading', title: 'Number extraction', text: '12 of 18 numbers', done: [12, 18] },
      { id: 'empty', name: 'Nothing to do', title: 'No companies need checking', action: 'View earnings board' },
      { id: 'filtered', name: 'Nothing found', title: 'No results for “pharma”', action: 'Clear filters' },
      { id: 'missing', name: 'Missing data', chip: 'Consensus unavailable', text: 'Surprises use the 18:00 update from yesterday', action: 'Retry now' },
      { id: 'undo', name: 'A wrong click', saved: 'Correction saved', action: 'Undo' },
      { id: 'mismatch', name: 'Two sources disagree', chip: 'Mismatch found', text: '₹9,180 Cr on the slide, ₹9,200 Cr in the press release', action: 'Compare side by side' }
    ]
  }
};

/* ---------- 7. Prototype ---------- */

export const TRY = {
  heading: 'Follow one company from its first result to a signed view',
  steps: [
    { id: 'assign', name: 'Priya', text: 'Team lead. She gives VoltTech an owner' },
    { id: 'numbers', name: 'Karan', text: 'Analyst. He checks four numbers and signs' },
    { id: 'views', name: 'David', text: 'Portfolio manager. He reads the signed view' }
  ],
  link: PROTOTYPE,
  hint: 'Switch between the three at the top right',
  more: {
    label: 'What is made up, and how I built it',
    text: ['It runs in the browser. The people, companies and numbers in it are all made up.'],
    items: [
      { name: 'Figma', text: 'Three versions of the wireframes' },
      { name: 'Next.js and shadcn/ui', text: 'The working app, built with Claude Code' },
      { name: 'GitHub', text: 'Where the code lives' },
      { name: 'Vercel', text: 'Puts it online' }
    ]
  }
};

/* ---------- 8. Success metrics ---------- */

export const METRICS = {
  heading: 'Five things I’d watch on a real results morning',
  items: [
    {
      way: 'down',
      name: 'Companies without an owner',
      text: 'How many are left at 06:15, and again at 09:15. Each one is a surprise nobody is looking at'
    },
    { way: 'down', name: 'Time to a signed view', text: 'From the result landing to the signed view. After 09:15 it is too late to act on' },
    { way: 'up', name: 'Mistakes caught', text: 'Which AI numbers people correct, and why. It shows whether checking works, and what the AI misreads' },
    { way: 'same', name: 'Time per number', text: 'How long people look before they press V. If it drops to a second, they have stopped reading' },
    { way: 'up', name: 'Trust', text: 'Whether portfolio managers act on a view without asking around. That is what the signature is for' }
  ],
  ways: { down: 'Should go down', up: 'Should go up', same: 'Should stay the same' }
};

/* ---------- 9. Outcome ---------- */

export const OUTCOME = {
  heading: 'It works end to end, but no analyst has tried it yet',
  first: {
    name: 'For each person',
    heading: 'What the design is meant to do for the four it started with',
    more: {
      label: 'What each of them gets, in full',
      text: ['This is what the design is meant to do. **I haven’t tested it with real analysts yet**, so there are no results to show.'],
      items: [
        { name: 'Priya', text: 'Gives every big result an owner in one step, and never to someone who is away.' },
        { name: 'Karan', text: 'Checks a company he doesn’t know, with the riskiest numbers first and the source beside them.' },
        { name: 'Anita', text: 'Learns what VoltTech’s news means for her company from the team’s own summary.' },
        { name: 'David', text: 'Reads a short answer with a name behind it, two hours before the market opens.' }
      ]
    }
  },
  people: [
    { name: 'Priya', text: 'An owner in one step, and never someone who is away' },
    { name: 'Karan', text: 'The riskiest numbers first, with the source beside them' },
    { name: 'Anita', text: 'What it means for her, in the team’s own summary' },
    { name: 'David', text: 'A short answer with a name behind it' }
  ],
  reflection: {
    name: 'Looking back',
    heading: 'Making AI fast was easy, making it checkable was the work',
    columns: [
      {
        heading: 'What I left out on purpose',
        items: ['Following the company’s call live', 'Changing a view when news comes in', 'Looking back at the season to see who was right']
      },
      {
        heading: 'What I’d do differently',
        items: ['Show the storyboard to two analysts on day one', 'Watch them use it on a simulated morning', 'Find out early if the sources can be connected']
      }
    ],
    more: {
      label: 'The thinking behind these',
      text: [
        'Showing the storyboard to one or two analysts on the first day would have tested my assumptions. They are reasonable, but nobody has checked them. A view that changes with the news would be a new signed version, so the old one stays on the record.',
        'With AI, making it fast was the easy part. The screen that mattered most is the one where a person checks it.'
      ]
    }
  }
};
