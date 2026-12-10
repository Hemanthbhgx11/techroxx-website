export interface PillarData {
  num: string;
  label: string;
  faceCode: string;
  oneLiner: string;
  to: string;
  bullets: string[];
}

export const PILLARS: PillarData[] = [
  {
    num: '01',
    label: 'Technology',
    faceCode: 'TECH',
    oneLiner: 'Cloud, Agentic AI and MERN full-stack, taught on production-grade projects.',
    to: '/learn',
    bullets: [
      'Cloud-native deployments on AWS & Vercel',
      'Multi-agent orchestration with LangGraph & CrewAI',
      'MERN architecture with strict CI/CD & testing',
    ],
  },
  {
    num: '02',
    label: 'Industry',
    faceCode: 'INDUSTRY',
    oneLiner: 'Corporate consultancy, business automation and system integration.',
    to: '/services',
    bullets: [
      'Custom enterprise software & ERP workflows',
      'AI process automation & internal tooling',
      'End-to-end API and telemetry integration',
    ],
  },
  {
    num: '03',
    label: 'Innovation',
    faceCode: 'INNOVATION',
    oneLiner: 'R&D lab for PCB design, ESP32 telemetry and hardware prototyping.',
    to: '/services',
    bullets: [
      'Multi-layer KiCad PCB layout & DFM checks',
      'ESP32 & STM32 low-power firmware & MQTT',
      'Sensor calibration & enclosure prototyping',
    ],
  },
  {
    num: '04',
    label: 'Talent',
    faceCode: 'TALENT',
    oneLiner: 'CSE, ECE/EEE and Management tracks built around industry skills.',
    to: '/departments',
    bullets: [
      'Project-first academic department tracks',
      'Code reviews & hardware bench evaluations',
      'Cross-disciplinary product squads',
    ],
  },
  {
    num: '05',
    label: 'Careers',
    faceCode: 'CAREERS',
    oneLiner: 'Internship portfolios, mentorship and placement support.',
    to: '/careers',
    bullets: [
      'Verified intern project portfolios & demos',
      '1-on-1 engineering & resume mentorship',
      'Direct hiring partner referrals in Hyderabad',
    ],
  },
  {
    num: '06',
    label: 'Events',
    faceCode: 'EVENTS',
    oneLiner: 'Hackathons, code sprints and cloud bootcamps.',
    to: '/events',
    bullets: [
      '24-hour hardware & AI hackathons',
      '7-day intensive cloud & Agentic AI bootcamps',
      'Weekend production code sprints',
    ],
  },
];

export interface DepartmentTrack {
  id: string;
  num: string;
  name: string;
  shortName: string;
  tagline: string;
  summary: string;
  skills: string[];
  modules: { title: string; detail: string }[];
  careers: string[];
}

export const DEPARTMENTS: DepartmentTrack[] = [
  {
    id: 'cse',
    num: '01',
    name: 'Computer Science & Engineering (CSE)',
    shortName: 'CSE',
    tagline: 'Production software, distributed backends & Agentic AI.',
    summary:
      'Built for engineers who want to ship real web platforms, resilient APIs, and autonomous AI workflows instead of textbook toy apps.',
    skills: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Agentic AI', 'AWS / Docker'],
    modules: [
      {
        title: 'Module 01 · Systems & Data Structures in Practice',
        detail: 'Memory-aware algorithms, TypeScript strictness, and clean API contracts.',
      },
      {
        title: 'Module 02 · Full-Stack MERN & Cloud Production',
        detail: 'Auth, rate limiting, caching, CI/CD pipelines, and observability.',
      },
      {
        title: 'Module 03 · Agentic AI & Multi-Agent Orchestration',
        detail: 'Tool-calling agents, RAG pipelines, and deterministic evaluation.',
      },
    ],
    careers: ['Full-Stack Engineer', 'AI Systems Engineer', 'Cloud / DevOps Engineer'],
  },
  {
    id: 'ece',
    num: '02',
    name: 'Electronics & Communication (ECE / EEE)',
    shortName: 'ECE / EEE',
    tagline: 'From KiCad schematics and PCB routing to ESP32 cloud telemetry.',
    summary:
      'Hands-on hardware engineering inside our Hyderabad R&D lab — bridging copper traces, embedded C/C++, and real-time cloud dashboards.',
    skills: ['KiCad PCB', 'ESP32 / STM32', 'Embedded C', 'MQTT / BLE', 'Signal Integrity', 'Sensors'],
    modules: [
      {
        title: 'Module 01 · Schematic Capture & Multi-Layer PCB Layout',
        detail: 'Impedance control, ground planes, power regulation, and DFM rules.',
      },
      {
        title: 'Module 02 · Embedded Firmware & RTOS',
        detail: 'Interrupts, DMA, I2C/SPI/UART buses, and low-power sleep profiles.',
      },
      {
        title: 'Module 03 · IoT Telemetry & Edge-to-Cloud',
        detail: 'Secure TLS/MQTT streaming, OTA updates, and fleet monitoring.',
      },
    ],
    careers: ['Embedded Firmware Engineer', 'PCB Layout Designer', 'IoT Systems Architect'],
  },
  {
    id: 'management',
    num: '03',
    name: 'Business & Product Management',
    shortName: 'Management',
    tagline: 'Product strategy, ERP operations & data-driven execution.',
    summary:
      'Trains technical product leaders who understand engineering trade-offs, customer discovery, enterprise ERP flows, and measurable growth.',
    skills: ['Product Strategy', 'SQL & Analytics', 'ERP / SAP', 'Agile Delivery', 'GTM', 'AI Ops'],
    modules: [
      {
        title: 'Module 01 · Product Discovery & Roadmapping',
        detail: 'User interviews, PRDs, prioritization frameworks, and sprint rituals.',
      },
      {
        title: 'Module 02 · Business Analytics & ERP Systems',
        detail: 'Operational dashboards, unit economics, and enterprise workflow mapping.',
      },
      {
        title: 'Module 03 · AI-Assisted Operations & Launch',
        detail: 'Automating reporting, stakeholder alignment, and live cohort launches.',
      },
    ],
    careers: ['Product Manager', 'Business Analyst', 'Operations & ERP Lead'],
  },
];

export interface ServicePanel {
  num: string;
  id: string;
  title: string;
  category: string;
  description: string;
  deliverables: string[];
}

export const SERVICES: ServicePanel[] = [
  {
    num: '01',
    id: 'consultancy',
    title: 'Corporate Consultancy',
    category: 'Advisory & Architecture',
    description:
      'Architecture audits, cloud migration roadmaps, and dedicated engineering pods that unblock stalled product teams.',
    deliverables: ['System architecture blueprints', 'Codebase & security audits', 'Embedded team mentorship'],
  },
  {
    num: '02',
    id: 'automation',
    title: 'Business Automation',
    category: 'AI & Workflows',
    description:
      'Replace repetitive manual operations with deterministic pipelines and audited AI agents connected to your existing tools.',
    deliverables: ['Agentic support & ops workflows', 'Document & invoice parsing', 'Automated reporting'],
  },
  {
    num: '03',
    id: 'integration',
    title: 'System Integration',
    category: 'Enterprise Software',
    description:
      'Connect legacy ERPs, payment gateways, CRMs, and modern web portals into one observable, fault-tolerant platform.',
    deliverables: ['REST & webhook middleware', 'Real-time sync pipelines', 'Zero-downtime cutovers'],
  },
  {
    num: '04',
    id: 'rnd',
    title: 'R&D Prototyping',
    category: 'Hardware Lab',
    description:
      'Rapid proof-of-concept builds combining custom enclosures, sensor arrays, and cloud companion apps in weeks, not quarters.',
    deliverables: ['Benchtop MVP hardware', 'Sensor validation reports', 'Pilot field units'],
  },
  {
    num: '05',
    id: 'pcb',
    title: 'PCB Design & Layout',
    category: 'Electronics',
    description:
      'Production-ready 2-to-6 layer schematics, high-speed routing, BOM optimization, and Gerber packages ready for fabrication.',
    deliverables: ['KiCad schematics & Gerbers', 'Signal & thermal review', 'Assembly-ready BOM'],
  },
  {
    num: '06',
    id: 'iot',
    title: 'IoT Telemetry',
    category: 'Edge to Cloud',
    description:
      'End-to-end ESP32/STM32 firmware, OTA fleet management, and sub-second telemetry dashboards for industrial and lab deployments.',
    deliverables: ['Encrypted MQTT/TLS firmware', 'Time-series telemetry store', 'Alerting & OTA console'],
  },
];

export interface LearnArticle {
  slug: string;
  num: string;
  topic: 'IoT' | 'Hardware' | 'AI' | 'Full-Stack';
  title: string;
  readTime: string;
  summary: string;
  sections: {
    id: string;
    heading: string;
    body: string[];
    code?: { lang: string; snippet: string };
  }[];
}

export const LEARN_ARTICLES: LearnArticle[] = [
  {
    slug: 'iot-telemetry-esp32-guide',
    num: '01',
    topic: 'IoT',
    title: 'ESP32 Telemetry & IoT Architecture Guide',
    readTime: '8 min read',
    summary:
      'Designing resilient Wi-Fi/MQTT telemetry pipelines on ESP32 with ring-buffer offline queuing and TLS certificates.',
    sections: [
      {
        id: 'overview',
        heading: 'Telemetry Pipeline Architecture',
        body: [
          'Reliable IoT telemetry starts by assuming the network will drop. Instead of blocking the sensor loop on an HTTP POST, decouple sampling from transport using a FreeRTOS queue.',
          'At Techroxx R&D Lab, every ESP32 node samples at fixed hardware timer intervals, batches readings into compact JSON or CBOR frames, and flushes over MQTT with QoS 1.',
        ],
      },
      {
        id: 'firmware',
        heading: 'Non-Blocking MQTT Publish Loop',
        body: [
          'Keep your reconnect logic exponential and non-blocking so watchdog timers never trip during router brownouts.',
        ],
        code: {
          lang: 'cpp',
          snippet: `void publishTelemetry(float tempC, float busVoltage) {
  if (!mqttClient.connected()) {
    enqueueRingBuffer({ tempC, busVoltage, ts: millis() });
    return;
  }
  char payload[96];
  snprintf(payload, sizeof(payload),
    "{\\"temp\\":%.2f,\\"v\\":%.2f,\\"uptime\\":%lu}",
    tempC, busVoltage, millis());
  mqttClient.publish("techroxx/lab/node-01", payload, true);
}`,
        },
      },
      {
        id: 'power',
        heading: 'Power Budgeting & Deep Sleep',
        body: [
          'Use deep sleep between 60-second bursts to drop average draw from ~80 mA to under 120 µA, extending LiFePO4 battery life from hours to months.',
        ],
      },
    ],
  },
  {
    slug: 'pcb-layout-design-guide',
    num: '02',
    topic: 'Hardware',
    title: 'PCB Layout & Signal Integrity',
    readTime: '10 min read',
    summary:
      'Practical 4-layer stackups, solid ground return paths, decoupling placement, and DFM checks before sending Gerbers.',
    sections: [
      {
        id: 'stackup',
        heading: 'Choosing a 4-Layer Stackup',
        body: [
          'For mixed-signal ESP32 + switching regulator boards, a Signal / Ground / Power / Signal stackup eliminates ground bounce and simplifies impedance control.',
          'Never split the ground plane underneath high-speed SPI or USB differential pairs.',
        ],
      },
      {
        id: 'decoupling',
        heading: 'Decoupling & Via Stitching',
        body: [
          'Place 100 nF ceramic capacitors within 2 mm of every VDD pin, routed to the IC pad first before dropping a via to the ground plane.',
        ],
      },
      {
        id: 'dfm',
        heading: 'Pre-Fab DFM Checklist',
        body: [
          'Verify minimum 0.15 mm trace/space, tented vias under QFN thermal pads, and clear silkscreen polarity markers before exporting Gerbers.',
        ],
      },
    ],
  },
  {
    slug: 'agentic-ai-multi-agent-workflows',
    num: '03',
    topic: 'AI',
    title: 'Agentic AI Workflows in Production',
    readTime: '9 min read',
    summary:
      'Structuring tool-calling agents with typed schemas, bounded retries, and deterministic human-in-the-loop checkpoints.',
    sections: [
      {
        id: 'graph',
        heading: 'Bounded State Graphs Over Open Loops',
        body: [
          'Unconstrained autonomous loops burn tokens and fail silently. Model multi-agent systems as explicit state machines with max-step budgets and schema-validated transitions.',
        ],
      },
      {
        id: 'tools',
        heading: 'Typed Tool Contracts',
        body: [
          'Validate every tool input and output with Zod or Pydantic so malformed model outputs trigger a targeted retry rather than corrupting downstream state.',
        ],
        code: {
          lang: 'ts',
          snippet: `export const AgentStepSchema = z.object({
  intent: z.enum(['research', 'verify', 'finalize']),
  confidence: z.number().min(0).max(1),
  citations: z.array(z.string()).min(1),
});`,
        },
      },
      {
        id: 'evals',
        heading: 'Continuous Trace Evaluation',
        body: [
          'Log every tool call, latency, and token count to build regression suites before promoting prompt or model changes.',
        ],
      },
    ],
  },
  {
    slug: 'mern-fullstack-career-strategies',
    num: '04',
    topic: 'Full-Stack',
    title: 'MERN Production & Career Architecture',
    readTime: '7 min read',
    summary:
      'Moving beyond CRUD tutorials: indexing, connection pooling, structured logging, and shipping verifiable portfolio systems.',
    sections: [
      {
        id: 'indexing',
        heading: 'Query Discipline & Compound Indexes',
        body: [
          'Most slow Node/Mongo endpoints stem from unindexed sorts or N+1 lookups. Always inspect explain() plans on production-sized datasets.',
        ],
      },
      {
        id: 'observability',
        heading: 'Structured Logging & Health Probes',
        body: [
          'Emit JSON logs with request IDs and expose /healthz endpoints that verify database connectivity before load balancers route traffic.',
        ],
      },
      {
        id: 'portfolio',
        heading: 'Proof Over Certificates',
        body: [
          'Hiring teams evaluate architecture decisions, commit history, and live deployments. Document trade-offs clearly in every repository README.',
        ],
      },
    ],
  },
];

export const PARTNER_LOGOS = [
  { name: 'SDC SNIST', logo: '/sdc.jpg' },
  { name: 'Nextenti', logo: '/nextenti_logo_sq.png' },
  { name: 'TaskVeda', logo: '/taskveda_logo.png' },
  { name: 'Techroxx R&D' },
  { name: 'IBM SkillsBuild' },
  { name: 'Google Cloud Skills' },
  { name: 'Hyderabad Hardware Collective' },
];

export interface InternPortfolio {
  id: string;
  name: string;
  role: string;
  track: 'Software' | 'AI / ML' | 'Embedded' | 'Management';
  project: string;
  stack: string[];
  outcome: string;
  image: string;
  summary: string;
}

export const INTERN_PORTFOLIOS: InternPortfolio[] = [
  {
    id: 'TR-2026-042',
    name: 'Siddharth Rao',
    role: 'ML Intern',
    track: 'AI / ML',
    project: 'Automated PCB Defect Classifier',
    stack: ['PyTorch', 'FastAPI', 'ONNX', 'React'],
    outcome: '96.4% precision on 4,200+ lab board captures',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop',
    summary:
      'Built an edge-quantized vision pipeline that flags solder bridges and tombstoned passives on our R&D bench camera feed.',
  },
  {
    id: 'TR-2026-043',
    name: 'Ananya Patel',
    role: 'Gen AI Intern',
    track: 'AI / ML',
    project: 'Multi-Agent Spec & Code Reviewer',
    stack: ['LangGraph', 'TypeScript', 'PostgreSQL', 'Vite'],
    outcome: 'Cut internal PR triage time by 42%',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop',
    summary:
      'Designed deterministic agent handoffs with citation checks and automated GitHub diff summaries for student sprint cohorts.',
  },
  {
    id: 'TR-2026-044',
    name: 'Vikram Malhotra',
    role: 'Embedded Software Intern',
    track: 'Embedded',
    project: 'ESP32 Cold-Chain Telemetry Node',
    stack: ['ESP-IDF', 'KiCad', 'MQTT', 'InfluxDB'],
    outcome: '14-day battery autonomy on 1,200 mAh cell',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400&auto=format&fit=crop',
    summary:
      'Routed a 4-layer sensor carrier board and wrote ring-buffered MQTT firmware surviving 48-hour cellular blackouts.',
  },
  {
    id: 'TR-2026-081',
    name: 'Alex Rivera',
    role: 'Software Development Intern',
    track: 'Software',
    project: 'Real-Time Lab Equipment Scheduler',
    stack: ['React', 'Node.js', 'Redis', 'Docker'],
    outcome: 'Serving 380+ active student & mentor bookings',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop',
    summary:
      'Implemented conflict-free bench reservations, QR check-in, and usage telemetry for Techroxx Hyderabad lab stations.',
  },
  {
    id: 'TR-2026-045',
    name: 'Rohan Deshmukh',
    role: 'Software Development Intern',
    track: 'Software',
    project: 'Hackathon Judging & Leaderboard Engine',
    stack: ['TypeScript', 'WebSockets', 'MongoDB', 'Tailwind'],
    outcome: 'Zero-downtime scoring for 500+ Ignite AI builders',
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=400&auto=format&fit=crop',
    summary:
      'Engineered live rubric scoring, team submission verification, and instant bracket updates during 24-hour sprints.',
  },
  {
    id: 'TR-2026-052',
    name: 'Meera Krishnan',
    role: 'Product Management Intern',
    track: 'Management',
    project: 'Cohort Funnel & Placement Analytics',
    stack: ['SQL', 'ERP', 'Product Ops', 'Figma'],
    outcome: 'Improved sprint-to-internship conversion by 28%',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop',
    summary:
      'Mapped end-to-end learner milestones and built weekly mentor health dashboards across CSE, ECE, and Management.',
  },
];
