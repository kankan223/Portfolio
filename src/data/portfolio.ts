export type NavId =
  | 'home'
  | 'about'
  | 'journey'
  | 'skills'
  | 'projects'
  | 'research'
  | 'contact';

export type SceneId =
  | 'home'
  | 'about'
  | 'city'
  | 'education'
  | 'journey'
  | 'skills'
  | 'projects'
  | 'research'
  | 'lab'
  | 'contact';

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  icon: 'mail' | 'github' | 'linkedin' | 'codeforces';
}

export interface SkillGroup {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  description: string;
  skills: string[];
  /** Star positions in the 1000 x 600 constellation map. */
  stars: { x: number; y: number; name: string; size: number }[];
  /** Connective paths drawn through groups of star indices. */
  paths: number[][];
}

export interface Project {
  slug: string;
  index: string;
  title: string;
  category: string;
  shortDescription: string;
  description: string;
  stack: string[];
  features: string[];
  status?: string;
  repo: string;
  live?: string;
  image?: string;
  imageAlt?: string;
  imageNote?: string;
  art: 'network' | 'data' | 'eco' | 'weather' | 'rocket';
  accent: string;
  accentSoft: string;
  size: 'wide' | 'tall' | 'standard';
}

export interface ResearchRecord {
  id: string;
  index: string;
  title: string;
  type: string;
  date: string;
  dateLabel: string;
  authors: { name: string; affiliation?: string }[];
  doi: string;
  url: string;
  license: string;
  version: string;
  summary: string;
  context: string;
  focus: string[];
}

export interface JourneyStation {
  id: string;
  index: string;
  title: string;
  kicker: string;
  description: string;
  focus: string[];
  progress: number;
}

export const profile = {
  name: 'Kankan Kalita',
  firstName: 'Kankan',
  lastName: 'Kalita',
  role: 'Computer Science Student · Developer · Cybersecurity Enthusiast',
  headline: 'Curiosity Builds. Code Connects. Innovation Begins.',
  shortIntro: 'A computer science student exploring software, security and intelligent systems.',
  intro:
    "I'm Kankan, a Computer Science and Engineering student at NIT Silchar. I enjoy building software, understanding how computer systems work and exploring the intersection of cybersecurity, networking, research and intelligent technology. I'm interested in learning by building, testing ideas and experimenting with practical projects.",
  about:
    "I'm a Computer Science and Engineering student at NIT Silchar. I like understanding how technology works beneath the surface and turning what I learn into practical projects. My interests range from software development and cybersecurity to computer networks, Linux and research-driven experimentation.",
  degree: 'B.Tech — Computer Science and Engineering',
  institution: 'National Institute of Technology Silchar',
  graduation: '2029',
  location: 'Assam, India',
  email: 'kankankalita223@gmail.com',
  enjoys: [
    'Building practical software tools.',
    'Exploring how networks and systems work.',
    'Learning cybersecurity through hands-on projects.',
    'Experimenting with automation and intelligent systems.',
    'Understanding research and reproducibility.',
  ],
  exploration: [
    'Cybersecurity and security tooling',
    'Software and application development',
    'Computer networks and TCP/IP',
    'Linux, Bash and system-level exploration',
    'Artificial Intelligence and Machine Learning',
    'Research and reproducible experimentation',
    'Open-source development',
    'Embedded systems, robotics and automation',
    'Space, rocketry and technical experimentation',
  ],
} as const;

export const socialLinks: SocialLink[] = [
  {
    label: 'Email',
    href: `mailto:${profile.email}`,
    handle: profile.email,
    icon: 'mail',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/kankan223',
    handle: '@kankan223',
    icon: 'github',
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/kankan-kalita-2a3548210/',
    handle: 'Kankan Kalita',
    icon: 'linkedin',
  },
  {
    label: 'Codeforces',
    href: 'https://codeforces.com/profile/kankan0',
    handle: 'kankan0',
    icon: 'codeforces',
  },
];

export const navItems: { id: NavId; label: string; chapter: string }[] = [
  { id: 'home', label: 'Home', chapter: 'The Opening Sky' },
  { id: 'about', label: 'About', chapter: 'The Celestial Journey' },
  { id: 'journey', label: 'Journey', chapter: 'The Learning Journey' },
  { id: 'skills', label: 'Skills', chapter: 'The Constellation Universe' },
  { id: 'projects', label: 'Projects', chapter: 'The Memory Gallery' },
  { id: 'research', label: 'Research', chapter: 'The Research Observatory' },
  { id: 'contact', label: 'Contact', chapter: 'The Final Destination' },
];

export const sceneChapters: { id: SceneId; nav: NavId; number: string; label: string }[] = [
  { id: 'home', nav: 'home', number: '01', label: 'Opening Sky' },
  { id: 'about', nav: 'about', number: '02', label: 'Celestial Journey' },
  { id: 'city', nav: 'about', number: '03', label: 'Golden Hour City' },
  { id: 'education', nav: 'about', number: '04', label: 'The Campus' },
  { id: 'journey', nav: 'journey', number: '05', label: 'Learning Journey' },
  { id: 'skills', nav: 'skills', number: '06', label: 'Constellations' },
  { id: 'projects', nav: 'projects', number: '07', label: 'Memory Gallery' },
  { id: 'research', nav: 'research', number: '08', label: 'Observatory' },
  { id: 'lab', nav: 'research', number: '09', label: 'Workshop' },
  { id: 'contact', nav: 'contact', number: '10', label: 'Final Destination' },
];

export const skillGroups: SkillGroup[] = [
  {
    id: 'programming',
    index: '01',
    title: 'Programming',
    shortTitle: 'Languages',
    description: 'The languages I use to turn ideas into working tools and small experiments.',
    skills: ['C', 'C++', 'Python'],
    stars: [
      { x: 130, y: 245, name: 'C', size: 7 },
      { x: 205, y: 150, name: 'C++', size: 8 },
      { x: 300, y: 188, name: 'Python', size: 9.5 },
      { x: 250, y: 320, name: '', size: 5 },
      { x: 105, y: 345, name: '', size: 4 },
    ],
    paths: [
      [0, 1, 2, 3, 0],
      [0, 4, 3],
    ],
  },
  {
    id: 'systems',
    index: '02',
    title: 'Systems & command line',
    shortTitle: 'Systems',
    description: 'Working knowledge of Linux, Bash and terminal-first workflows.',
    skills: ['Linux', 'Bash', 'Terminal workflows'],
    stars: [
      { x: 490, y: 165, name: 'Linux', size: 9 },
      { x: 580, y: 110, name: 'Bash', size: 7.5 },
      { x: 650, y: 220, name: 'Terminal', size: 8 },
      { x: 560, y: 300, name: '', size: 5 },
      { x: 460, y: 270, name: '', size: 4.5 },
    ],
    paths: [
      [0, 1, 2, 3, 4, 0],
      [0, 3],
    ],
  },
  {
    id: 'security',
    index: '03',
    title: 'Networking & cybersecurity',
    shortTitle: 'Security',
    description: 'Networking fundamentals, TCP/IP and building security tooling such as NetSpecter.',
    skills: ['Networking fundamentals', 'TCP/IP', 'Security tooling'],
    stars: [
      { x: 760, y: 120, name: 'TCP/IP', size: 8.5 },
      { x: 875, y: 178, name: 'Networks', size: 7.5 },
      { x: 815, y: 292, name: 'Tooling', size: 9 },
      { x: 705, y: 250, name: '', size: 5 },
      { x: 900, y: 330, name: '', size: 4 },
    ],
    paths: [
      [0, 1, 2, 3, 0],
      [2, 4],
    ],
  },
  {
    id: 'tools',
    index: '04',
    title: 'Development tools',
    shortTitle: 'Tools',
    description: 'The everyday toolkit I use to write, version and share code.',
    skills: ['Git', 'GitHub', 'VS Code'],
    stars: [
      { x: 235, y: 500, name: 'Git', size: 8 },
      { x: 340, y: 548, name: 'GitHub', size: 7.5 },
      { x: 165, y: 565, name: 'VS Code', size: 6.5 },
      { x: 285, y: 435, name: '', size: 4.5 },
    ],
    paths: [
      [0, 1, 2, 0],
      [0, 3],
    ],
  },
  {
    id: 'exploration',
    index: '05',
    title: 'Areas of exploration',
    shortTitle: 'Exploring',
    description: 'Things I am currently learning about and experimenting with — interests, not claims of mastery.',
    skills: ['Artificial Intelligence & Machine Learning', 'Automation', 'Embedded systems'],
    stars: [
      { x: 610, y: 500, name: 'AI / ML', size: 8.5 },
      { x: 760, y: 468, name: 'Automation', size: 7.5 },
      { x: 850, y: 548, name: 'Embedded', size: 8 },
      { x: 650, y: 570, name: '', size: 4.5 },
      { x: 925, y: 450, name: '', size: 4 },
    ],
    paths: [
      [0, 1, 2, 3, 0],
      [1, 4],
    ],
  },
];

export const projects: Project[] = [
  {
    slug: 'netspecter',
    index: '01',
    title: 'NetSpecter',
    category: 'Cybersecurity / Python CLI toolkit',
    shortDescription:
      'A modular command-line toolkit for networking, system insights, password generation and everyday file tasks.',
    description:
      'NetSpecter is a learning-focused Python command-line toolkit for networking, cybersecurity, system monitoring and file management. It is under active development and gives Kankan a practical space to explore sockets, concurrency and terminal-first tooling.',
    stack: ['Python 3.11+', 'argparse', 'sockets', 'ThreadPoolExecutor', 'psutil'],
    features: [
      'Multithreaded TCP port scanner with hostname resolution, service labels, latency measurements and optional JSON reports',
      'System information command',
      'Secure password generator',
      'Directory analyzer that writes TXT and JSON reports',
      'File organizer',
      'Optional Rich-enhanced output listed as planned work — not yet part of the core experience',
    ],
    status: 'Active development',
    repo: 'https://github.com/kankan223/NetSpecter',
    image: './projects/netspecter-scanner.png',
    imageAlt: 'NetSpecter port scanner running in a terminal, from the project repository',
    imageNote: 'Scanner screenshot from the NetSpecter repository',
    art: 'network',
    accent: '#64dfff',
    accentSoft: 'rgba(100, 223, 255, 0.18)',
    size: 'wide',
  },
  {
    slug: 'quote-scraper',
    index: '02',
    title: 'Quote Scraper',
    category: 'Python automation / web scraping',
    shortDescription:
      'A small, dependable CLI that gathers quotes across pages and writes a clean CSV.',
    description:
      'A Python command-line web scraper that collects quote text and authors from Quotes to Scrape across multiple pages and exports them to CSV. The project focuses on validation, persistent sessions and graceful handling of page-level failures.',
    stack: ['Python', 'Requests', 'BeautifulSoup', 'urllib3 retries', 'argparse', 'csv'],
    features: [
      'Multi-page scraping with a configurable page count',
      'Quote text and author extraction',
      'Configurable CSV output filename',
      'Retry handling for selected HTTP status codes',
      'Input validation and per-page error handling',
    ],
    repo: 'https://github.com/kankan223/quote-scraper',
    art: 'data',
    accent: '#ffcf70',
    accentSoft: 'rgba(255, 207, 112, 0.16)',
    size: 'standard',
  },
  {
    slug: 'eco-website',
    index: '03',
    title: 'ECO Website',
    category: 'Web development / NIT Silchar Eco Club',
    shortDescription:
      'A responsive club platform for activities, events, stories, gallery and team — with an admin content workflow.',
    description:
      "A responsive web platform for the NIT Silchar Eco Club. The project brings together public pages for club activities, events, achievements, team, the Noixorgo magazine, blogs, gallery and merchandise, alongside an administrator CMS. Kankan's GitHub URL resolves to the ECO-Website-Production fork.",
    stack: ['React 19', 'Vite', 'Tailwind CSS 4', 'React Router', 'Supabase', 'Framer Motion'],
    features: [
      'Public routes for home, Noixorgo, events, blog, gallery, team and merchandise',
      'Blog search and category filters',
      'Team batch filters',
      'Local JSON fallback content for the public site',
      'Theme toggle and lazy-loaded routes',
      'Supabase-backed content and admin workflow',
    ],
    status: 'Live site',
    repo: 'https://github.com/kankan223/ECO-Website',
    live: 'https://eco-website-rho.vercel.app/',
    image: './projects/eco-preview.webp',
    imageAlt: 'Environmental hero artwork from the ECO-Website repository',
    imageNote: 'Hero artwork from the ECO-Website repository',
    art: 'eco',
    accent: '#8fe3a8',
    accentSoft: 'rgba(143, 227, 168, 0.16)',
    size: 'tall',
  },
  {
    slug: 'weather-app',
    index: '04',
    title: 'Weather App',
    category: 'Application development / Desktop',
    shortDescription:
      'A first PyQt5 desktop build: search a city and fetch its current weather.',
    description:
      'A PyQt5 desktop application built as a first step into GUI development. It asks OpenWeatherMap for the current weather in a chosen city and shows the temperature and conditions. The repository documents an important lesson in API-key setup and environment-based configuration.',
    stack: ['Python', 'PyQt5', 'Requests', 'OpenWeatherMap API'],
    features: [
      'City search with a focused desktop interface',
      'Current temperature and weather description',
      'Error handling for HTTP, connection, timeout and request errors',
      'API key read from an environment variable',
      'Screenshot and setup notes included in the repository',
    ],
    status: 'Learning project · current repository snapshot may need a small syntax fix before running',
    repo: 'https://github.com/kankan223/weather-app',
    image: './projects/weather-app.png',
    imageAlt: 'Weather App desktop interface screenshot from the project repository',
    imageNote: 'Screenshot from the Weather App repository',
    art: 'weather',
    accent: '#b9d9ff',
    accentSoft: 'rgba(185, 217, 255, 0.16)',
    size: 'standard',
  },
  {
    slug: 'sky-rocketry',
    index: '05',
    title: 'Sky Rocketry',
    category: 'Experimental / PyQt5 clicker game',
    shortDescription:
      'An incremental desktop game about clicks, factory upgrades and finally getting a rocket off the ground.',
    description:
      'Sky Rocketry is a learning project built with PyQt5: an incremental clicker game where clicks earn currency, factories add passive income and eight rocket parts must be assembled before launch. Launching resets progress, doubles click power and keeps a best-time record.',
    stack: ['Python', 'PyQt5'],
    features: [
      'Click-to-earn loop with upgradeable click power',
      'Factory upgrades that generate passive income',
      'Eight rocket components to purchase and assemble',
      'Launch timer and best launch-time record',
      'Launch reset that doubles click power',
    ],
    status: 'Learning project',
    repo: 'https://github.com/kankan223/sky-rocketry',
    image: './projects/sky-rocketry.png',
    imageAlt: 'Sky Rocketry game interface screenshot from the project repository',
    imageNote: 'Screenshot from the Sky Rocketry repository',
    art: 'rocket',
    accent: '#ff9d7a',
    accentSoft: 'rgba(255, 157, 122, 0.16)',
    size: 'wide',
  },
];

export const researchRecords: ResearchRecord[] = [
  {
    id: 'zenodo-23074395',
    index: '01',
    title:
      'Code and results for: Micro-Olfaction: Few-Shot Streaming Drift Compensation for Gas Sensor Arrays on Microcontrollers',
    type: 'Software record',
    date: '2026-09-29',
    dateLabel: '29 September 2026',
    authors: [{ name: 'Sagar Paul' }],
    doi: '10.5281/zenodo.23074395',
    url: 'https://zenodo.org/records/23074395',
    license: 'MIT License',
    version: 'paper-v3-preprint',
    summary:
      'Code, results and manuscript source for the preprint “Micro-Olfaction: Few-Shot Streaming Drift Compensation for Gas Sensor Arrays on Microcontrollers”, archived with the preprint source and twin-array validation added.',
    context:
      'Kankan is not listed as an author on this software record. His research involvement has included MOX gas-sensor research support, hardware-related checks and reproducibility and verification work.',
    focus: ['Reproducibility', 'Twin-array validation', 'Audit script'],
  },
  {
    id: 'zenodo-23641521',
    index: '02',
    title: 'Listen Before You Burn: Sentinel-Gated Power Management in MOx Sensor Arrays',
    type: 'Preprint',
    date: '2026-10-25',
    dateLabel: '25 October 2026',
    authors: [
      { name: 'Sagar Paul', affiliation: 'Independent researcher' },
      { name: 'Kankan Kalita', affiliation: 'National Institute of Technology Silchar' },
    ],
    doi: '10.5281/zenodo.23641521',
    url: 'https://zenodo.org/records/23641521',
    license: 'CC BY 4.0',
    version: 'v1',
    summary:
      'The preprint studies gating seven heaters in an eight-sensor MOx array behind one continuously heated sentinel sensor. In a retrospective evaluation on existing home recordings, the sentinel detected 31 of 33 held-out onsets within ten minutes, and the modelled average power fell from 2.03 W to 0.36 W. The abstract explicitly notes that no device was built and that power is modelled.',
    context:
      'Kankan is listed as a co-author on this preprint. The Zenodo record does not itemize individual contributions, so none are inferred here.',
    focus: ['MOx gas sensors', 'Power management', 'Co-author'],
  },
];

export const journeyStations: JourneyStation[] = [
  {
    id: 'programming',
    index: '01',
    title: 'Programming',
    kicker: 'Where the track begins',
    description:
      'C, C++ and Python are the languages behind my coursework and practical software projects. I learn them by building small, useful things rather than collecting theory alone.',
    focus: ['C', 'C++', 'Python', 'Problem solving'],
    progress: 0.06,
  },
  {
    id: 'cybersecurity',
    index: '02',
    title: 'Cybersecurity',
    kicker: 'Looking beneath the surface',
    description:
      'My security interest started with wanting to understand how systems and networks really behave. Building NetSpecter has been a hands-on way to explore networking fundamentals, TCP/IP and security tooling.',
    focus: ['Networking fundamentals', 'TCP/IP', 'Security tooling', 'NetSpecter'],
    progress: 0.235,
  },
  {
    id: 'systems',
    index: '03',
    title: 'Networking & systems',
    kicker: 'The command line as a workspace',
    description:
      'I use Linux, Bash and terminal-first workflows to understand what happens beneath the interface. This is a working knowledge that keeps growing through daily use and experimentation.',
    focus: ['Linux', 'Bash', 'Terminal workflows', 'System exploration'],
    progress: 0.41,
  },
  {
    id: 'research',
    index: '04',
    title: 'Research & verification',
    kicker: 'Making results reproducible',
    description:
      'My involvement in MOX gas-sensor research has included hardware-related checks and reproducibility and verification tasks. Two public Zenodo records document the work; a physical gas sensor was not available for every contemplated verification step.',
    focus: ['Reproducibility', 'Verification', 'MOX gas sensors', 'Zenodo records'],
    progress: 0.585,
  },
  {
    id: 'ai',
    index: '05',
    title: 'AI & automation',
    kicker: 'An open platform',
    description:
      'Artificial Intelligence, machine learning and automation are areas I am actively exploring. I am interested in how intelligent tools can support practical work, and I am learning through experiments rather than claiming finished products.',
    focus: ['AI / ML', 'Automation', 'Experimentation'],
    progress: 0.76,
  },
  {
    id: 'embedded',
    index: '06',
    title: 'Embedded systems & robotics',
    kicker: 'Ideas that leave the screen',
    description:
      'Robotics, electronics, embedded systems and space technology are areas of curiosity and early exploration. Sky Rocketry is a small learning project in this space; larger hardware work is something I want to grow into.',
    focus: ['Robotics', 'Electronics', 'Embedded systems', 'Rocketry interest'],
    progress: 0.93,
  },
];

export const cityHotspots = [
  {
    id: 'window',
    label: 'The lit window',
    index: '01',
    title: 'Studying at NIT Silchar',
    body: 'B.Tech in Computer Science and Engineering at the National Institute of Technology Silchar. Expected graduation: 2029. Based in Assam, India.',
    tags: ['B.Tech CSE', 'NIT Silchar', 'Class of 2029'],
    x: 24,
    y: 58,
  },
  {
    id: 'signpost',
    label: 'The signpost',
    index: '02',
    title: 'What I enjoy',
    body: 'Building practical tools, understanding networks and systems, learning security through projects and testing ideas until they make sense.',
    tags: ['Build', 'Break gently', 'Understand', 'Repeat'],
    x: 66,
    y: 61,
  },
  {
    id: 'board',
    label: 'The station board',
    index: '03',
    title: 'How I learn',
    body: 'I like understanding how technology works beneath the surface and turning what I learn into practical projects — from software and cybersecurity to networks, Linux and research-driven experimentation.',
    tags: ['Software', 'Cybersecurity', 'Networks', 'Linux', 'Research'],
    x: 47,
    y: 73,
  },
  {
    id: 'ribbon',
    label: 'The red ribbon',
    index: '04',
    title: 'A small note on connection',
    body: '“Every project starts as a thread of curiosity. Follow it long enough and it connects you to people, ideas and places you never expected.”',
    tags: ['Curiosity', 'Connection', 'Continuity'],
    x: 84,
    y: 34,
  },
] as const;

export const workshopAreas = [
  {
    id: 'robotics',
    title: 'Robotics & embedded systems',
    line: 'Curious about how code meets motors, sensors and physical systems.',
    detail:
      'An early area of exploration. I am interested in the boundary where software has to deal with real-world timing, hardware and uncertainty.',
    icon: 'cpu',
  },
  {
    id: 'electronics',
    title: 'Electronics & small hardware',
    line: 'Learning by taking apart, checking and rebuilding small systems.',
    detail:
      'Hands-on hardware checks and small experiments are part of how I learn. Nothing here is presented as a finished product.',
    icon: 'circuit',
  },
  {
    id: 'space',
    title: 'Space & rocketry',
    line: 'A lasting interest, with one small clicker game to show for it so far.',
    detail:
      'Sky Rocketry is a PyQt5 learning project about assembling and launching a rocket. The wider interest in space and rocketry is still exactly that — an interest.',
    icon: 'rocket',
  },
  {
    id: 'automation',
    title: 'AI-powered automation',
    line: 'Exploring where intelligent tools can make practical work lighter.',
    detail:
      'I am learning about AI, machine learning and automation by experimenting with small ideas. No deployed intelligent products are claimed.',
    icon: 'sparkles',
  },
  {
    id: 'open-source',
    title: 'Open-source development',
    line: 'Sharing the process, reading other people’s code and learning in public.',
    detail:
      'My repositories are public learning spaces. I value readable code, useful documentation and the habit of shipping improvements in small steps.',
    icon: 'git',
  },
] as const;

export const purvoLabs = {
  name: 'Purvo Labs',
  status: 'Early-stage initiative · exploration & development',
  description:
    'Purvo Labs is an early-stage initiative exploring how technology can address practical challenges in agriculture. The focus is on understanding real needs and developing useful, accessible solutions for farmers.',
  areas: [
    'Agriculture technology',
    'Farmer-focused software',
    'Crop and plant health tools',
    'Automation and data-driven agriculture',
  ],
  disclaimer:
    'No customers, revenue, partnerships, deployments or measurable impact are claimed. Purvo Labs is a direction being explored.',
} as const;
