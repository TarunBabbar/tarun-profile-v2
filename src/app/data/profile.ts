export interface NavItem {
  index: string;
  label: string;
  path: string;
  blurb: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Pillar {
  index: string;
  title: string;
  body: string;
  glyph: string;
  link: string;
}

export interface AppEntry {
  id: string;
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  category: 'live' | 'source' | 'framework';
  badge?: string;
  live?: string;
  source?: string;
}

export interface SkillGroup {
  index: string;
  title: string;
  glyph: string;
  items: string[];
}

export interface Pipeline {
  name: string;
  flow: string;
  note: string;
}

export interface Role {
  period: string;
  title: string;
  company: string;
  location?: string;
  current?: boolean;
  kind: 'role' | 'break';
  points: string[];
  pipelines?: Pipeline[];
}

export interface Interest {
  index: string;
  title: string;
  glyph: string;
  body: string;
}

export interface Social {
  label: string;
  handle: string;
  href: string;
}

export const NAV: NavItem[] = [
  { index: '01', label: 'About', path: '/about', blurb: '18+ years of QA, rebuilt for the AI era.' },
  { index: '02', label: 'Apps', path: '/apps', blurb: 'Live demos, source builds and frameworks.' },
  { index: '03', label: 'Skills', path: '/skills', blurb: 'Agentic QA, automation and architecture.' },
  { index: '04', label: 'Career', path: '/career', blurb: 'Infosys to Coforge, in six chapters.' },
  { index: '05', label: 'Interests', path: '/interests', blurb: 'Astrology, numerology and the unseen.' },
  { index: '06', label: 'Contact', path: '/contact', blurb: 'Open to architect and QA leadership roles.' },
];

export const PROFILE = {
  name: 'Tarun Kumar Babbar',
  shortName: 'Tarun',
  role: 'AI QA Architect · Test Automation Architect',
  location: 'Pune, India',
  badge: '1st Place · AI Tester Blueprint 3x Hackathon · The Testing Academy',
  hero:
    '18+ years across QA engineering — building AI-powered QA platforms, multi-agent orchestration frameworks, and enterprise Playwright + TypeScript automation. 1st place at the AI Tester Blueprint 3x hackathon with an agentic QA pipeline that turns a requirement into release-ready confidence.',
  aboutLead:
    "I'm an AI QA Architect and Test Automation Engineer with 18+ years of experience — currently designing AI-driven quality engineering at Coforge Limited for client Xplor Technologies, Pune, building multi-agent pipelines that take QA from requirement to running automation.",
  portrait: '/tarun-babbar.jpg',
  availability: 'Open to Architect / Principal SDET / QA Head roles',
};

export const STATS: Stat[] = [
  { value: '18+', label: 'Years in QA engineering' },
  { value: '10+', label: 'AI apps and agents built' },
  { value: '1st', label: 'AI Tester Blueprint 3x Hackathon' },
  { value: '100%', label: 'Automation adoption at scale' },
];

export const PILLARS: Pillar[] = [
  {
    index: '01',
    title: 'AI-Native Quality Engineering',
    body:
      'Multi-agent QA pipelines that carry a requirement through to release-ready confidence — every AI output scored with DeepEval and gated by model-driven decisions.',
    glyph: '◈',
    link: '/about',
  },
  {
    index: '02',
    title: 'Agent Orchestration',
    body:
      'Requirements, test cases and automation generated, validated and self-healed by cooperating agents wired into JIRA, Figma, TFS and MCP Playwright.',
    glyph: '⌘',
    link: '/skills',
  },
  {
    index: '03',
    title: 'Enterprise Test Architecture',
    body:
      '8-layer Playwright + TypeScript frameworks, Azure DevOps CI/CD, and 0 → 100% automation adoption across multiple product lines.',
    glyph: '▲',
    link: '/career',
  },
];

export const APPS: AppEntry[] = [
  {
    id: 'qae2e',
    name: 'QAE2E — AI-Powered QA Pipeline',
    tagline: 'Requirement to release confidence',
    description:
      'An agentic QA pipeline — requirement to release confidence, every step judged by an AI agent team.',
    stack: ['Next.js', 'OpenRouter', 'Agent Orchestration', 'Pinecone', 'MCP', 'Docker'],
    category: 'live',
    badge: 'Live · 1st Place',
    live: 'https://qae2e.vercel.app',
  },
  {
    id: 'qabuddy',
    name: 'QABuddy — Hybrid RAG QA Assistant',
    tagline: 'One answer, sources cited',
    description:
      'Ask a QA question, get one answer with its sources cited — drawn from your Jira stories, test cases, bugs and the real Playwright UI and API automation code, searched by meaning as well as keyword.',
    stack: ['FastAPI', 'Pinecone', 'OpenRouter', 'RAG', 'Vercel'],
    category: 'live',
    badge: 'Live · Flagship',
    live: 'https://qa-rag-five.vercel.app',
  },
  {
    id: 'qa-jobs',
    name: 'QA Jobs Portal',
    tagline: 'Daily India QA roles, curated',
    description:
      'Free daily India QA jobs portal — AI-extracted QA listings from multiple sources, curated and refreshed every day for QA engineers.',
    stack: ['Next.js', 'PostgreSQL', 'Prisma', 'OpenRouter', 'AI Extraction'],
    category: 'live',
    badge: 'Live',
    live: 'https://qajobs.vercel.app',
  },
  {
    id: 'qa-dashboard',
    name: 'QA AI Dashboard',
    tagline: 'Five QA tools, one platform',
    description:
      'Unified AI platform — LLM-scored resume-job matcher, QA interview RAG chat, PRD test-case generator, AI tutor and document Q&A.',
    stack: ['Next.js', 'PostgreSQL', 'Prisma', 'Pinecone', 'OpenRouter'],
    category: 'live',
    badge: 'Live',
    live: 'https://qadashboard-lime.vercel.app',
  },
  {
    id: 'qa-rag-platform',
    name: 'QA RAG Platform',
    tagline: 'Documents in, grounded answers out',
    description:
      'Upload documents and ask AI questions with grounded citations — smart chunking, configurable embeddings and Pinecone vector search.',
    stack: ['Next.js', 'OpenRouter', 'Pinecone', 'Vector Search'],
    category: 'live',
    badge: 'Live',
    live: 'https://qaragplatform.vercel.app',
    source: 'https://github.com/TarunBabbar/AILearning/tree/main/qaragplatform',
  },
  {
    id: 'qa-interview-prep',
    name: 'QA Interview Prep Kit',
    tagline: 'RAG over your own prep material',
    description:
      'RAG-powered interview preparation — PDF/DOCX knowledge base indexed into Pinecone with a streaming QA assistant and grounded citations.',
    stack: ['Next.js', 'OpenRouter', 'Pinecone', 'RAG'],
    category: 'live',
    badge: 'Live',
    live: 'https://qa-interview-preparation.vercel.app',
  },
  {
    id: 'jira-qa-crew',
    name: 'Jira QA Crew',
    tagline: 'A crew of agents on your Jira stories',
    description:
      'QA pipeline driven by a crew of AI agents — connects to Jira stories and walks through analysis, test generation and execution workflows.',
    stack: ['Next.js', 'Agent Crew', 'TypeScript', 'AI Pipeline'],
    category: 'live',
    badge: 'Live',
    live: 'https://jira-qa-crew-next.vercel.app',
  },
  {
    id: 'resume-job-rag',
    name: 'Resume → Job RAG Pipeline',
    tagline: 'Resume to ranked, eligible jobs',
    description:
      'Full-stack RAG pipeline: upload resume → AI profile extraction → multi-source job search → eligibility filter → LLM-ranked matches.',
    stack: ['React', 'Express', 'ChromaDB', 'OpenRouter'],
    category: 'source',
    source: 'https://github.com/TarunBabbar/resume-job-rag',
  },
  {
    id: 'chroma-rag-visualizer',
    name: 'Chroma RAG Pipeline Visualizer',
    tagline: 'Make retrieval visible',
    description:
      'RAG visualizer with a live 3-panel UI — ingest PDFs/DOCX, embed via OpenRouter, vector search, and see the LLM answer with real-time progress.',
    stack: ['React', 'Express', 'ChromaDB', 'SSE'],
    category: 'source',
    source: 'https://github.com/TarunBabbar/chroma-react-rag-pipeline',
  },
  {
    id: 'eight-layer-playwright',
    name: '8-Layer Playwright Framework',
    tagline: 'Enterprise automation, strictly layered',
    description:
      'Enterprise-grade Playwright framework with strict 8-layer architecture — POM, fixtures, API layer, reporting, Docker and CI-ready.',
    stack: ['Playwright', 'TypeScript', 'Docker', 'CI/CD'],
    category: 'framework',
    source: 'https://github.com/TarunBabbar/8layer-advance-playwright-framework',
  },
  {
    id: 'self-healing-playwright',
    name: 'Self-Healing Playwright',
    tagline: 'Locators that repair themselves',
    description:
      'AI-powered self-healing test framework that detects broken locators and repairs them automatically when the UI changes.',
    stack: ['Playwright', 'GPT-4', 'OpenAI', 'TypeScript'],
    category: 'framework',
    source: 'https://github.com/TarunBabbar/SelfHealingPlaywrightFramework',
  },
];

export const HOME_APP_IDS = ['qae2e', 'qabuddy', 'qa-jobs', 'qa-dashboard', 'eight-layer-playwright'];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: '01',
    title: 'AI & Agentic QA',
    glyph: '◈',
    items: [
      'Multi-Agent Orchestration',
      'DeepEval (AI Output Evaluation)',
      'LLM-as-a-Judge',
      'RAG Pipelines',
      'Prompt Engineering',
      'LangGraph',
      'CrewAI',
      'MCP Protocol',
      'Self-Healing Tests',
      'AI Observability',
      'Model Routing',
    ],
  },
  {
    index: '02',
    title: 'Test Automation',
    glyph: '⌘',
    items: [
      'Playwright',
      'TypeScript',
      'Selenium WebDriver',
      'BDD / SpecFlow / Cucumber',
      'Pytest',
      'Cypress',
      'Appium',
      'REST Assured',
      'Postman',
      'NUnit / TestNG / JUnit',
      'k6 / JMeter',
    ],
  },
  {
    index: '03',
    title: 'Platforms & Workflow',
    glyph: '▲',
    items: [
      'Azure DevOps',
      'TFS',
      'YAML Pipelines (CI/CD)',
      'Blazor App Testing',
      'GitHub Actions',
      'Jenkins',
      'Docker',
      'Kubernetes',
      'Git',
      'Figma-to-Code Workflows',
    ],
  },
  {
    index: '04',
    title: 'Languages',
    glyph: '∎',
    items: ['TypeScript', 'C# .NET', 'Python', 'JavaScript', 'Java', 'SQL'],
  },
  {
    index: '05',
    title: 'Vector DBs & Data',
    glyph: '◎',
    items: ['ChromaDB', 'Pinecone', 'pgvector', 'PostgreSQL', 'SQLite', 'Neon', 'ETL Testing'],
  },
  {
    index: '06',
    title: 'Frameworks & Architecture',
    glyph: '⌗',
    items: [
      'Page Object Model',
      'SOLID Principles',
      '8-Layer Framework Architecture',
      'Microservices',
      'Next.js',
      'FastAPI',
      'Express',
      'REST APIs & Token Auth',
    ],
  },
];

export const ROLES: Role[] = [
  {
    period: 'Aug 2026 — Present',
    title: 'Solutions Architect',
    company: 'Coforge Limited (Viman Nagar, Pune)',
    location: 'currently at client location Xplor Technologies, Kharadi, Pune',
    current: true,
    kind: 'role',
    points: [
      'Built a Playwright + TypeScript UI test automation framework for a Blazor-based application — with Azure DevOps, TFS, and YAML pipelines for CI.',
      'Every AI-generated output — requirements, test cases and automation code — is evaluated against quality metrics with DeepEval, with model-driven decisions made through agentic prompting.',
    ],
    pipelines: [
      {
        name: 'Pipeline 1 — Test Case Generation',
        flow:
          'JIRA + Figma + product code → Test Plan → DeepEval → Test Case Generator → DeepEval → pull TFS → verify duplicates → approval → push test cases',
        note:
          'The approval gate stays automatic unless duplicates surface or the DeepEval score is low — then it waits for a human. Approved cases are pushed to TFS over REST APIs using token auth.',
      },
      {
        name: 'Pipeline 2 — Automation Generation',
        flow:
          'test cases + Figma + product code → Skills.md (skill file) → LLM generates automation → run tests → on failure: live DOM detector → fix → re-run → new branch',
        note:
          'The skill file is built by reading the test cases, Figma and the product code, then handed to the LLM to generate specs, page files and helpers into our existing Playwright + TypeScript framework. Failures are detected against the live DOM and fixed before the code is pushed to a new branch.',
      },
    ],
  },
  {
    period: 'Jul 2025 — Jul 2026',
    title: 'Career Break — AI + Test Automation R&D',
    company: 'Self-Directed Learning, Pune',
    kind: 'break',
    points: [
      'Deep-dived into LLMs, RAG, MCP, AI agents and orchestration tools while strengthening LangChain, Playwright and TypeScript.',
      "Shipped 10+ AI applications — RAG pipelines, agentic QA copilots and the QAE2E pipeline that took 1st place at The Testing Academy's AI Tester Blueprint 3x hackathon.",
      'Core focus: test architecture & strategy, CI/CD and DevOps, and AI-native quality engineering.',
    ],
  },
  {
    period: 'Jan 2018 — Jun 2025',
    title: 'Lead Software Engineer in Test | Test Automation Architect',
    company: 'Coupa Software, Pune',
    kind: 'role',
    points: [
      'Architected full-stack automation suite (UI, API, DB, E2E) — transitioned 100% manual regression to 100% automated across 3+ product lines.',
      'Delivered 100+ major UI automation cases in 9 months using C#.NET + Selenium, reducing manual regression by ~70%.',
      'Built 50+ integration and 50+ API/database validation cases in 4 months, cutting production defects by ~40%.',
      'Architected environment-agnostic CI/CD with Azure Pipelines + GitHub Actions, reducing deployment time by 30%.',
      'Led, coached, and mentored 6 QA engineers — improved script maintainability by 30%, reduced script defects by 20%.',
    ],
  },
  {
    period: 'Aug 2016 — Dec 2017',
    title: 'SW QA Engineer IV',
    company: 'Varian Medical Systems, Pune',
    kind: 'role',
    points: [
      'Designed Selenium UI automation + VSTS performance frameworks, reducing regression time by 30%.',
      'Built WPF, MVC, and JavaScript integration testing utilities, saving ~4 hours/week across the QA team.',
      'Spearheaded cross-team API automation strategy, reducing manual API testing by 50%.',
      'Championed SOLID principles and coding standards across 2 engineering teams.',
    ],
  },
  {
    period: 'Aug 2010 — Aug 2016',
    title: 'Assistant Consultant',
    company: 'Tata Consultancy Services, Pune',
    kind: 'role',
    points: [
      'Architected enterprise test automation frameworks (C#.NET, Selenium, SpecFlow, Coded UI) — cut manual testing by 50%, boosted coverage by 20%.',
      'Migrated legacy KAF to Selenium with the Abstract Factory pattern — 40% faster test execution.',
      'Owned CI/CD pipeline architecture and BDD strategy across 3+ development teams.',
      'Reduced onboarding time by 30% through structured training for 10+ new hires.',
    ],
  },
  {
    period: 'Feb 2007 — Jul 2010',
    title: 'Senior Systems Engineer',
    company: 'Infosys Technologies, Pune',
    kind: 'role',
    points: [
      'Validated 50% of critical Windows OS components across 2 dev teams, reducing critical bugs by 10% pre-release.',
      'Automated 30+ manual workflows, reducing processing time by 40%.',
      'Identified 50+ defects, validated 20+ Design Change Requests, reduced resolution time by 40%.',
    ],
  },
];

export const ABOUT_FACTS = [
  {
    title: '18+ years in QA engineering',
    body: 'Service orgs to product companies — Infosys, TCS, Varian and Coupa — now AI-native quality engineering.',
  },
  {
    title: 'Solutions Architect at Coforge Limited',
    body: 'Based in Pune, currently at client location Xplor Technologies, Kharadi.',
  },
  {
    title: '10+ AI apps and agentic systems shipped',
    body: 'RAG pipelines, agentic QA copilots, and the QAE2E pipeline that took the hackathon.',
  },
  {
    title: '1st place — AI Tester Blueprint 3x hackathon',
    body: '60+ participants, for QAE2E — an agentic QA pipeline judged end-to-end by an AI.',
  },
  {
    title: '0 → 100% automation adoption',
    body: 'Teams taken from fully manual regression to fully automated across 3+ product lines.',
  },
  {
    title: 'Open to Architect / Principal SDET / QA Head roles',
    body: 'Focused on one scalable AI platform that multiple teams onboard to.',
  },
];

export const CAPABILITIES = [
  'AI-Powered QA Platforms',
  'Multi-Agent Orchestration',
  'DeepEval-Driven Output Validation',
  'Auto Duplicate Scenario Detection',
  'Test Case Generation: JIRA + Figma → TFS',
  'Automation Generation into an Existing Framework',
  'Skills.md-Driven Automation Recipes',
  'Live DOM Healing via MCP Playwright',
  'Generated Specs, Page Files & Helpers',
  'Playwright + TypeScript Frameworks',
  'Figma → Requirements → Test Cases',
  'TFS / Azure DevOps Integration',
  'RAG & Vector DBs (ChromaDB, Pinecone)',
  'LLM Evaluation & Guardrails',
  'Enterprise CI/CD & YAML Pipelines',
  '0 → 100% Automation Adoption',
  'Framework Architecture & Mentorship',
  'MCP Protocol for Tool Integration',
];

export const INTERESTS: Interest[] = [
  {
    index: '01',
    title: 'Astrology',
    glyph: '🪐',
    body: 'Reading the movement of the planets and stars to understand character, timing and the rhythms of life.',
  },
  {
    index: '02',
    title: 'Numerology',
    glyph: '🔢',
    body: "Interpreting the meaning carried by numbers, names and dates, and how they shape a person's path.",
  },
  {
    index: '03',
    title: 'Watch Analysis',
    glyph: '⌚',
    body: 'Reading the subtle energies and numerological signals carried by the watches we wear and the time we keep.',
  },
  {
    index: '04',
    title: 'Vastu',
    glyph: '🏡',
    body: 'Aligning homes and spaces with natural forces so that surroundings support balance, harmony and wellbeing.',
  },
  {
    index: '05',
    title: 'Akashic Records',
    glyph: '📜',
    body: "Exploring the unseen record of a soul's journey to uncover insight, purpose and healing.",
  },
  {
    index: '06',
    title: 'Psychic Mastery',
    glyph: '🔮',
    body: 'Developing intuition and the capacity to sense and work with energies beyond the physical world.',
  },
];

export const INTERESTS_INTRO =
  'My personal interests lie in astrology and the occult sciences — the timeless study of how energy and unseen forces are believed to shape our lives. What began as curiosity has grown into a deep and enduring passion, one I pursue through both quiet study and hands-on practice.';

export const INTERESTS_PRACTICE =
  'In my personal time, I practise these disciplines and offer guidance to people in need. I work across a range of traditions that share a common belief: that subtle energies and hidden patterns influence our health, relationships and choices.';

export const INTERESTS_LEARNER =
  'I am a continuous learner committed to the occult sciences. I devote my time to ongoing research and study — deepening my understanding of these traditions, refining my craft, and staying open to what each new line of inquiry reveals. For me, learning here is never finished; it is a lifelong journey into the unseen, and one I find endlessly rewarding.';

export const EDUCATION = {
  degree: 'Bachelor of Engineering, Computer Science',
  school: 'Modi Institute of Technology, Kota',
  glyph: '🎓',
};

export const SOCIALS: Social[] = [
  { label: 'LinkedIn', handle: 'in/tarunbabbar', href: 'https://linkedin.com/in/tarunbabbar' },
  { label: 'GitHub', handle: 'github.com/TarunBabbar', href: 'https://github.com/TarunBabbar' },
];

export const CONTACT = {
  heading: "Let's build something.",
  lead: 'I help organisations make quality an accelerator — from zero automation to AI-powered quality engineering.',
  openTo:
    'Open to Architect / Principal SDET / Senior Principal SDET / QA Head roles — building one scalable, maintainable AI solution that serves multiple teams, onboarding them onto a shared QA AI Platform that delivers consistent, quality outputs org-wide.',
  note: 'Pune, India — generally responsive on LinkedIn.',
};

export const APP_FILTERS = [
  { id: 'all', label: 'All systems' },
  { id: 'live', label: 'Live demos' },
  { id: 'source', label: 'Source' },
  { id: 'framework', label: 'Frameworks' },
] as const;

export type AppFilter = (typeof APP_FILTERS)[number]['id'];
