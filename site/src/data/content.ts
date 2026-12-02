// All visible content lives here. Copy is adapted from the live samharris.xyz pages.
// Assumptions (nothing invented): every fact and number below comes from the current site.
// Images: local files live in src/assets/img; remote ones are the Framer-hosted screens the
// current case studies already use.

export type Shot = { src: string; alt: string; wide?: boolean };
export type Section = {
  label: string;
  heading: string;
  text: string;
  points?: string[];
  aside?: { title: string; text: string };
  shots?: Shot[];
};
export type Stat = { value: string; label: string };
export type Project = {
  slug: string;
  client: string;
  title: string;
  line: string; // one sentence: what changed
  year: string;
  role: string[];
  service: string[];
  status: string;
  group: 'Kato' | 'Personal' | 'Earlier';
  cover: Shot;
  description: string; // meta description
  intro: string[];
  problemTitle?: string;
  problems?: { lead: string; rest: string }[];
  result?: string;
  stats?: Stat[];
  sections: Section[];
  outcome?: string[];
  learned?: string[];
  details: { label: string; value: string }[];
};

const F = 'https://framerusercontent.com/images/';

export const site = {
  name: 'Sam Harris',
  role: 'Product designer',
  url: 'https://samharris.xyz',
  email: 'samharris26@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sam-harris-33016090/',
  cv: '/sam-harris-cv.pdf',
  description:
    "Product designer with 13 years' experience, most recently at Kato. I find the problem everyone's stopped noticing, design the fix and ship the code.",
  status: 'Open to new roles',
  umami: { id: '0891afe6-2e23-45d9-9063-3f690d88c13b', domain: 'samharris.xyz' },
  formspree: 'https://formspree.io/f/mdarjnvj',
};

export const projects: Project[] = [
  {
    slug: 'society-billing',
    client: 'Kato',
    title: 'Society Billing',
    line: 'Renewals ran on chase emails and a spreadsheet. Now ~700 organisations renew themselves.',
    year: '2026',
    role: ['Product designer'],
    service: ['Product design'],
    status: 'Shipped 2026',
    group: 'Kato',
    cover: { src: 'billing.jpg', alt: "Kato's user management screen with Pro and Atlas seat counts and licence toggles" },
    description:
      'How Sam Harris turned Kato society billing from manual chasing into self-serve: 98% of ~700 organisations paid on time.',
    intro: [
      "Kato's society billing ran through the Customer Success team. Every renewal meant confirming seat counts over email, raising an invoice by hand and chasing until someone paid.",
      'The goal was to move from CS-led invoicing to self-serve: organisations manage seats, payments and renewals in the product.',
    ],
    problemTitle: 'Billing for societies was manual, and it could not scale',
    problems: [
      { lead: 'Organisations relied on CS', rest: 'to renew memberships, change seat counts and process invoices.' },
      { lead: 'No way in the product', rest: 'to add members, buy seats or renew without asking someone.' },
      { lead: 'Renewals meant outreach', rest: 'by hand across ~1,500 organisations.' },
      { lead: 'People joined societies elsewhere,', rest: 'on society websites, outside Kato.' },
    ],
    result: 'High internal overhead, slow turnaround for customers, and a model that could not grow.',
    stats: [
      { value: '98%', label: 'of ~700 organisations paid on time' },
      { value: '90%', label: 'paid by card, automatically, on the renewal date' },
      { value: '7', label: 'organisations needed chasing' },
      { value: '~£1m', label: 'in transactions through the platform' },
    ],
    sections: [
      {
        label: 'Approach 1',
        heading: 'Self-serve billing and seats',
        text: 'Organisations pay for memberships by card, add and manage members, buy extra seats when they need them and renew without CS. The hard part was making complex billing states feel simple, so the price and seat logic stay visible at every step.',
        points: ['Pricing and seat logic visible at every step', 'Less room for error during payment and renewal'],
        shots: [{ src: F + 'C1lvrRDvCXO0pkO71ZLLm3jOoQ.png', alt: 'Self-serve billing and seat management in Kato', wide: true }],
      },
      {
        label: 'Approach 2',
        heading: 'A renewal flow inside the product',
        text: 'CS used to contact each organisation, confirm seats over email and raise the invoice. Now the product shows current seat usage and the upcoming renewal, so an organisation can adjust and confirm in a few steps.',
        points: ['No back-and-forth over email', 'External invoicing removed entirely'],
        shots: [{ src: F + 'UFdNfhJtGJS3RWKEG8Nuz1C6QM.png', alt: 'Renewal flow showing seat usage and the upcoming renewal', wide: true }],
      },
      {
        label: 'Approach 3',
        heading: 'Join requests, brought in-product',
        text: 'People and organisations can now find societies inside Kato and ask to join there, instead of on each society’s own website.',
        points: ['Less friction when new members sign up', 'A key journey now lives inside Kato'],
        shots: [{ src: F + 'nqNaXqwuXXsSIU7iiprRefMZqc.png', alt: 'Join request flow for a society in Kato', wide: true }],
      },
    ],
    outcome: [
      'A manual, CS-led process became a self-serve system.',
      'Customer Success stopped raising invoices and chasing seat counts by email.',
      'Organisations change seats and renew on their own, any day, without asking anyone.',
      'Joining a society now happens inside Kato, so new members arrive already in the product.',
    ],
    learned: [
      "Complex systems don't need complex interfaces. Clear states and actions are everything.",
      'Self-serve only works when people feel sure they won’t make a mistake.',
      'Removing an internal dependency is often the highest-leverage product work.',
    ],
    details: [
      { label: 'Role', value: 'Product designer' },
      { label: 'Scale', value: '~1,500 organisations' },
      { label: 'Year', value: '2026' },
    ],
  },
  {
    slug: 'notifications',
    client: 'Kato',
    title: 'Notifications',
    line: '40 unread emails and one stale listing nobody saw. Now one place for everything that needs doing.',
    year: '2026',
    role: ['Product manager', 'Product designer', 'Front-end build'],
    service: ['Product management', 'Product design', 'Front-end'],
    status: 'Live since October 2026',
    group: 'Kato',
    cover: { src: 'notifications.jpg', alt: "Kato's notification panel with invites, messages and a listing to review" },
    description:
      'Sam Harris scoped, designed and built the Kato notification centre in React: invites, messages, mentions and stale listings in one panel.',
    intro: [
      'Agents using Kato need to know when something changes: a listing going stale, a schedule invite, a message, a colleague mentioning them. Before this, the app had no single place to see any of it.',
      'It was the first project where I owned all three sides: deciding what to build and in what order, designing it, and shipping the front-end.',
    ],
    problemTitle: 'Important updates were easy to miss',
    problems: [
      { lead: 'No notification centre', rest: 'in the agency app, so updates relied on email and on checking every page.' },
      { lead: 'Listings going stale', rest: 'needed action, but nothing in the product said so.' },
      { lead: 'Invites, messages and @mentions', rest: 'had no in-app signal at all.' },
      { lead: 'Two front-ends,', rest: 'React and older AngularJS, so any answer had to work in both.' },
    ],
    stats: [
      { value: '3', label: 'roles held: PM, design and front-end' },
      { value: '4', label: 'notification types, each behind its own flag' },
      { value: '2', label: 'front-ends served by one shared bell' },
    ],
    sections: [
      {
        label: 'Product',
        heading: 'Scoping an MVP that could ship',
        text: 'I started from two prototypes, one with the interface and one with the real API, and wrote a design doc that merged them into one MVP: a bell, a panel, unread states, mark as read, and a click-through to the right page. Real-time push, preferences and a full notifications page were left for later on purpose.',
        aside: { title: 'Scoping principle', text: 'Ship one complete notification end to end, then add types one at a time.' },
      },
      {
        label: 'Product',
        heading: 'Rolling it out safely',
        text: 'Each notification type sits behind its own feature flag, so new types went live one at a time, to chosen organisations first.',
        points: [
          'Listing alerts: stale, 48 hour and unpublished listings, grouped by stage',
          'Schedule invites, with a backfill so existing invites showed on launch',
          'Messages, skipped while you are already reading the thread',
          '@mentions across schedules, requirements, shortlists and viewings',
        ],
        shots: [
          { src: 'notifications/row-invite.webp', alt: 'A schedule invite notification row' },
          { src: 'notifications/row-disposal.webp', alt: 'A marketplace disposal notification row' },
        ],
      },
      {
        label: 'Design',
        heading: 'Where the bell lives',
        text: 'The app had no top bar, so placement was a real decision. I built both positions behind a toggle, top right and in the left navigation, so we could compare them in the product rather than in static mocks. The bell settled in the left navigation.',
        shots: [{ src: 'notifications/app-history.webp', alt: 'Kato with the notification bell in the left navigation and the history tab open', wide: true }],
      },
      {
        label: 'Design',
        heading: 'A panel built around actions',
        text: 'Some notifications inform you; others need you to do something. The panel separates read from actioned, so a notification only clears when it has really been dealt with.',
        points: [
          'Tabs for invites, messages and history, with unread dots rather than counts',
          'Dismiss only on informational rows; completed rows tinted with the success colour',
          'Each notification opens the exact record, often straight into its drawer',
        ],
        shots: [
          { src: 'notifications/panels-all-invites.webp', alt: 'Notification panels for All and Invites' },
          { src: 'notifications/panels-messages-history.webp', alt: 'Notification panels for Messages and History' },
        ],
      },
      {
        label: 'Build',
        heading: 'Shipping the front-end',
        text: 'I built the notification centre in React on the Kato design system, wired to the existing Laravel API, with an adapter that turns each raw notification into a consistent row with the right link. One shared bell component is also embedded in the older AngularJS navigation, so every page has it. Unread notifications show in the browser tab too: a red dot on the favicon and the count in the title.',
      },
    ],
    outcome: [
      'Product managed, designed and built from first exploration to release.',
      'Listing alerts, invites, messages and @mentions in one place.',
      'A gradual rollout with a feature flag per notification type.',
      'Launched in October 2026, with usage results to follow.',
    ],
    learned: [
      "A tight MVP that works end to end beats a broad one that doesn't ship.",
      'Testing placement in the real product settled the debate faster than mockups.',
      'Separating read from actioned keeps the panel honest about what still needs doing.',
    ],
    details: [
      { label: 'Role', value: 'PM, design and front-end' },
      { label: 'Stack', value: 'Figma, React, Laravel' },
      { label: 'Status', value: 'Live since October 2026' },
    ],
  },
  {
    slug: 'atlas',
    client: 'Kato',
    title: 'Atlas',
    line: '"Does anyone have comps for this building?" Now verified deal data is searchable in seconds.',
    year: '',
    role: ['Product designer', 'User research'],
    service: ['Product design', 'User research'],
    status: 'Shipped, 0 to 1',
    group: 'Kato',
    cover: { src: 'atlas.jpg', alt: 'The Atlas dashboard with map search, recent transactions and saved searches' },
    description:
      'Atlas, a commercial property data platform Sam Harris helped design from scratch, now trusted by 100+ companies including Savills and CBRE.',
    intro: [
      "Atlas is Kato's real-time commercial property data platform: transaction data contributed by agents, for agents. It was built from scratch.",
      'I owned the design of the dashboard, where agents search and act on market data, and ran user testing across the whole product.',
    ],
    problemTitle: 'UK commercial property had no single, trusted source of deal data',
    problems: [
      { lead: 'Comparable evidence was scattered:', rest: 'agents chased peers by phone and email for deal details.' },
      { lead: 'Data arrived late,', rest: 'often weeks or months out of date.' },
      { lead: 'No real-time view', rest: 'of market activity or agency performance.' },
      { lead: 'The same deal was typed in', rest: 'to several systems by hand.' },
      { lead: 'No standard way', rest: 'to verify deal data across firms.' },
    ],
    result: 'Slow, unreliable evidence for valuations and pitches, and an industry working from incomplete information.',
    stats: [
      { value: '100+', label: 'companies trust Atlas, incl. Savills, Knight Frank, CBRE, JLL' },
      { value: 'Hours to seconds', label: 'to produce comparable evidence' },
      { value: '0 to 1', label: 'designed and launched from scratch' },
    ],
    sections: [
      {
        label: 'Approach 1',
        heading: 'The homepage and dashboard',
        text: 'I led the design of the Atlas homepage, where agents land, search and pull value from the platform.',
        points: [
          'Search by location, a drawn polygon, or ready-made markets and submarkets',
          'Verified lease and sale transactions surfaced instantly',
          'Agency rankings by region, sector and deal type',
          'Saved searches, Excel export and alerts',
        ],
        aside: {
          title: 'Design challenge',
          text: 'Balancing density with clarity: agents scan a lot of deals quickly, then drill into one.',
        },
        shots: [
          { src: F + 'DWVCZCh2R9VFZwUBbpdk3JZ6A.png', alt: 'Atlas dashboard with map search' },
          { src: F + 'UfWyI8WBGZmSQxyeVn8LEVuhI.png', alt: 'Atlas transaction list and filters' },
        ],
      },
      {
        label: 'Approach 2',
        heading: 'Testing, critique and collaboration',
        text: 'I ran user testing from early concepts to pre-launch, and shaped the contribution and reporting flows through critique rather than direct ownership.',
        points: [
          'Tested with agency leaders, valuers, investment agents and research teams across firms',
          'Found friction in the contribution flow that was blocking adoption',
          'Critiqued confidentiality controls, data entry, edge cases and error states',
          'Refined report generation with valuers and agency leaders',
        ],
        aside: {
          title: 'Key insight',
          text: 'Agency leaders needed very different things from the dashboard than valuers did. That shaped the hierarchy and the entry points.',
        },
        shots: [
          { src: F + 'n18ygU1WxqTlRLpeCJhGeN7etTo.png', alt: 'Atlas agency rankings' },
          { src: F + 'YLYTBEr7srkT97IvV6RqRIIo4yM.png', alt: 'Atlas comparable evidence report' },
        ],
      },
    ],
    outcome: [
      'A 0 to 1 product now trusted by 100+ companies, including Savills, Knight Frank, CBRE, JLL, Cushman & Wakefield and Colliers.',
      'Comparable evidence went from hours of research to seconds.',
      'Deals are entered once, not typed into several systems.',
    ],
    learned: [
      "In 0 to 1, testing isn't a phase. The earlier you test with real users, the fewer assumptions survive.",
      'Critique and testing can shape a product as much as ownership can.',
      'Data platforms live or die on trust: verification and provenance matter as much as the data.',
    ],
    details: [
      { label: 'Role', value: 'Product designer' },
      { label: 'Type', value: '0 to 1 product' },
      { label: 'Trusted by', value: '100+ companies' },
    ],
  },
  {
    slug: 'design-system',
    client: 'Kato',
    title: 'Design System',
    line: 'Two UI libraries became one system that design, engineering and Claude all build from.',
    year: '',
    role: ['Product designer', 'AI-assisted front-end'],
    service: ['Design systems'],
    status: 'Internal tool',
    group: 'Kato',
    cover: { src: F + 'RU1xDzjqfKVGUf5FpqJJvpbY.png', alt: 'Kato design system components in Figma' },
    description:
      'How Sam Harris moved Kato from MUI and Ant Design to one shadcn-based system, and connected it to Claude so the whole team can prototype.',
    intro: [
      "Kato's design and development ran on two UI libraries, which meant inconsistency, duplication and slow iteration.",
      'The goal was one system that lined design up with engineering, with AI as a first-class part of how the team designs and builds.',
    ],
    problemTitle: 'Design and development were split',
    problems: [
      { lead: 'Two UI libraries:', rest: 'MUI and Ant Design.' },
      { lead: 'Inconsistent patterns', rest: 'across the product.' },
      { lead: 'No single source of truth', rest: 'for colour, spacing, type or component states.' },
      { lead: 'Designers and engineers', rest: 'worked from slightly different readings.' },
    ],
    sections: [
      {
        label: 'Approach 1',
        heading: 'One system, based on shadcn/ui',
        text: 'Moved from two UI libraries to one consistent component set, removing the duplication across MUI and Ant Design and lining design up with what ships.',
        shots: [
          { src: F + 'RU1xDzjqfKVGUf5FpqJJvpbY.png', alt: 'Design system foundations' },
          { src: F + 'R5j3Tzfsu1Qs5cFSehsUMlm0oQ.png', alt: 'Design system components' },
        ],
      },
      {
        label: 'Approach 2',
        heading: 'Connected to Claude',
        text: 'The biggest unlock: components, variables and usage rules became context for Claude, so anyone in product, PMs included, can prompt on-brand, high-fidelity prototypes built from real components. Prototypes push into development environments and get tested with real data.',
        aside: {
          title: 'Why it matters',
          text: 'This is how I work at Kato now: the system keeps AI output consistent, and AI keeps design and build moving at the same speed.',
        },
        shots: [
          { src: F + 'ujicKWRi6U7J3kPpKDopRYqfPY.png', alt: 'A prototype generated from system components' },
          { src: F + 'S5SKPK8Gnu8Rjr9wnaAHnsT7dE.png', alt: 'Generated UI in a development environment' },
        ],
      },
      {
        label: 'Approach 3',
        heading: 'Foundations, states and documentation',
        text: 'A variable-based foundation layer in Figma, a component library with every state defined (default, hover, active, disabled, error), and an interactive documentation site so the system is easy to understand and actually used.',
        shots: [
          { src: F + 'oWSvVh4kEc9T6tClDiCIOgnGHg.png', alt: 'Design system documentation site' },
          { src: F + 'ZyyOOHeHmtvc8Gom4pHgyenUCr0.png', alt: 'Component states in the documentation' },
        ],
      },
    ],
    outcome: [
      'Two UI systems consolidated into one.',
      'Faster prototyping and iteration, and less friction between design and engineering.',
      'Non-designers can generate system-aligned UI through AI.',
    ],
    learned: [
      'A design system only works if the whole team finds it easy to use.',
      'The biggest gains come from lining up design and engineering, not from tidying components.',
      'AI opens the system up beyond designers, if the foundations are strong.',
    ],
    details: [
      { label: 'Role', value: 'Product designer, AI-assisted front-end' },
      { label: 'Stack', value: 'Figma variables, shadcn/ui, Claude' },
      { label: 'Used by', value: 'The whole product team' },
    ],
  },
  {
    slug: 'noa',
    client: 'Personal',
    title: 'Noa',
    line: 'A shared planner for households, because in every house one person ends up being the calendar.',
    year: '',
    role: ['Designer and builder'],
    service: ['Product design', 'AI-assisted build'],
    status: 'On the App Store, 200+ users',
    group: 'Personal',
    cover: { src: 'noa/hero.jpg', alt: 'Four Noa iPhone screens: home, calendar, tasks and lists' },
    description:
      'Noa, a shared household planner Sam Harris designed and built: tasks, calendar and lists you add in plain language. Live on the App Store.',
    intro: [
      'Noa is a shared planner for households: tasks, calendar and lists you add in plain language.',
      'I designed it, built it and shipped it to the App Store in my own time.',
    ],
    problemTitle: 'Running a home is scattered, and usually held by one person',
    problems: [
      { lead: 'Information is spread', rest: 'across calendars, notes, messages and one person’s head.' },
      { lead: 'Coordination between partners', rest: 'is inconsistent.' },
      { lead: 'Existing tools are too simple', rest: '(notes apps) or too complex (Notion-style systems).' },
      { lead: 'Creating structure takes effort', rest: 'before you get any value back.' },
    ],
    result: 'Missed events ("you didn’t tell me?"), uneven mental load, and constant low-level friction.',
    stats: [
      { value: '200+', label: 'people using it on the App Store' },
      { value: '~90s', label: 'to onboard, every step skippable' },
    ],
    sections: [
      {
        label: 'Approach 1',
        heading: 'Plain language as the interface',
        text: 'Type "Add dentist next Tuesday at 3pm for family" or "Pick up milk and bananas". Noa parses the intent, pulls out the date, time, person and context, and files it. Message Noa on WhatsApp and it lands on the right list, or ask it to "move my late tasks".',
        shots: [{ src: 'noa/natural-language.jpg', alt: 'Adding tasks to Noa in plain language', wide: true }],
      },
      {
        label: 'Approach 2',
        heading: 'Shared from the start',
        text: 'Tasks, events and lists live in one system and can be assigned to anyone in the house, so ownership is visible and one person stops holding everything.',
        shots: [{ src: 'noa/shared-household.jpg', alt: 'A shared household view in Noa', wide: true }],
      },
      {
        label: 'Approach 3',
        heading: 'Designed for real behaviour',
        text: 'Quick capture over structured input. Low friction over feature depth. One-tap capture, minimal required fields and defaults that just work. AI is also how it was built: prototyped with Claude rather than over-specified in Figma.',
        shots: [{ src: 'noa/quick-setup.jpg', alt: 'Noa onboarding in about 90 seconds', wide: true }],
      },
    ],
    outcome: [
      'Designed, built and shipped from concept to the App Store.',
      'Over 200 people use it and send feedback.',
      'Redesigned end to end since launch, across every screen.',
    ],
    learned: [
      "The biggest problem isn't organisation, it's coordination.",
      'Natural language drops the barrier to entry dramatically.',
      'AI is most useful when it removes friction, not when it adds features.',
    ],
    details: [
      { label: 'Role', value: 'Designer and builder' },
      { label: 'Stack', value: 'Figma, Claude' },
      { label: 'Status', value: 'Live on the App Store' },
    ],
  },
  {
    slug: 'venuescanner-dashboard',
    client: 'VenueScanner',
    title: 'Host dashboard',
    line: 'One place for hosts to run bookings and enquiries, replacing the old messaging platform.',
    year: '2024',
    role: ['Sole UX/UI designer'],
    service: ['Product design'],
    status: 'Shipped 2024',
    group: 'Earlier',
    cover: { src: F + 'dWszMtoptQnK9er1i5crVCeN9Cg.png', alt: 'VenueScanner host dashboard with enquiries and bookings' },
    description: 'A VenueScanner dashboard for venue hosts to manage bookings, enquiries and client messages, designed by Sam Harris.',
    intro: [
      'VenueScanner hosts needed one place to oversee bookings, talk to clients and manage enquiries. This dashboard replaced the old messaging platform.',
      'It was a commercial decision with no formal user testing, so validation came from internal reviews and stakeholder feedback.',
    ],
    sections: [
      {
        label: 'Approach 1',
        heading: 'Usability first, from scratch',
        text: 'As a brand-new feature, the focus was an efficient experience: calls to action placed to avoid confusion, and fewer clicks to finish each task.',
        shots: [
          { src: F + 'IbXorMshgDMb8xDhGjGh7SSRA.png', alt: 'Early dashboard layout' },
          { src: F + 'gob1CqTuefV5OBXGSo0WaY68OGE.png', alt: 'Enquiry detail' },
        ],
      },
      {
        label: 'Approach 2',
        heading: 'Final design',
        text: 'A dashboard for managing enquiries, talking to venues and following event details, with key actions up front.',
        shots: [
          { src: F + 'dWszMtoptQnK9er1i5crVCeN9Cg.png', alt: 'Final dashboard' },
          { src: F + 'y0ZFuddBWDtaIAJeyeB7f5gUk.png', alt: 'Booking detail' },
          { src: F + '6uAMr8cCayxX2Te1zLLlcqGcc.png', alt: 'Messages' },
          { src: F + 'pIpcnNhRwHiXPO4ocYGSKmZJNo.png', alt: 'Event overview' },
        ],
      },
    ],
    details: [
      { label: 'Role', value: 'Sole UX/UI designer' },
      { label: 'Type', value: 'New feature, replacing messaging' },
      { label: 'Year', value: '2024' },
    ],
  },
  {
    slug: 'venuescanner-booking',
    client: 'VenueScanner',
    title: 'Mark as Booked',
    line: "'Mark as Booked' redesigned to lift how often hosts used it.",
    year: '2024',
    role: ['Sole UX/UI designer'],
    service: ['Product design'],
    status: 'Shipped 2024',
    group: 'Earlier',
    cover: { src: F + 'hrrDRpmXhzQby71lTgufjcRQQq4.png', alt: "VenueScanner's redesigned Mark as Booked flow" },
    description: "Sam Harris redesigned VenueScanner's Mark as Booked feature to make it the main action after a quote, and lift host usage.",
    intro: [
      "In 2024 I redesigned VenueScanner's 'Mark as Booked' feature to increase host utilisation: more visible, easier to use.",
      'No user research was available. The brief was to ideate, design and ship it for testing in the live product.',
    ],
    sections: [
      {
        label: 'Approach 1',
        heading: 'Usability review',
        text: 'The flow had a redundant first step, tooltips sat too close to the buttons, and the action itself was buried. I made step two editable so step one could go, moved tooltips away from actions, and promoted Mark as Booked to the main action after a quote, with immediate feedback.',
        shots: [
          { src: F + 'HawWqklkPCnmKPkAZvOg2KHI4.png', alt: 'Usability review of the booking flow' },
          { src: F + 'u8x1KTzkMExuUoWWqgj6XtCDXI.png', alt: 'Annotated issues in the old flow' },
        ],
      },
      {
        label: 'Approach 2',
        heading: 'Design',
        text: 'Key actions in the primary brand colour, fewer clicks, and small moments of delight to encourage repeat use.',
        shots: [
          { src: F + 'hrrDRpmXhzQby71lTgufjcRQQq4.png', alt: 'Redesigned Mark as Booked' },
          { src: F + 'tWYu5j3wVSsnrsXKn08o9HgKzg4.png', alt: 'Booking confirmation' },
          { src: F + 'W38XPBqmBsL0GYEn0K9MQuQug.png', alt: 'Booked state' },
        ],
      },
    ],
    details: [
      { label: 'Role', value: 'Sole UX/UI designer' },
      { label: 'Constraint', value: 'No research, ship and test live' },
      { label: 'Year', value: '2024' },
    ],
  },
  {
    slug: 'hinterview-insights',
    client: 'Hinterview',
    title: 'Insights',
    line: 'A dashboard that shows thousands of recruiters how their video outreach performs.',
    year: '',
    role: ['Sole UX/UI designer'],
    service: ['Product design'],
    status: 'Shipped, 0 to 1',
    group: 'Earlier',
    cover: { src: F + 'f3oHMC7AmraTRapHb3pjmGk17U.png', alt: 'Hinterview Insights dashboard with video outreach metrics' },
    description: 'Hinterview Insights: a 0 to 1 dashboard Sam Harris designed to give recruiters and their managers clear video outreach metrics.',
    intro: [
      'Hinterview Insights gives recruiters a view of their video outreach in one place, and lets managers set targets for their teams.',
      'There was no existing framework, so the first design set the pattern for everything after it.',
    ],
    sections: [
      {
        label: 'Design',
        heading: 'Complex data, made readable',
        text: 'The dashboard puts the key metrics up front so recruiters can make quick decisions, with the main actions always visible.',
        shots: [
          { src: F + 'f3oHMC7AmraTRapHb3pjmGk17U.png', alt: 'Insights overview', wide: true },
          { src: F + 'EPknV1klRo3RP0mi7X0n9HkdH3g.png', alt: 'Team performance' },
          { src: F + 'dpdrb5vXymHEZWF94I5sZ3g4.png', alt: 'Video metrics' },
        ],
      },
    ],
    learned: [
      'Knowing user needs and habits made the dashboard work, even without formal testing.',
      'Iterating kept it meeting both user and business needs.',
    ],
    details: [
      { label: 'Role', value: 'Sole UX/UI designer' },
      { label: 'Users', value: 'Thousands of recruiters' },
      { label: 'Type', value: '0 to 1 product' },
    ],
  },
  {
    slug: 'hinterview-extension',
    client: 'Hinterview',
    title: 'Chrome extension',
    line: 'Recording a video intro moved into the browser. Recruiters saved ~30 seconds a video.',
    year: '',
    role: ['Sole UX/UI designer'],
    service: ['Product design'],
    status: 'Shipped',
    group: 'Earlier',
    cover: { src: F + '44cYXXRGeIvFk91sDB6DoPn8Ao.png', alt: 'The Hinterview Chrome extension recording a video intro' },
    description: 'Sam Harris designed the Hinterview Chrome extension so recruiters record and share video intros from the browser, saving ~30 seconds a video.',
    intro: [
      'Recruiters recorded video intros in one tab and shared them from another. The extension moves capture and sharing into the browser they already work in.',
    ],
    stats: [{ value: '~30s', label: 'saved on every video recorded, measured in testing' }],
    sections: [
      {
        label: 'Approach 1',
        heading: "Designing 'Record a Hintro'",
        text: 'Capture and sharing built into the browser, no tab-hopping, with the key actions placed to keep clicks to a minimum and easy for recruiters of any technical level.',
        shots: [
          { src: F + '4pjLSQgTiMx6zPb7bO4wzjnVqs0.jpeg', alt: 'Extension flow sketches' },
          { src: F + 'H1fEvrtOpdTx4LRmab4cpcyTFY.jpeg', alt: 'Extension user flow' },
        ],
      },
      {
        label: 'Approach 2',
        heading: 'Validated with users',
        text: 'Recruiters tested the final UI. Satisfaction went up, and they saved an average of 30 seconds per video recorded.',
        shots: [
          { src: F + '44cYXXRGeIvFk91sDB6DoPn8Ao.png', alt: 'Final extension UI' },
          { src: F + 'Dq16sDH5cqQ0EZ8jvWfCHlvg17k.jpeg', alt: 'Sharing a recorded video' },
        ],
      },
    ],
    details: [
      { label: 'Role', value: 'Sole UX/UI designer' },
      { label: 'Impact', value: '~30s saved per video' },
      { label: 'Platform', value: 'Chrome extension' },
    ],
  },
];

export const featured = ['society-billing', 'notifications', 'atlas'];
export const bySlug = (slug: string) => projects.find((p) => p.slug === slug)!;
export const nextOf = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};
