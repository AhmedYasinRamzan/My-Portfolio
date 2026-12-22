export type SectionId =
  | 'introduction'
  | 'process'
  | 'stack'
  | 'work'
  | 'use-cases'
  | 'capabilities'
  | 'experience'
  | 'contact';

export type WorkCategory = 'ai-rag' | 'data-pipelines' | 'crm-ops';

export type DiagramId =
  | 'comps-engine'
  | 'dealflow-harvester'
  | 'policygate-ai'
  | 'opscore-crm';

export interface NavItem {
  id: SectionId;
  label: string;
  href: string;
}

export interface StackGroup {
  id: string;
  title: string;
  purpose: string;
  tools: string[];
  relatedProjects: Array<{ id: string; title: string }>;
}

export interface HeroWorkflowNode {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  branchTag?: string;
  explanation: string;
  guardrail: string;
  relatedProject?: { id: string; title: string };
}

export interface CapabilityPillar {
  id: 'diagnostics' | 'automation' | 'tools';
  index: string;
  title: string;
  summary: string;
  focusAreas: string[];
}

export interface ExperienceMilestone {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  scopeTags?: string[];
  featured?: boolean;
}

export interface ProjectMetric {
  label: string;
  value: string;
  qualification?: string;
}

export interface CaseStudyTradeoff {
  decision: string;
  rationale: string;
}

export interface FlagshipProject {
  id: string;
  slug: string;
  index: string;
  diagramId: DiagramId;
  workCategory: WorkCategory;
  pipelinePreview: string[];
  title: string;
  category: string;
  proofBadge: string;
  role: string;
  metaTitle: string;
  metaDescription: string;
  /** Outcome-first 1-line summary */
  whatsAutomatedShort: string;
  /** What was built or automated */
  whatsAutomated: string;
  /** Purpose and why it mattered */
  theReason: string;
  /** Approach and relevant tools */
  implementation: string;
  technologies: string[];
  narrative: {
    introduction: string;
    businessContext: string;
    problem: string;
    analysisAndApproach: string;
    architectureSummary: string;
    architectureHighlights: string[];
    engineeringImplementation: string[];
    technicalDecisions?: CaseStudyTradeoff[];
    validationAndTesting?: {
      summary: string;
      checks: ProjectMetric[];
    };
    resultsAndEvidence?: {
      summary: string;
      scopeNote: string;
      evidenceItems: string[];
    };
  };
}

export interface ProcessStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  tags: [string, string];
}

export interface UseCaseTab {
  id: 'ai-workflows' | 'underwriting' | 'system-integration' | 'internal-tools';
  label: string;
  eyebrow: string;
  headline: string;
  description: string;
  metricValue: string;
  metricLabel: string;
  workflowBadge: string;
  nodes: Array<{ label: string; sublabel: string; accent?: 'lavender' | 'emerald' | 'ice' }>;
  footerTag: string;
  projectId: string;
  projectTitle: string;
}

export interface CapabilityCard {
  id: 'diagnostics' | 'rag-ai' | 'crm-webhooks' | 'internal-tools';
  index: string;
  title: string;
  summary: string;
  focusAreas: string[];
  referenceLabel: string;
  referenceProjectId?: string;
  referenceSectionHref?: string;
}

export interface VerificationStandard {
  id: string;
  title: string;
  detail: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SITE_META = {
  name: 'Ahmed Yasin Ramzan',
  title: 'AI & Systems Automation Engineer',
  defaultTitle: 'Ahmed Yasin Ramzan — AI & Systems Automation Engineer',
  defaultDescription:
    'AI & Systems Automation Engineer. I audit operational bottlenecks, simplify workflows, and build reliable AI pipelines, CRM automations, and internal tools with humans in the loop.',
} as const;

export const PROFILE = {
  name: 'Ahmed Yasin Ramzan',
  shortName: 'Ahmed Yasin',
  role: 'AI & Systems Automation Engineer',
  eyebrow: 'AI & Systems Automation Engineer',
  availability: 'Available for automation & systems engineering projects',
  subheadline:
    'I audit how operations actually run, remove unnecessary friction, and build AI workflows, CRM automations, and internal tools—keeping human approval where judgment matters.',
  email: 'ahmedyasinkamboh@gmail.com',
  linkedinUrl: 'https://linkedin.com/in/ahmedyasinramzan',
  githubUrl: 'https://github.com/AhmedYasinRamzan',
  cvPath: '/Ahmed_Yasin_CV_Professional.pdf',
  cvFileName: 'Ahmed_Yasin_CV_Professional.pdf',
  locationNote: 'Based in Pakistan · Working with teams worldwide',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'process', label: 'Process', href: '#process' },
  { id: 'stack', label: 'Stack', href: '#stack' },
  { id: 'use-cases', label: 'Use Cases', href: '#use-cases' },
  { id: 'capabilities', label: 'Capabilities', href: '#capabilities' },
  { id: 'experience', label: 'Experience', href: '#experience' },
];

export const WORK_CATEGORIES: Array<{ id: 'all' | WorkCategory; label: string }> = [
  { id: 'all', label: 'All Systems' },
  { id: 'ai-rag', label: 'AI & RAG' },
  { id: 'data-pipelines', label: 'Data Pipelines' },
  { id: 'crm-ops', label: 'CRM & Ops' },
];

export const PROOF_ORGANIZATIONS = [
  'Emlak Realty',
  'Dyes & Threads',
  'Zen Digitizing',
  'S3DR',
] as const;

export const PROOF_TOOLS = [
  'n8n',
  'Claude',
  'OpenAI',
  'Gemini',
  'RAG & Vector KB',
  'Apify',
  'GoHighLevel',
  'Frappe',
  'React',
  'TypeScript',
  'Python',
  'Google Sheets API',
  'Webhooks & REST',
] as const;

export const PROOF_METRICS = [
  {
    value: '12.3% → 5.6%',
    label: 'Benchmark error across 142 closed sales',
  },
  {
    value: '27 checks passed',
    label: 'PolicyGate AI · 18 end-to-end + 9 code-node checks',
  },
  {
    value: '37 nodes',
    label: 'n8n underwriting and data workflows',
  },
  {
    value: 'Human approval',
    label: 'Important decisions pause for sign-off',
  },
] as const;

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Audit',
    subtitle: 'Map',
    description:
      'Trace real inputs, handoffs, drift, and failure modes before writing a line of logic.',
    tags: ['bottleneck map', 'data flow'],
  },
  {
    step: '02',
    title: 'Simplify',
    subtitle: 'Prune',
    description:
      'Remove redundant manual steps so broken handoffs are never buried inside automation.',
    tags: ['lean spec', 'clear owner'],
  },
  {
    step: '03',
    title: 'Guardrail',
    subtitle: 'Build',
    description:
      'Add idempotent webhooks, bounded math, policy lookup, and explicit human approvals.',
    tags: ['needs_info', 'dedup + cap'],
  },
  {
    step: '04',
    title: 'Verify',
    subtitle: 'Prove',
    description:
      'Check against benchmarks or automated test suites with honest scope labels.',
    tags: ['E2E checks', 'handover'],
  },
];

export const USE_CASE_TABS: UseCaseTab[] = [
  {
    id: 'ai-workflows',
    label: 'AI Workflows',
    eyebrow: 'Document Intelligence & AI Reliability',
    headline: 'Ground AI outputs in internal policy before anything drafts.',
    description:
      'PolicyGate AI enforces mandatory vector retrieval and pauses for missing facts before generating validated JSON/XML prompts across ChatGPT, Gemini, and Claude.',
    metricValue: '18/18 & 9/9',
    metricLabel: 'E2E & code-node verification checks passing',
    workflowBadge: 'needs_info gate',
    nodes: [
      { label: 'PDF / CSV / MD', sublabel: 'Doc ingest', accent: 'lavender' },
      { label: 'Vector KB', sublabel: 'Mandatory lookup', accent: 'ice' },
      { label: 'needs_info Gate', sublabel: '1–3 questions', accent: 'emerald' },
      { label: 'JSON / XML', sublabel: 'Schema validated', accent: 'emerald' },
    ],
    footerTag: '13-node n8n RAG pipeline · Human approval retained',
    projectId: 'policygate-ai',
    projectTitle: 'PolicyGate AI',
  },
  {
    id: 'underwriting',
    label: 'Data & Underwriting',
    eyebrow: 'Property Valuation & Underwriting',
    headline: 'Replace manual four-portal spreadsheets with bounded math.',
    description:
      'Comps Engine joins Realtor, Zillow, Redfin, and NY State tax records under fixed statistical caps, halting for analyst sign-off prior to release.',
    metricValue: '12.3% → 5.6%',
    metricLabel: 'error across 142 historical closed sales (benchmark)',
    workflowBadge: '19/19 tests passing',
    nodes: [
      { label: '4-Source Pull', sublabel: 'Listings + NY tax', accent: 'lavender' },
      { label: 'Guardrail Math', sublabel: '3-comp · ±10% · Q1–Q3', accent: 'ice' },
      { label: 'Wait + Approval', sublabel: 'Analyst sign-off', accent: 'emerald' },
      { label: 'Google Sheets', sublabel: 'Auditable output', accent: 'emerald' },
    ],
    footerTag: '37-node underwriting workflow · Historical benchmark validation',
    projectId: 'comps-engine',
    projectTitle: 'Comps Engine',
  },
  {
    id: 'system-integration',
    label: 'System Integration',
    eyebrow: 'CRM & Internal Operations Automation',
    headline: 'Keep CRM intake clean and reminders branching reliably.',
    description:
      'OpsCore CRM routes rental and Outscraper leads through idempotent n8n middleware into GoHighLevel, paired with a tested Frappe Helpdesk prototype.',
    metricValue: 'Idempotent',
    metricLabel: 'GHL dedup, reminders & tested Frappe prototype',
    workflowBadge: 'Zero double reminders',
    nodes: [
      { label: 'Lead Intake', sublabel: 'Zillow · Outscraper', accent: 'lavender' },
      { label: 'n8n Middleware', sublabel: 'Deterministic dedup', accent: 'emerald' },
      { label: 'GHL + Frappe', sublabel: 'Branched reminders', accent: 'ice' },
      { label: 'Human Team', sublabel: '100% human outreach', accent: 'emerald' },
    ],
    footerTag: 'Completed CRM workflows · Tested Helpdesk & Insights prototype',
    projectId: 'opscore-crm',
    projectTitle: 'OpsCore CRM',
  },
  {
    id: 'internal-tools',
    label: 'Internal Tools',
    eyebrow: 'Commercial Real Estate Data Platform',
    headline: 'Recover buried specs asynchronously without timeouts.',
    description:
      'DealFlow Harvester pairs a React/TypeScript operator portal with a 37-node async n8n + Apify pipeline, regex spec recovery, and USPS deduplication.',
    metricValue: '37-Node',
    metricLabel: 'async Apify pipeline + React/TS portal',
    workflowBadge: 'USPS deduplicated',
    nodes: [
      { label: 'React / TS UI', sublabel: 'Async job + polling', accent: 'lavender' },
      { label: 'Parallel Apify', sublabel: 'n8n Data Tables', accent: 'ice' },
      { label: 'Detail + Regex', sublabel: 'Full-spec recovery', accent: 'emerald' },
      { label: 'USPS → Sheets', sublabel: 'Clean deal export', accent: 'emerald' },
    ],
    footerTag: 'Functional & architectural testing · Broker qualification stays human',
    projectId: 'dealflow-harvester',
    projectTitle: 'DealFlow Harvester',
  },
];

export const CAPABILITY_CARDS: CapabilityCard[] = [
  {
    id: 'diagnostics',
    index: '01',
    title: 'Process & Systems Diagnostics',
    summary:
      'Audit existing operations, expose silent failure modes, and define where human sign-off must remain before engineering begins.',
    focusAreas: [
      'Operational workflow & bottleneck mapping',
      'Digital channel & systems roadmap audits',
      'Explicit human-in-the-loop boundary design',
    ],
    referenceLabel: 'Emlak Realty · Digital Strategy & Audit',
    referenceSectionHref: '#experience',
  },
  {
    id: 'rag-ai',
    index: '02',
    title: 'AI & Policy-Grounded Workflows',
    summary:
      'Replace ad-hoc prompting with retrieval-backed pipelines, clarification gates, and strict JSON/XML schema validation.',
    focusAreas: [
      'Vector KB ingestion (PDF, CSV, TXT, Markdown)',
      'needs_info clarification gates for thin context',
      'Model-agnostic outputs (Claude, OpenAI, Gemini)',
    ],
    referenceLabel: 'PolicyGate AI · 13-node RAG',
    referenceProjectId: 'policygate-ai',
  },
  {
    id: 'crm-webhooks',
    index: '03',
    title: 'CRM & Webhook Integration',
    summary:
      'Connect disconnected intake sources through idempotent n8n middleware so duplicate records and double reminders stop at entry.',
    focusAreas: [
      'GoHighLevel webhook deduplication & routing',
      'Branched meeting vs. showing reminders',
      'Frappe Helpdesk ticketing & digest prototypes',
    ],
    referenceLabel: 'OpsCore CRM · GHL & Frappe',
    referenceProjectId: 'opscore-crm',
  },
  {
    id: 'internal-tools',
    index: '04',
    title: 'Custom Tools & Data Pipelines',
    summary:
      'Build lightweight React/TypeScript operator portals, async polling backends, and deterministic math or parsing logic where no-code stops.',
    focusAreas: [
      'Async n8n + Apify job orchestration & polling',
      'Regex attribute recovery & USPS deduplication',
      'Bounded underwriting math & Google Sheets API',
    ],
    referenceLabel: 'DealFlow Harvester & Comps Engine',
    referenceProjectId: 'dealflow-harvester',
  },
];

export const VERIFICATION_STANDARDS: VerificationStandard[] = [
  {
    id: 'explicit-gates',
    title: 'Human Approval Gates',
    detail: 'High-impact outputs pause before release; outreach stays human-led.',
  },
  {
    id: 'deterministic-bounds',
    title: 'Bounded Math Logic',
    detail: '3-comp, ±10% cap, and Q1–Q3 rules live in workflow logic.',
  },
  {
    id: 'schema-checks',
    title: 'Automated Test Suites',
    detail: '18/18 E2E, 9/9 code-node, and 19/19 guardrail checks passing.',
  },
  {
    id: 'idempotent-entry',
    title: 'Idempotent Webhooks',
    detail: 'Duplicate events are blocked at entry before CRM sync.',
  },
  {
    id: 'clarification-first',
    title: 'Clarification Over Guessing',
    detail: 'Thin context triggers a 1–3 question needs_info gate.',
  },
  {
    id: 'honest-scoping',
    title: 'Test vs. Live Clarity',
    detail: 'Benchmarks and prototypes are labeled separately from live rollouts.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-start',
    question: 'Do you automate processes as-is, or audit them first?',
    answer:
      'I always map the real workflow first—inputs, handoffs, spreadsheet drift, duplicate records, and edge cases. Unnecessary manual steps get removed before any automation or AI node is built.',
  },
  {
    id: 'faq-human-loop',
    question: 'Where do you keep humans in the loop?',
    answer:
      'Final business judgment stays human-owned. Examples include mandatory Wait + Approval stops before releasing property valuations in Comps Engine, needs_info clarification pauses in PolicyGate AI, and keeping client outreach 100% human-led in OpsCore CRM.',
  },
  {
    id: 'faq-evidence',
    question: 'What do the metrics on your projects represent?',
    answer:
      'Every figure is labeled by its exact validation scope: 12.3% → 5.6% is a historical benchmark validation across 142 closed sales (not an audited live-production financial return), 18/18 and 9/9 are automated PolicyGate AI checks, and Frappe Helpdesk is noted as a completed, tested prototype.',
  },
  {
    id: 'faq-stack',
    question: 'What tools and stacks do you work with?',
    answer:
      'Workflow orchestration with n8n and Webhooks/REST; AI and retrieval using Claude, OpenAI, Gemini, and vector knowledge bases; data extraction via Apify, Outscraper, USPS matching, and Google Sheets API; CRM/ops with GoHighLevel and Frappe; and custom internal tools in React, TypeScript, and Python.',
  },
];

export const HERO_WORKFLOW_NODES: HeroWorkflowNode[] = [
  {
    id: 'intake',
    step: 'Step 01',
    title: 'Request received',
    subtitle: 'Webhook & intake',
    explanation:
      'Incoming leads, property research requests, or internal tasks enter through a single structured webhook. Payloads are validated and normalized before any downstream action runs.',
    guardrail: 'Rejects malformed payloads and deduplicates repeat events at entry.',
    relatedProject: { id: 'opscore-crm', title: 'OpsCore CRM' },
  },
  {
    id: 'policy-rag',
    step: 'Step 02A',
    title: 'Policy & RAG check',
    subtitle: 'Guardrails & schema',
    branchTag: 'Needs policy check',
    explanation:
      'When a request requires internal rules or judgment, the pipeline retrieves relevant SOPs and policies first, checks for missing context, and enforces strict JSON/XML output schemas.',
    guardrail: 'Blocks ungrounded one-shot AI guesses via a needs_info clarification gate.',
    relatedProject: { id: 'policygate-ai', title: 'PolicyGate AI' },
  },
  {
    id: 'crm-sync',
    step: 'Step 02B',
    title: 'Log & sync CRM',
    subtitle: 'n8n & GoHighLevel',
    branchTag: 'Routine update',
    explanation:
      'Standard operational events route through idempotent n8n middleware into GoHighLevel, updating contact stages and scheduling separate meeting or showing reminders without creating duplicates.',
    guardrail: 'Deterministic webhook deduplication prevents duplicate records and double reminders.',
    relatedProject: { id: 'opscore-crm', title: 'OpsCore CRM' },
  },
  {
    id: 'human-approval',
    step: 'Step 03',
    title: 'Human approval',
    subtitle: 'Explicit sign-off gate',
    explanation:
      'High-impact outputs—such as comparable-sales valuations or policy-sensitive drafts—pause at an explicit review stop so an analyst or operator approves before anything is released.',
    guardrail: 'Wait + Approval checkpoint keeps final business decisions human-owned.',
    relatedProject: { id: 'comps-engine', title: 'Comps Engine' },
  },
];

export const STACK_GROUPS: StackGroup[] = [
  {
    id: 'orchestration',
    title: 'Workflow Orchestration',
    purpose:
      'Connects triggers, retries, deduplication, and human approval checkpoints across multi-step business processes.',
    tools: ['n8n', 'Webhooks & REST'],
    relatedProjects: [
      { id: 'comps-engine', title: 'Comps Engine' },
      { id: 'opscore-crm', title: 'OpsCore CRM' },
    ],
  },
  {
    id: 'ai-knowledge',
    title: 'AI & Knowledge',
    purpose:
      'Grounds model outputs in internal documents, enforces clarification gates, and validates structured schemas.',
    tools: ['Claude', 'OpenAI', 'Gemini', 'RAG & Vector KB'],
    relatedProjects: [{ id: 'policygate-ai', title: 'PolicyGate AI' }],
  },
  {
    id: 'data-collection',
    title: 'Data Collection & Spreadsheets',
    purpose:
      'Gathers multi-source property and market records asynchronously, parses buried specs, and exports clean sheets.',
    tools: ['Apify', 'Google Sheets API'],
    relatedProjects: [
      { id: 'dealflow-harvester', title: 'DealFlow Harvester' },
      { id: 'comps-engine', title: 'Comps Engine' },
    ],
  },
  {
    id: 'crm-operations',
    title: 'CRM & Operations',
    purpose:
      'Automates lead routing, meeting and showing reminders, and internal support ticketing without manual entry.',
    tools: ['GoHighLevel', 'Frappe'],
    relatedProjects: [{ id: 'opscore-crm', title: 'OpsCore CRM' }],
  },
  {
    id: 'software-dev',
    title: 'Software Development',
    purpose:
      'Builds self-serve operator portals, async job polling, and custom parsing logic where off-the-shelf connectors stop.',
    tools: ['TypeScript', 'React', 'Python'],
    relatedProjects: [{ id: 'dealflow-harvester', title: 'DealFlow Harvester' }],
  },
];

export const PERSPECTIVE_CONTENT = {
  eyebrow: '02 / Approach',
  headlineLead: 'Understand',
  headlineItalic: 'before',
  headlineTrail: 'you automate.',
  lead: 'Every process has inputs, handoffs, and edge cases. I map how the operation works first, cut unnecessary steps, and automate only what stays reliable.',
} as const;

export const CAPABILITY_PILLARS: CapabilityPillar[] = [
  {
    id: 'diagnostics',
    index: '01',
    title: 'Process & Systems Diagnostics',
    summary:
      'Audit existing operations, remove unnecessary handoffs, and define where human approval must remain before building.',
    focusAreas: [
      'Workflow and bottleneck mapping',
      'System architecture and data flow',
      'Human-in-the-loop approval boundaries',
    ],
  },
  {
    id: 'automation',
    index: '02',
    title: 'AI & Workflow Automation',
    summary:
      'Engineer policy-grounded RAG assistants, idempotent n8n pipelines, multi-source enrichment, and CRM orchestration.',
    focusAreas: [
      'n8n orchestration and webhook middleware',
      'Policy-first RAG and schema validation',
      'CRM sync and automated reminders',
    ],
  },
  {
    id: 'tools',
    index: '03',
    title: 'Custom Internal Tools',
    summary:
      'Develop lightweight operator portals, async polling backends, and custom parsing logic where no-code connectors stop.',
    focusAreas: [
      'React and TypeScript operator portals',
      'Async job orchestration and polling APIs',
      'Text parsing and address deduplication',
    ],
  },
];

export const FLAGSHIP_EXPERIENCE: ExperienceMilestone[] = [
  {
    id: 'emlak-it-automation',
    company: 'Emlak Realty',
    role: 'IT & Automation Intern',
    period: 'Oct 2026 – Nov 2026',
    location: 'Remote (US)',
    featured: true,
    summary:
      'Delivered end-to-end AI workflows, 37-node property underwriting and commercial data pipelines, GoHighLevel CRM automations, and an internal Frappe Helpdesk prototype for a US real estate brokerage.',
    scopeTags: [
      '37-Node Underwriting & Data Pipelines',
      'Policy-First RAG',
      'GoHighLevel CRM Automation',
      'Frappe Helpdesk Prototype',
    ],
  },
  {
    id: 'emlak-digital-strategy',
    company: 'Emlak Realty',
    role: 'Digital Strategy & Business Analysis Intern',
    period: 'Sept 2026',
    location: 'Remote (US)',
    featured: true,
    summary:
      'Delivered an executive roadmap of systems and growth improvements by auditing digital channels and core brokerage workflows from a business-analysis perspective.',
    scopeTags: [
      'Operational Workflow Audit',
      'Digital Channel Diagnostics',
      'Executive Systems Roadmap',
    ],
  },
];

export const FOUNDATIONAL_EXPERIENCE: ExperienceMilestone[] = [
  {
    id: 'zen-digitizing',
    company: 'Zen Digitizing',
    role: 'Digital Marketing & Lead Generation',
    period: 'Apr 2026',
    location: 'Remote',
    summary:
      'Executed outbound lead generation and digital acquisition campaigns for remote clients, gaining hands-on exposure to lead qualification and sales handoffs.',
  },
  {
    id: 'dyes-and-threads',
    company: 'Dyes & Threads',
    role: 'Founder, Business Operations',
    period: 'Jan 2026 – Apr 2026',
    location: 'Pakistan',
    summary:
      'Built and operated end-to-end ecommerce workflows, order fulfillment, pricing, and storefront operations for an independent online brand.',
  },
  {
    id: 's3dr',
    company: 'S3DR',
    role: 'Web Development Intern',
    period: 'Jun 2025 – Aug 2025',
    location: 'Lahore, Pakistan',
    summary:
      'Built responsive front-end interfaces and reusable web components using HTML, CSS, and JavaScript within team Git workflows.',
  },
];

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: 'comps-engine',
    slug: 'comps-engine',
    index: '01',
    diagramId: 'comps-engine',
    workCategory: 'data-pipelines',
    pipelinePreview: ['4-Source Pull', 'Guardrail Math', 'Wait + Approval', 'Google Sheets'],
    title: 'Comps Engine',
    category: 'Property Valuation & Underwriting',
    proofBadge: '12.3% → 5.6% benchmark error · 19/19 tests',
    role: 'Independently analysed, designed, built & benchmarked',
    metaTitle: 'Comps Engine — Architecture Case Study · Ahmed Yasin Ramzan',
    metaDescription:
      '37-node n8n comparable-sales underwriting pipeline with deterministic math guardrails, median banding, and human approval gate.',
    whatsAutomatedShort:
      'Reduced benchmark valuation error from 12.3% to 5.6% across 142 closed sales using a 37-node underwriting pipeline.',
    whatsAutomated:
      'Automated multi-source comparable-sales underwriting across Realtor, Zillow, Redfin, and NY State tax records, halting for analyst sign-off before release.',
    theReason:
      'Manual comparable gathering across four sources was slow and introduced inconsistent comp selection, spreadsheet formula drift, and outlier-driven pricing errors.',
    implementation:
      'Built a 37-node n8n workflow feeding structured Google Sheets with a 3-comp minimum, ±10% lot-size adjustment cap, Q1–Q3 median banding, and a mandatory Wait + Human Approval gate (19/19 automated tests passing).',
    technologies: ['n8n', 'Google Sheets API', 'Realtor / Zillow / Redfin', 'NY State Tax Records'],
    narrative: {
      introduction:
        'Comps Engine replaces manual four-portal spreadsheet valuation with a deterministic 37-node underwriting workflow and a mandatory human analyst sign-off gate.',
      businessContext:
        'Reliable acquisition pricing depends on combining live listing data with public tax records. Manual tab-switching slowed underwriting and introduced silent formula drift.',
      problem:
        'Baseline valuation across Realtor, Zillow, Redfin, and NY State tax records showed a 12.3% average error rate driven by inconsistent comparable selection and unadjusted lot-size outliers.',
      analysisAndApproach:
        'Reviewing 142 historical closed sales separated repeatable data/math errors from genuine parcel nuance. I automated multi-source intake and fixed outlier rules while enforcing a hard human approval stop before release.',
      architectureSummary:
        'A 37-node n8n underwriting workflow joining four property and public-record sources into structured Google Sheets, applying statistical caps, and halting at Wait + Human Approval.',
      architectureHighlights: [
        'Pulls Realtor, Zillow, Redfin, and NY State tax records into normalized Google Sheets tables.',
        'Applies deterministic math guardrails: 3-comp minimum, ±10% lot-size cap, and Q1–Q3 median banding.',
        'Halts downstream release at a mandatory Wait + Human Approval gate until an analyst signs off.',
      ],
      engineeringImplementation: [
        'Normalized heterogeneous field schemas across four listing and tax sources.',
        'Encoded the 3-comp minimum, ±10% cap, and quartile banding in workflow logic rather than editable cells.',
        'Surfaced flagged edge cases directly at the approval stop prior to final sheet release.',
      ],
      technicalDecisions: [
        {
          decision: 'Mandatory human approval gate instead of automatic dispatch',
          rationale:
            'Atypical parcels carry direct financial risk; halting before release keeps pricing judgment human-owned.',
        },
        {
          decision: 'Fixed Q1–Q3 median banding and ±10% lot-size caps',
          rationale:
            'Bounding outlier comparables prevented anomalous sales from skewing underwriting figures.',
        },
      ],
      validationAndTesting: {
        summary:
          'Evaluated against 142 historical closed sales and verified with 19 automated guardrail tests.',
        checks: [
          { label: 'Historical Benchmark', value: '142 closed sales', qualification: 'Benchmark validation dataset' },
          { label: 'Valuation Error', value: '12.3% → 5.6%', qualification: 'Measured on historical benchmark' },
          { label: 'Automated Tests', value: '19 / 19 passing' },
          { label: 'Workflow Scale', value: '37 n8n nodes' },
        ],
      },
      resultsAndEvidence: {
        summary:
          'Cut benchmark valuation error from 12.3% to 5.6% across 142 historical closed sales while keeping 100% analyst sign-off on release.',
        scopeNote:
          'Qualification: The 12.3% → 5.6% reduction is a historical benchmark validation result across 142 closed sales, not an audited live-production financial outcome.',
        evidenceItems: [
          'Eliminated ad-hoc spreadsheet formula drift across comparable calculations.',
          'Mandatory approval gate prevented unreviewed valuations from dispatching downstream.',
        ],
      },
    },
  },
  {
    id: 'dealflow-harvester',
    slug: 'dealflow-harvester',
    index: '02',
    diagramId: 'dealflow-harvester',
    workCategory: 'data-pipelines',
    pipelinePreview: ['React / TS UI', 'Parallel Apify', 'Detail + Regex', 'USPS → Sheets'],
    title: 'DealFlow Harvester',
    category: 'Commercial Real Estate Data Platform',
    proofBadge: '37-node async pipeline · Self-serve portal',
    role: 'Independently architected, built & tested',
    metaTitle: 'DealFlow Harvester — Architecture Case Study · Ahmed Yasin Ramzan',
    metaDescription:
      'Async n8n and Apify commercial real estate prospecting pipeline with USPS deduplication, regex spec parsing, and a React/TypeScript portal.',
    whatsAutomatedShort:
      'Built a self-serve commercial property platform that recovers buried warehouse specs and deduplicates listings across four portals.',
    whatsAutomated:
      'Automated industrial commercial real estate prospecting, full detail-page spec extraction, and USPS-deduplicated sheet exports across four listing portals.',
    theReason:
      'Conventional listing filters missed qualified warehouses because critical specs were buried in free-text descriptions, while overlapping portals created duplicate rows.',
    implementation:
      'Built a React and TypeScript operator portal backed by a 37-node asynchronous n8n pipeline orchestrating parallel Apify actors, regex spec parsing, USPS address normalization, and Google Sheets export.',
    technologies: ['React', 'TypeScript', 'n8n', 'Apify', 'USPS Deduplication', 'Google Sheets API'],
    narrative: {
      introduction:
        'DealFlow Harvester is a self-serve commercial real estate prospecting platform and 37-node asynchronous enrichment pipeline that recovers warehouse specs hidden in free-text descriptions.',
      businessContext:
        'Commercial brokers rely on early listing discovery, yet portals routinely leave structured fields empty on preview cards and bury key specs inside narrative text.',
      problem:
        'Naive search filters silently discarded qualified properties, synchronous scrapes timed out on large searches, and overlapping portals produced duplicate rows.',
      analysisAndApproach:
        'Auditing missed deals showed filtering had to occur after full detail-page extraction. I decoupled search submission from background collection via polling webhooks and kept deal qualification human-led.',
      architectureSummary:
        'A React/TypeScript self-serve portal communicating via polling webhooks with a 37-node async n8n backend running parallel Apify actors, n8n Data Tables state tracking, regex parsing, USPS deduplication, and Google Sheets export.',
      architectureHighlights: [
        'Self-serve React + TypeScript portal lets operators launch searches and monitor live progress.',
        'n8n Data Tables + polling webhooks coordinate parallel Apify actors asynchronously without timeouts.',
        'Full detail-page enrichment and regex extraction run prior to filtering.',
        'USPS address normalization collapses multi-portal duplicates before Google Sheets export.',
      ],
      engineeringImplementation: [
        'Built typed search dispatch and async status polling in React and TypeScript.',
        'Tracked concurrent actor runs and completion states inside n8n Data Tables.',
        'Wrote regex extractors to pull warehouse attributes out of unstructured descriptions.',
        'Standardized raw addresses via USPS matching prior to deduplication and sheet writes.',
      ],
      technicalDecisions: [
        {
          decision: 'Enrich full detail pages before applying filters',
          rationale:
            'Filtering on incomplete preview cards silently dropped valid industrial opportunities.',
        },
        {
          decision: 'Async job dispatch with polling webhooks over synchronous HTTP',
          rationale:
            'Multi-page extraction exceeds standard request timeouts; async polling keeps the portal reliable.',
        },
      ],
      validationAndTesting: {
        summary:
          'Tested across concurrent extraction runs covering timeout resilience, missing preview specs, and multi-listing duplicates.',
        checks: [
          { label: 'Backend Pipeline', value: '37 n8n nodes' },
          { label: 'Execution Model', value: 'Async + polling webhooks' },
          { label: 'Deduplication', value: 'USPS address matching' },
          { label: 'Operator Portal', value: 'React + TypeScript' },
        ],
      },
      resultsAndEvidence: {
        summary:
          'Delivered a self-serve data platform recovering hidden listing specs and exporting clean, deduplicated sheets for human broker qualification.',
        scopeNote:
          'Qualification: Evidence reflects verified architectural and functional testing; no unverified revenue or time-saved percentage is claimed.',
        evidenceItems: [
          'Eliminated synchronous timeout failures via async state tracking and polling.',
          'Recovered property attributes omitted from preview cards prior to export.',
        ],
      },
    },
  },
  {
    id: 'policygate-ai',
    slug: 'policygate-ai',
    index: '03',
    diagramId: 'policygate-ai',
    workCategory: 'ai-rag',
    pipelinePreview: ['Doc Ingest', 'Vector KB', 'needs_info Gate', 'Schema Prompt'],
    title: 'PolicyGate AI',
    category: 'Document Intelligence & AI Reliability',
    proofBadge: '18/18 E2E checks · 9/9 code checks',
    role: 'Independently designed, engineered & verified',
    metaTitle: 'PolicyGate AI — Architecture Case Study · Ahmed Yasin Ramzan',
    metaDescription:
      '13-node n8n RAG vector pipeline enforcing mandatory policy retrieval, a needs_info clarification gate, and JSON/XML schema validation.',
    whatsAutomatedShort:
      'Grounded a 13-node AI workflow in internal policy, with clarification and approval gates built in.',
    whatsAutomated:
      'Automated internal policy retrieval, missing-context clarification, and structured prompt generation compatible with ChatGPT, Gemini, and Claude.',
    theReason:
      'Staff using unconstrained AI tools received fluent drafts that quietly contradicted internal SOPs or invented missing operational details.',
    implementation:
      'Built a 13-node n8n RAG vector pipeline ingesting PDF, CSV, TXT, and Markdown docs, enforcing mandatory lookup, a needs_info clarification gate (1–3 questions), and JSON/XML validation.',
    technologies: ['n8n', 'RAG & Vector KB', 'Claude / OpenAI / Gemini', 'JSON/XML Validation'],
    narrative: {
      introduction:
        'PolicyGate AI is a 13-node retrieval-backed workflow engineered for operational reliability—grounding every output in internal documentation and halting to ask clarifying questions whenever context is thin.',
      businessContext:
        'Staff pasting partial notes into general-purpose LLMs without checking internal SOPs received polished drafts that quietly contradicted company rules.',
      problem:
        'Ad-hoc prompting required manual file copy-pasting and allowed one-shot completions to invent missing operational parameters.',
      analysisAndApproach:
        'Reviewing real failures showed the gap was workflow control, not model capability. I made policy retrieval mandatory, turned missing context into a hard clarification branch, and kept final approval human.',
      architectureSummary:
        'A 13-node n8n RAG pipeline ingesting PDF, CSV, TXT, and Markdown docs, enforcing mandatory lookup, branching through a needs_info clarification gate (1–3 targeted questions), and validating JSON/XML outputs.',
      architectureHighlights: [
        'Ingests internal PDF, CSV, TXT, and Markdown files into a domain-agnostic vector knowledge base.',
        'Executes mandatory policy lookup before any generation node runs.',
        'Routes incomplete requests through a needs_info gate asking 1–3 targeted questions.',
        'Validates structured JSON/XML prompt outputs compatible with ChatGPT, Gemini, and Claude.',
      ],
      engineeringImplementation: [
        'Separated ingestion, mandatory retrieval, completeness gating, and schema validation across 13 deterministic nodes.',
        'Added code-node schema checks rejecting malformed JSON/XML outputs before handoff.',
        'Targeted clarification prompts to gather only missing parameters rather than restarting.',
      ],
      technicalDecisions: [
        {
          decision: 'Clarification gate (1–3 questions) instead of best-effort completion',
          rationale:
            'A fluent guess that violates internal policy is harder to catch than an explicit pause for missing facts.',
        },
        {
          decision: 'Model-agnostic structured JSON/XML outputs',
          rationale:
            'Portable validated outputs work reliably across ChatGPT, Gemini, and Claude without vendor lock-in.',
        },
      ],
      validationAndTesting: {
        summary:
          'Verified every code node, retrieval path, clarification branch, and output schema through automated checks.',
        checks: [
          { label: 'Code-Node Checks', value: '9 / 9 passing' },
          { label: 'End-to-End Checks', value: '18 / 18 passing' },
          { label: 'Workflow Architecture', value: '13 n8n nodes' },
          { label: 'Guesswork Guardrail', value: 'needs_info gate' },
        ],
      },
      resultsAndEvidence: {
        summary:
          'Confirmed reliable policy grounding, deterministic clarification branching, and valid structured output formatting while preserving human sign-off.',
        scopeNote:
          'Qualification: Evidence reflects automated code-node and end-to-end verification checks; no unverified enterprise adoption metric is claimed.',
        evidenceItems: [
          'Blocked ungrounded one-shot generation whenever supporting context was incomplete.',
          'Kept final tone, commercial intent, and approval under human operator control.',
        ],
      },
    },
  },
  {
    id: 'opscore-crm',
    slug: 'opscore-crm',
    index: '04',
    diagramId: 'opscore-crm',
    workCategory: 'crm-ops',
    pipelinePreview: ['Lead Intake', 'GHL Middleware', 'Ops & Reporting', 'Human Team'],
    title: 'OpsCore CRM',
    category: 'CRM & Internal Operations Automation',
    proofBadge: 'Completed CRM workflows · Tested Helpdesk prototype',
    role: 'Independently analysed, designed, built & tested',
    metaTitle: 'OpsCore CRM — Architecture Case Study · Ahmed Yasin Ramzan',
    metaDescription:
      'GoHighLevel webhook orchestration, Outscraper prospecting, rental meeting/showing reminders, and a tested Frappe Helpdesk prototype.',
    whatsAutomatedShort:
      'Eliminated duplicate CRM intake and manual reminders with idempotent GoHighLevel middleware plus a tested Frappe Helpdesk prototype.',
    whatsAutomated:
      'Automated lead intake, webhook deduplication, separate meeting and showing reminders, and internal ticketing/reporting workflows.',
    theReason:
      'Disconnected lead sources, unchecked webhooks, and missing internal ticketing created duplicate CRM records, missed follow-ups, and limited management visibility.',
    implementation:
      'Built n8n middleware connecting rental lead intake and Outscraper prospecting into GoHighLevel with deterministic deduplication and branched reminders, alongside a completed and tested Frappe Helpdesk & Insights prototype.',
    technologies: ['n8n', 'GoHighLevel', 'Frappe', 'Webhooks & REST'],
    narrative: {
      introduction:
        'OpsCore CRM combines independently built GoHighLevel webhook orchestration, Outscraper lead intake, and meeting/showing reminder flows with a completed, tested Frappe Helpdesk & Insights ticketing prototype.',
      businessContext:
        'When lead sources, CRM stages, scheduling reminders, and internal tickets live in disconnected tools, staff lose hours reconciling duplicates and chasing status updates.',
      problem:
        'Unchecked webhooks created duplicate GoHighLevel leads, rental/prospecting leads needed manual entry, meeting vs. showing reminders were inconsistent, and leadership lacked daily reporting.',
      analysisAndApproach:
        'I audited daily administrative drag and set a strict boundary: automate intake, deduplication, reminders, and reporting in the background while keeping client conversations 100% human-led.',
      architectureSummary:
        'An n8n middleware layer connecting Outscraper and rental lead intake into deduplicated GoHighLevel webhooks and branched meeting/showing reminders, paired with a tested Frappe Helpdesk & Insights prototype.',
      architectureHighlights: [
        'Connects Outscraper prospecting and rental lead intake into GoHighLevel via n8n middleware.',
        'Enforces deterministic webhook deduplication before contacts enter CRM stages.',
        'Branches automated reminders separately for client meetings versus property showings.',
        'Configures Frappe Helpdesk & Insights for internal ticketing and daily digests (completed, tested prototype).',
      ],
      engineeringImplementation: [
        'Implemented idempotent webhook checks in n8n middleware to block duplicate GoHighLevel records and double-fired reminders.',
        'Mapped distinct calendar and notification triggers for meeting vs. showing reminders.',
        'Built and tested ticket intake, routing, and daily management digest flows inside the Frappe Helpdesk prototype.',
      ],
      technicalDecisions: [
        {
          decision: 'Deduplicate at the webhook middleware layer rather than periodic CRM cleanup',
          rationale:
            'Stopping duplicates before insertion prevents downstream reminder workflows from firing twice.',
        },
        {
          decision: 'Keep client outreach and negotiations outside automation',
          rationale:
            'Confining automation to administrative hygiene protects high-trust client relationships.',
        },
      ],
      validationAndTesting: {
        summary:
          'Tested webhook duplicate-event protection, GoHighLevel lead routing, reminder branching, and end-to-end ticketing/digest flows in the Frappe Helpdesk prototype.',
        checks: [
          { label: 'CRM & Lead Workflows', value: 'Completed & tested', qualification: 'GHL deduplication, Outscraper & reminders' },
          { label: 'Frappe Helpdesk', value: 'Completed & tested prototype', qualification: 'Not claimed as live production rollout' },
          { label: 'Ownership', value: 'Independent end-to-end' },
        ],
      },
      resultsAndEvidence: {
        summary:
          'Delivered completed, tested workflows for lead integration, webhook deduplication, and reminder routing alongside a verified Frappe Helpdesk & Insights prototype.',
        scopeNote:
          'Status distinction: The GoHighLevel CRM, deduplication, and reminder workflows were completed implementations; Frappe Helpdesk & Insights was a completed and tested prototype.',
        evidenceItems: [
          'Confirmed idempotent GoHighLevel webhook handling under duplicate lead payloads.',
          'Confirmed distinct routing behavior for meeting reminders versus showing reminders.',
          'Verified ticket lifecycle and daily digest generation in the Frappe Helpdesk prototype.',
        ],
      },
    },
  },
];

export const CLOSING_CONTENT = {
  eyebrow: '07 / Contact',
  headlineLead: 'Have a bottleneck worth',
  headlineItalic: 'fixing?',
  subheadline: "Let's engineer something reliable.",
  note: "Tell me what is slowing your operation down. I'll give you a direct read on what to simplify, automate, or leave alone.",
} as const;
