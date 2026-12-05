export type TriageTag = 'ELIMINATE' | 'AUTOMATE' | 'GATE' | 'HUMAN-IN-THE-LOOP';

export interface TriageStep {
  tag: TriageTag;
  roleLabel: string;
  action: string;
  rationale: string;
}

export interface TriageScenario {
  id: string;
  tabLabel: string;
  contextLine: string;
  workflowSummary: {
    eliminateLabel: string;
    automateLabel: string;
    gateLabel: string;
  };
  steps: TriageStep[];
}

export type SystemCategory = 'All' | 'AI & RAG' | 'Data Pipelines' | 'Ops & CRM';

export type DiagramId = 'prompt-builder' | 'comps-scout' | 'scraper101' | 'crm-ops';

export interface CaseStudy {
  id: string;
  diagramId: DiagramId;
  title: string;
  category: Exclude<SystemCategory, 'All'>;
  isFlagship?: boolean;
  summary: string;
  specs: string[];
  bottleneck: string;
  strategicDecision: {
    eliminated?: string;
    automated: string;
    keptHuman: string;
  };
  architectureSummary: string;
  architectureHighlights: string[];
  verificationSummary: string;
  verificationMetrics: Array<{ label: string; value: string }>;
}

export interface OperatingPrinciple {
  number: string;
  title: string;
  description: string;
}

export interface ContrastRow {
  typical: string;
  ahmed: string;
}

export interface StackGroup {
  category: string;
  summary: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  locationNote?: string;
  description: string;
  index: string;
}

export interface EducationItem {
  title: string;
  institution: string;
  kind: string;
}

export const PROFILE = {
  name: 'AHMED YASIN RAMZAN',
  statusLabel: 'Available for New Projects',
  eyebrow: 'AI AUTOMATION STRATEGIST · BUSINESS SYSTEMS ARCHITECT · REMOTE',
  headline: 'Better Processes. Better Business.',
  subheadline:
    "Most automation freelancers automate whatever you hand them—even broken processes. I audit your operations first, cut what shouldn't exist, keep your team in control of key decisions, and build tested AI systems for the rest.",
  email: 'ahmedyasinkamboh@gmail.com',
  linkedinUrl: 'https://linkedin.com/in/ahmedyasinramzan',
  githubUrl: 'https://github.com/AhmedYasinRamzan',
  cvPath: '/Ahmed_Yasin_CV_Professional.pdf',
  cvFileName: 'Ahmed_Yasin_CV_Professional.pdf',
  portraitUrl: '/assets/aistudio/1782385885719_ec9b1b2f.jpg',
  closingHeadline:
    "Not sure what should be automated in your business yet? That's where I start.",
  footerNote: 'Multan, Pakistan · Partnering with Businesses Worldwide',
} as const;

export interface BottleneckChip {
  label: string;
  query: string;
  matchedCaseStudyId: string;
}

export const BOTTLENECK_CHIPS: BottleneckChip[] = [
  {
    label: 'CRM Duplicates',
    query: 'CRM duplicates, manual ticket chasing, and messy daily reporting',
    matchedCaseStudyId: 'crm-ops-suite',
  },
  {
    label: 'Valuation / Underwriting',
    query: 'Slow multi-site property comps and underwriting spreadsheet errors',
    matchedCaseStudyId: 'comps-scout',
  },
  {
    label: 'Inconsistent AI',
    query: 'Inconsistent staff AI outputs that ignore company SOPs and policies',
    matchedCaseStudyId: 'ai-prompt-builder',
  },
];

export const NAV_LINKS = [
  { label: 'How I Operate', href: '#how-i-operate' },
  { label: 'Systems', href: '#systems' },
  { label: 'Stack', href: '#stack' },
  { label: 'Background', href: '#background' },
] as const;

export const TRIAGE_SCENARIOS: TriageScenario[] = [
  {
    id: 'knowledge-prompting',
    tabLabel: 'Knowledge & Prompting',
    contextLine: 'Turning internal company documentation into reliable, model-ready prompts.',
    workflowSummary: {
      eliminateLabel: 'Ad-hoc guessing',
      automateLabel: 'Policy RAG + JSON',
      gateLabel: 'needs_info Check',
    },
    steps: [
      {
        tag: 'AUTOMATE',
        roleLabel: 'Automate',
        action: 'Doc ingestion & vector retrieval',
        rationale: 'Chunk, index, and retrieve verified internal context before any generation runs.',
      },
      {
        tag: 'GATE',
        roleLabel: 'Gate',
        action: 'needs_info clarification loop',
        rationale: 'Pause and ask 1–3 targeted questions instead of letting the LLM hallucinate missing facts.',
      },
      {
        tag: 'HUMAN-IN-THE-LOOP',
        roleLabel: 'Keep Human',
        action: 'Final strategic direction',
        rationale: 'Operators own the commercial intent, tone, and deployment sign-off.',
      },
    ],
  },
  {
    id: 'high-stakes-analysis',
    tabLabel: 'High-Stakes Analysis',
    contextLine: 'Multi-source property valuation and underwriting workflows with financial exposure.',
    workflowSummary: {
      eliminateLabel: 'Manual tab pulls',
      automateLabel: '4-Source + Q1–Q3',
      gateLabel: 'Wait + Approval',
    },
    steps: [
      {
        tag: 'AUTOMATE',
        roleLabel: 'Automate',
        action: 'Multi-source data pull & statistical banding',
        rationale: 'Aggregate public records, apply ±10% caps, and compute Q1–Q3 medians deterministically.',
      },
      {
        tag: 'GATE',
        roleLabel: 'Gate',
        action: 'Mandatory Wait + Human Approval',
        rationale: 'Hard workflow stop before downstream actions so risky comps are never rubber-stamped.',
      },
      {
        tag: 'HUMAN-IN-THE-LOOP',
        roleLabel: 'Keep Human',
        action: 'Final sign-off on edge cases',
        rationale: 'Analysts evaluate atypical parcels, neighborhood nuance, and final pricing calls.',
      },
    ],
  },
  {
    id: 'messy-crm-ops',
    tabLabel: 'Messy CRM & Ops',
    contextLine: 'Cleaning up fragmented ticketing, lead pipelines, and daily sales administration.',
    workflowSummary: {
      eliminateLabel: 'Duplicate entry',
      automateLabel: 'GHL + Frappe Sync',
      gateLabel: 'Client Sign-Off',
    },
    steps: [
      {
        tag: 'ELIMINATE',
        roleLabel: 'Eliminate',
        action: 'Manual duplicate entry & daily status chasing',
        rationale: 'Delete busywork that exists only because tools are disconnected.',
      },
      {
        tag: 'AUTOMATE',
        roleLabel: 'Automate',
        action: 'Webhook deduplication & scheduled reporting',
        rationale: 'Enforce clean records across GHL and Frappe with automatic daily digests.',
      },
      {
        tag: 'HUMAN-IN-THE-LOOP',
        roleLabel: 'Keep Human',
        action: 'Actual client conversations',
        rationale: 'Keep reps focused on high-trust negotiations, showings, and closing deals.',
      },
    ],
  },
];

export const OPERATING_PRINCIPLES: OperatingPrinciple[] = [
  {
    number: '01',
    title: 'Diagnose Before Building',
    description:
      'Automating a bad workflow just produces mistakes faster. Every engagement starts with mapping the real business bottleneck, unit economics, and failure points.',
  },
  {
    number: '02',
    title: 'Protect Human Judgment',
    description:
      'Not everything belongs to a bot. I design deliberate needs_info and human-in-the-loop gates where context, nuance, or high-stakes sign-off matters.',
  },
  {
    number: '03',
    title: 'Engineer for Production',
    description:
      "Built with AI and near-zero manual coding, then hardened with deduplication, schema validation, and automated test checks so systems don't break on Monday morning.",
  },
];

export const CONTRAST_ROWS: ContrastRow[] = [
  {
    typical: 'Starts with tools ("Let\'s wire up a workflow")',
    ahmed: 'Starts with business leverage ("Should this step even exist?")',
  },
  {
    typical: 'Automates end-to-end blindly',
    ahmed: 'Separates deterministic tasks from human judgment',
  },
  {
    typical: 'Ships fragile happy-path demos',
    ahmed: 'Ships tested systems with guardrails, fallbacks, and error handling',
  },
];

export const SYSTEM_CATEGORIES: SystemCategory[] = [
  'All',
  'AI & RAG',
  'Data Pipelines',
  'Ops & CRM',
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'ai-prompt-builder',
    diagramId: 'prompt-builder',
    title: 'AI Prompt Builder & Internal Knowledge Assistant',
    category: 'AI & RAG',
    isFlagship: true,
    summary:
      'Eliminates inconsistent staff AI outputs by checking company policies first and asking 1–3 clarifying questions instead of guessing.',
    specs: ['13-Node n8n', 'RAG Knowledge Base', '18/18 E2E Checks'],
    bottleneck:
      'Staff were writing ad-hoc AI prompts without checking internal SOPs or company policies, producing inconsistent outputs and silent hallucinations whenever key business details were missing.',
    strategicDecision: {
      eliminated:
        'Manual copy-pasting of company files into chat windows and blind single-shot AI responses when request details are incomplete.',
      automated:
        'Domain-agnostic RAG ingestion of internal PDF, CSV, TXT, and Markdown documents into a vector knowledge base, mandatory policy retrieval before generation, and schema-validated JSON/XML prompt formatting for ChatGPT, Gemini, and Claude.',
      keptHuman:
        'Pauses at a deliberate needs_info clarification gate to ask 1–3 targeted questions whenever context is missing—keeping the human operator in control of final strategic direction.',
    },
    architectureSummary:
      'A 13-node n8n RAG pipeline that enforces mandatory policy lookup against internal documentation, branches through a needs_info clarification gate when evidence is thin, and validates structured JSON/XML outputs for ChatGPT, Gemini, and Claude.',
    architectureHighlights: [
      'Ingests internal PDF, CSV, TXT, and Markdown documents into a domain-agnostic vector knowledge base.',
      'Enforces mandatory policy retrieval before any generation step runs.',
      'Pauses at a needs_info clarification gate (1–3 targeted questions) instead of guessing when context is missing.',
      'Validates structured JSON/XML prompt outputs tailored for ChatGPT, Gemini, and Claude.',
    ],
    verificationSummary:
      'Every transformation branch, retrieval gate, and output schema was verified with automated checks before handoff.',
    verificationMetrics: [
      { label: 'Code-Node Checks', value: '9 / 9 Passing' },
      { label: 'End-to-End Checks', value: '18 / 18 Passing' },
      { label: 'Orchestration Size', value: '13 n8n Nodes' },
      { label: 'Hallucination Gate', value: 'needs_info Enforced' },
    ],
  },
  {
    id: 'comps-scout',
    diagramId: 'comps-scout',
    title: 'Comps Scout — Automated Underwriting Engine',
    category: 'Data Pipelines',
    summary:
      'Cut property valuation error from 12.3% to 5.6% across a 142-sale benchmark while keeping a mandatory human sign-off gate before external dispatch.',
    specs: ['12.3% → 5.6% Error', 'HITL Gate', '19/19 Tests'],
    bottleneck:
      'Manual multi-site research across Realtor, Zillow, Redfin, and NY State tax records consumed hours per property and left high-stakes valuations vulnerable to inconsistent comps and pricing drift.',
    strategicDecision: {
      eliminated:
        'Manual multi-tab property research and ad-hoc spreadsheet formulas across four separate listing and tax portals.',
      automated:
        'A 37-step automated analysis workflow pulling Realtor, Zillow, Redfin, and NY State tax records into Google Sheets—enforcing 3-comp minimums, ±10% lot-size adjustment caps, and Q1–Q3 median banding.',
      keptHuman:
        'Deliberately pauses at a Wait + human approval gate before external dispatch so high-stakes numbers and atypical parcels are never sent blindly.',
    },
    architectureSummary:
      'A 37-node multi-source n8n underwriting workflow joining four property and public tax sources into deterministic statistical guardrails, halting at an explicit Wait + Human Approval checkpoint before release.',
    architectureHighlights: [
      'Pulls Realtor, Zillow, Redfin, and NY State tax records automatically into structured Google Sheets.',
      'Enforces deterministic valuation guardrails: 3-comp minimums, ±10% adjustment caps, and Q1–Q3 median banding.',
      'Halts execution at a mandatory Wait + human approval gate before any external dispatch.',
    ],
    verificationSummary:
      'Benchmarked across 142 closed sales, cutting valuation error from 12.3% to 5.6% with all 19 automated tests passing.',
    verificationMetrics: [
      { label: '142-Sale Benchmark', value: '12.3% → 5.6% Error' },
      { label: 'Automated Test Suite', value: '19 / 19 Passing' },
      { label: 'Statistical Guardrail', value: '3-Comp · ±10% · Q1–Q3' },
      { label: 'Decision Control', value: 'Wait + Human Sign-Off' },
    ],
  },
  {
    id: 'scraper101',
    diagramId: 'scraper101',
    title: 'Scraper101 — Self-Serve Deal Sourcing Pipeline',
    category: 'Data Pipelines',
    summary:
      'Replaced hours of manual commercial listing research with an automated search portal that enriches missing specs, removes duplicates, and exports clean spreadsheets.',
    specs: ['37-Node n8n', 'React + TypeScript', 'Apify'],
    bottleneck:
      'Solved a costly blind spot where raw search cards omit key specs and naive filters silently discard valid commercial deals—forcing analysts back into hours of manual listing checks.',
    strategicDecision: {
      eliminated:
        'Hours of repetitive commercial listing research, brittle synchronous scrapes, and premature hard-filtering on incomplete search cards.',
      automated:
        'Async job runner built with n8n Data Tables, polling webhooks, parallel Apify actors, detail-page enrichment, regex description parsing, USPS address deduplication, and automated Google Sheets export.',
      keptHuman:
        'Team members launch searches through a self-serve React + TypeScript portal and review clean, enriched, deduplicated deal spreadsheets.',
    },
    architectureSummary:
      'A self-serve React/TypeScript search portal backed by a 37-node async n8n pipeline using Data Tables, polling webhooks, parallel Apify actors, detail-page enrichment, regex parsing, and USPS address deduplication.',
    architectureHighlights: [
      'Self-serve React + TypeScript portal dispatches async jobs and tracks live progress via polling webhooks.',
      'Coordinates parallel Apify actors through n8n Data Tables without blocking or timing out.',
      'Enriches full detail pages with regex parsing before filtering so high-value deals are never silently dropped.',
      'Deduplicates listings via USPS address matching and exports clean deal spreadsheets automatically.',
    ],
    verificationSummary:
      'Hardened against scrape timeouts, duplicate listings, and missing search-card specs across parallel runs.',
    verificationMetrics: [
      { label: 'Backend Engine', value: '37 n8n Nodes' },
      { label: 'Search Portal', value: 'React + TypeScript' },
      { label: 'Deduplication', value: 'USPS Address Match' },
      { label: 'Execution Model', value: 'Async + Polling Hooks' },
    ],
  },
  {
    id: 'crm-ops-suite',
    diagramId: 'crm-ops',
    title: 'CRM & Internal Operations Suite',
    category: 'Ops & CRM',
    summary:
      'Removed manual ticket chasing, duplicate CRM leads, and fragmented daily reporting so teams stay focused on client conversations.',
    specs: ['Frappe', 'GoHighLevel', 'Webhooks'],
    bottleneck:
      'Manual ticket chasing, duplicate CRM webhook leads, fragmented daily reporting, and inconsistent client appointment reminders drained team bandwidth every day.',
    strategicDecision: {
      eliminated:
        'Manual ticket follow-ups, duplicate CRM lead cleanup, and ad-hoc daily status chasing across disconnected tools.',
      automated:
        'Internal Frappe Helpdesk & Insights ticketing and daily executive reporting, GoHighLevel webhook deduplication, Outscraper prospecting, and automated client scheduling and reminder workflows.',
      keptHuman:
        'Client conversations, negotiations, and high-trust relationship management remain entirely human-led.',
    },
    architectureSummary:
      'An integrated operations layer combining Frappe Helpdesk & Insights daily executive reporting, deduplicated GoHighLevel webhooks, Outscraper prospecting pipelines, and automated client scheduling reminders.',
    architectureHighlights: [
      'Deployed internal Frappe Helpdesk & Insights ticketing and daily executive reporting.',
      'Hardened GoHighLevel (GHL) webhook integrations with deterministic duplicate prevention.',
      'Connected Outscraper prospecting directly into clean, deduplicated CRM lead stages.',
      'Automated client scheduling and meeting vs. showing reminder workflows.',
    ],
    verificationSummary:
      'Verified webhook idempotency under duplicate events, reliable daily executive reporting, and accurate client reminder routing.',
    verificationMetrics: [
      { label: 'Ticketing & Reporting', value: 'Frappe Helpdesk + Insights' },
      { label: 'CRM Integrity', value: 'GHL Deduplicated Hooks' },
      { label: 'Lead Sourcing', value: 'Outscraper Pipeline' },
      { label: 'Client Comms', value: 'Automated Reminders' },
    ],
  },
];

export const STACK_GROUPS: StackGroup[] = [
  {
    category: 'Automation & Orchestration',
    summary: 'Reliable workflow engines, event routing, and operational backbones.',
    items: [
      'n8n',
      'Apify',
      'Webhooks',
      'REST APIs',
      'Async Job Runners',
      'GoHighLevel (GHL)',
      'Frappe Helpdesk & Insights',
    ],
  },
  {
    category: 'AI & Agentic Systems',
    summary: 'Grounded retrieval, structured contracts, and deliberate human oversight.',
    items: [
      'RAG Pipelines',
      'Vector Knowledge Bases',
      'Structured Prompting (JSON/XML)',
      'Human-in-the-Loop Gates',
      'Claude',
      'Gemini',
      'ChatGPT',
    ],
  },
  {
    category: 'Data & Web',
    summary: 'Clean interfaces, deterministic parsing, and trustworthy downstream sheets.',
    items: [
      'TypeScript',
      'React',
      'Regex Enrichment',
      'Data Deduplication',
      'Google Sheets API',
    ],
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    index: '01',
    role: 'IT & Automation Intern',
    company: 'Emlak Realty',
    locationNote: 'Remote · US · Current',
    description:
      'Diagnosing operational bottlenecks and shipping tested AI, RAG, CRM, and n8n automation systems that cut manual work and protect high-stakes decisions.',
  },
  {
    index: '02',
    role: 'Digital Strategy & Business Analysis Intern',
    company: 'Emlak Realty',
    locationNote: 'Remote · US',
    description:
      "Audited the brokerage's full digital footprint across website, LinkedIn, and social channels through a business-analysis lens, delivering an executive roadmap of prioritized growth, positioning, and process-automation fixes.",
  },
  {
    index: '03',
    role: 'Digital Marketing & Lead Generation',
    company: 'Zen Digitizing',
    locationNote: 'Multan',
    description:
      'Drove digital acquisition and lead generation workflows, building practical judgment across funnels, lead quality, and revenue operations.',
  },
  {
    index: '04',
    role: 'Web Development Intern',
    company: 'S3DR',
    locationNote: 'Lahore · Jun 2025',
    description:
      'Shipped responsive client web features using HTML, CSS, JavaScript, and collaborative Git workflows.',
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    kind: 'Degree',
    title: 'BS in Computer Science (BSCS)',
    institution: 'National University of Modern Languages (NUML), Multan Campus',
  },
  {
    kind: 'Certification',
    title: 'HubSpot Social Media Certified',
    institution: 'HubSpot Academy',
  },
];
