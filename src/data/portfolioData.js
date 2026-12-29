import profileImg from '../images/profile-portrait.jpg';
import pwcLogo from '../images/pwc.png';
import eyLogo from '../images/ey.png';
import uofscLogo from '../images/uofsc.png';
import loomArt from '../images/agentic-loom.jpg';
import secopsArt from '../images/secops-prism.jpg';
import atlantaArt from '../images/atlanta-postcard.jpg';
import researchArt from '../images/research-sculpture.jpg';

export const ASSETS = {
  profileImg,
  pwcLogo,
  eyLogo,
  uofscLogo,
  loomArt,
  secopsArt,
  atlantaArt,
  researchArt,
};

export const LOOM_AGENTS = [
  {
    code: '01',
    name: 'Gatherer',
    note: 'SpecKit synthesizes federal compliance controls and acceptance contracts before sprint zero.',
  },
  {
    code: '02',
    name: 'Story Builder',
    note: 'Superpowers decomposes specs into edge-case-hardened ServiceNow stories & REST schemas.',
  },
  {
    code: '03',
    name: 'Tester',
    note: 'Automated ATF assertions and CI/CD regression gates verify zero breakage across 10+ devs.',
  },
  {
    code: '04',
    name: 'Docs Writer',
    note: 'Self-updating CLAUDE.md graphs, ADRs, and operational runbooks emitted alongside every release.',
  },
];

export const PROFILE = {
  displayName: 'Ishu Singh',
  formalName: 'Prathamjeet “Ishu” Singh',
  email: 'prathamjeet2@gmail.com',
  linkedin: 'https://www.linkedin.com/in/prathamjeet-singh-0041781b4/',
  github: 'https://github.com/IshuSingh1',
  ishionUrl: 'https://ishion-6e2a0.web.app',
  rubiksRepoUrl: 'https://github.com/IshuSingh1/3d-pocket-rubiks-cube',
  location: 'Atlanta, GA',
  citizenship: 'U.S. Citizen · Clearance Eligible',
  bioShort:
    'ServiceNow Consultant & AI-native systems architect with 4+ years of enterprise consulting (PwC, EY) and 8 years of CS—pioneering custom agentic AI pipelines and federally certified enterprise platforms.',
};

export const ROOMS = [
  {
    index: 0,
    roman: 'I',
    navLabel: 'Presence',
    catalogue: 'ROOM I / V · ATLANTA, GA · U.S. CITIZEN · CLEARANCE ELIGIBLE',
    titleLine1: 'Prathamjeet',
    titleAccent: '“Ishu”',
    titleLine2: 'Singh',
    statement:
      'Architecting agentic AI systems and federally certified enterprise platforms where precision meets speed.',
    metrics: [
      { value: '4+ yrs', label: 'Enterprise Consulting' },
      { value: '8 yrs', label: 'Computer Science' },
      { value: 'CSA · ITIL v5', label: 'Certified' },
    ],
    inspectorKey: 'portrait',
    medium: 'Portrait on archival canvas · Interactive celestial arcs',
  },
  {
    index: 1,
    roman: 'II',
    navLabel: 'The Loom',
    catalogue: 'ROOM II / V · PRICEWATERHOUSECOOPERS (PwC) · 2024 — PRESENT',
    titleLine1: 'The Agentic',
    titleAccent: 'Loom',
    titleLine2: '',
    statement:
      'Four specialized LLM agents—Gatherer, Story Builder, Tester, Docs—woven into federal ServiceNow delivery via Claude Code, MCP, SpecKit & Superpowers.',
    metrics: [
      { value: '+40%', label: 'Project Throughput' },
      { value: '-30%', label: 'Delivery Cycle' },
      { value: '10+', label: 'Federal Engineers Led' },
    ],
    inspectorKey: 'agentic',
    medium: 'Tensioned brass & cobalt silk · Sweep cursor through the loom',
  },
  {
    index: 2,
    roman: 'III',
    navLabel: 'The Citadel',
    catalogue: 'ROOM III / V · ERNST & YOUNG (EY) · 2022 — 2024',
    titleLine1: 'The Glass',
    titleAccent: 'Citadel',
    titleLine2: '',
    statement:
      'A custom ServiceNow Firewall Management platform and automated Acunetix 360 SecOps pipeline turning days of vulnerability triage into hours.',
    metrics: [
      { value: '10×', label: 'Faster Resolution' },
      { value: 'Acunetix', label: 'Automated SecOps' },
      { value: 'App Engine', label: 'Custom Platform' },
    ],
    inspectorKey: 'secops',
    medium: 'Smoked optical glass & brushed steel · Steer light across the barrier',
  },
  {
    index: 3,
    roman: 'IV',
    navLabel: 'Permutation',
    catalogue: 'ROOM IV / V · UNIVERSITY OF SOUTH CAROLINA · AAAI ’22',
    titleLine1: 'Spatial',
    titleAccent: 'Permutation',
    titleLine2: '',
    statement:
      'Co-authored AAAI 2022 research on ALLURE—a multi-modal Rubik’s Cube AI tutor—alongside Big Data ’22 health NLP and RASA mobile chatbots.',
    metrics: [
      { value: 'AAAI ’22', label: 'Published Research' },
      { value: '3.68', label: 'Major CS GPA' },
      { value: 'McNair', label: 'Junior Fellow' },
    ],
    inspectorKey: 'cube',
    medium: 'Interactive 3D architectural monolith · Drag anywhere to orbit',
  },
  {
    index: 4,
    roman: 'V',
    navLabel: 'Horizon',
    catalogue: 'ROOM V / V · ISHION LIVE WORKSPACE & ATLANTA DISPATCH',
    titleLine1: 'Across the',
    titleAccent: 'Horizon',
    titleLine2: '',
    statement:
      'Shipping full-stack products like Ishion (real-time Firebase Kanban) and open to Forward Deployed AI, ServiceNow architecture, and ambitious builds.',
    metrics: [
      { value: 'Ishion', label: 'Live React + Firebase App' },
      { value: 'CSA · ITIL v5', label: 'Platform Credentials' },
      { value: 'Atlanta, GA', label: 'Clearance Eligible' },
    ],
    inspectorKey: 'pass',
    medium: 'Swiss horizon lithograph · Sweep sky to paint golden trails',
  },
];

export const INSPECTOR_CONTENT = {
  portrait: {
    id: 'portrait',
    eyebrow: 'CURATORIAL DOSSIER · ROOM I',
    title: 'Prathamjeet “Ishu” Singh',
    subtitle: 'ServiceNow Consultant / Developer · Forward Deployed AI Alignment',
    heroImage: profileImg,
    stats: [
      { value: '4+ yrs', label: 'PwC & EY Consulting' },
      { value: '8 yrs', label: 'CS Foundation' },
      { value: 'U.S.', label: 'Clearance Eligible' },
    ],
    highlights: [
      'Leading a 10+ engineer Sales & Order Management delivery team inside a federally certified ServiceNow instance at PwC.',
      'Pioneering agentic AI pipelines (Claude Code, MCP, Gemini, Cursor, Superpowers, SpecKit) driving +40% throughput and -30% delivery cycles.',
      'B.S. Computer Science (University of South Carolina, 3.68 Major GPA, McNair Junior Fellows Scholar) · ServiceNow CSA & ITIL v5 Certified.',
    ],
    tags: ['PwC', 'Ex-EY', 'UofSC CS', 'ServiceNow CSA', 'ITIL v5', 'Clearance Eligible'],
  },
  agentic: {
    id: 'agentic',
    eyebrow: 'CURATORIAL DOSSIER · ROOM II · PwC',
    title: 'The Agentic Loom',
    subtitle: 'Aug 2024 – Present · Atlanta, GA',
    heroImage: loomArt,
    stats: [
      { value: '+40%', label: 'Project Throughput' },
      { value: '-30%', label: 'Delivery Cycle Time' },
      { value: '10+', label: 'Engineers Led' },
    ],
    highlights: [
      'Pioneered agentic AI development using Claude Code, MCP integrations, Gemini, and Cursor—building production code and CI/CD pipelines that boosted project throughput by 40%.',
      'Engineered custom multi-agent LLM accelerators (Requirement Gatherer, Story Builder, Tester, Documentation Writer) using Superpowers and SpecKit, cutting delivery times by 30%.',
      'Lead a cross-functional team of 10+ engineers deploying Sales & Order Management in a federally certified ServiceNow instance.',
      'Architected end-to-end ITSM, Now Assist AI Agents, Flow Designer, REST integrations, Business Rules, and reusable practice accelerators.',
    ],
    tags: [
      'Now Assist',
      'Claude Code',
      'CLAUDE.md',
      'MCP',
      'SpecKit',
      'Superpowers',
      'BMAD',
      'Gemini',
      'Cursor',
      'ServiceNow SDK',
    ],
  },
  secops: {
    id: 'secops',
    eyebrow: 'CURATORIAL DOSSIER · ROOM III · EY',
    title: 'The Glass Citadel',
    subtitle: 'Aug 2022 – Aug 2024 · Atlanta, GA',
    heroImage: secopsArt,
    stats: [
      { value: '10×', label: 'Faster Resolution' },
      { value: 'Acunetix', label: 'Automated SecOps' },
      { value: 'CI/CD', label: 'Agile Squad Lead' },
    ],
    highlights: [
      'Developed a custom Firewall Management application in ServiceNow App Engine, improving ticket resolution time by 10×.',
      'Designed and implemented automated Security Operations workflows ingesting Acunetix 360 vulnerability data mapped directly to CMDB CI owners.',
      'Led agile teams shipping enterprise ServiceNow modules with streamlined CI/CD pipelines while supporting client functional analysis and pipeline metrics.',
    ],
    tags: ['App Engine', 'SecOps', 'Acunetix 360', 'REST APIs', 'CMDB', 'ITAM', 'CI/CD'],
  },
  cube: {
    id: 'cube',
    eyebrow: 'CURATORIAL DOSSIER · ROOM IV · UofSC',
    title: 'ALLURE · AAAI ’22 & Research',
    subtitle: 'May 2021 – Aug 2022 · Columbia, SC',
    heroImage: researchArt,
    stats: [
      { value: 'AAAI ’22', label: 'ALLURE Paper' },
      { value: 'Big Data', label: 'Health NLP ’22' },
      { value: 'RASA', label: 'QuitStart Android' },
    ],
    highlights: [
      'Contributed to ALLURE, a multi-modal guided environment teaching Rubik’s Cube problem-solving, featured in Proceedings of AAAI 2022.',
      'Built an open-source interactive 3D Pocket Rubik’s Cube in JavaScript.',
      'Co-authored COVID-19 and Substance Use Disorder Twitter analytics research (Big Data Health Science 2022) and embedded RASA chatbots into the QuitStart Android app with Firebase.',
    ],
    tags: ['AAAI 2022', 'Python', 'Matplotlib', 'RASA AI', 'JavaScript 3D', 'Firebase'],
    link: { label: 'View 3D Pocket Rubik’s Cube on GitHub ↗', href: 'https://github.com/IshuSingh1/3d-pocket-rubiks-cube' },
  },
  pass: {
    id: 'pass',
    eyebrow: 'CURATORIAL DOSSIER · ROOM V · STACK & BUILDS',
    title: 'Ishion, Stack & Credentials',
    subtitle: 'Full-Stack Engineering · ServiceNow · Certifications',
    heroImage: atlantaArt,
    stats: [
      { value: 'CSA', label: 'ServiceNow Admin' },
      { value: 'ITIL v5', label: 'Certified' },
      { value: '3.68', label: 'UofSC CS GPA' },
    ],
    highlights: [
      'Ishion (Live Web App): Real-time drag-and-drop Kanban task workspace built with React, TypeScript, Firebase, and Tailwind.',
      'ServiceNow & AI: Now Assist, AI Agents, ServiceNow SDK, Flow Designer, Integration Hub, App Engine, SecOps, ITSM, ITAM, CMDB.',
      'Dev & LLM Tooling: JavaScript, Python, Java, SQL, React, Git/GitHub, Claude Code, MCP, Cursor, Gemini, Superpowers, SpecKit, BMAD, Power Automate.',
      'Credentials: ServiceNow CSA · ITIL v5 · U.S. Citizen (Eligible for U.S. Government Security Clearance) · McNair Junior Fellows Scholar.',
    ],
    tags: ['Ishion', 'React', 'TypeScript', 'Firebase', 'ServiceNow CSA', 'ITIL v5', 'Clearance Eligible'],
    link: { label: 'Launch Ishion Live App ↗', href: 'https://ishion-6e2a0.web.app' },
  },
};

export const RESUME_SUMMARY = {
  experience: [
    {
      company: 'PricewaterhouseCoopers (PwC)',
      role: 'ServiceNow Consultant / Developer',
      dates: 'Aug 2024 – Present · Atlanta, GA',
      bullets: [
        'Pioneered agentic AI dev (Claude Code, MCP, Gemini, Cursor) & CI/CD pipelines -> +40% project throughput.',
        'Engineered 4 custom LLM agents (Gatherer, Story Builder, Tester, Docs) via Superpowers & SpecKit -> -30% delivery time.',
        'Lead 10+ engineers shipping Sales & Order Management in a federally certified ServiceNow instance.',
        'Architected end-to-end ITSM, Flow Designer, Now Assist, REST integrations & reusable practice accelerators.',
      ],
    },
    {
      company: 'Ernst & Young (EY)',
      role: 'ServiceNow Consultant / Developer',
      dates: 'Aug 2022 – Aug 2024 · Atlanta, GA',
      bullets: [
        'Developed a custom Firewall Management app in ServiceNow App Engine -> 10× faster ticket resolution.',
        'Designed automated Acunetix 360 vulnerability workflows for enterprise Security Operations (SecOps).',
        'Led agile delivery teams building custom ServiceNow modules and CI/CD pipelines.',
      ],
    },
    {
      company: 'University of South Carolina',
      role: 'Research Assistant & Developer',
      dates: 'May 2021 – Aug 2022 · Columbia, SC',
      bullets: [
        'Contributed to ALLURE multi-modal Rubik’s Cube AI environment (Proceedings of AAAI 2022).',
        'Co-authored COVID-19 & SUD Twitter analytics paper (Big Data Health Science 2022); integrated RASA chatbot into QuitStart Android with Firebase.',
      ],
    },
  ],
  skills: {
    'ServiceNow & AI':
      'Now Assist, AI Agents, ServiceNow SDK, Flow Designer, Integration Hub, App Engine, SecOps, ITSM, ITAM, CMDB, Custom Apps',
    'Dev & Agentic Tools':
      'JavaScript, Python, Java, SQL, React, Git/GitHub, Claude Code, CLAUDE.md, MCP, Cursor, Gemini, Superpowers, SpecKit, BMAD, Power Automate',
    'Credentials & Degree':
      'B.S. Computer Science (UofSC, 3.68 Major GPA, McNair Scholar) · ServiceNow CSA · ITIL v5 · U.S. Citizen (Clearance Eligible)',
  },
};
