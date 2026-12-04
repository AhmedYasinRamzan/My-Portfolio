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
  steps: TriageStep[];
}

export type SystemCategory = 'All' | 'AI & RAG' | 'Data Pipelines' | 'Operations & CRM';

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
  statusLabel: 'Available for Remote Roles',
  eyebrow: 'AI AUTOMATION ENGINEER · BUSINESS SYSTEMS STRATEGIST · REMOTE',
  headline: 'Better Processes. Better Business.',
  subheadline:
    "Most automation engineers automate whatever you hand them—even broken processes. I diagnose the business first, cut what shouldn't exist, keep humans where judgment matters, and engineer tested AI systems for the rest.",
  email: 'ahmedyasinkamboh@gmail.com',
  linkedinUrl: 'https://linkedin.com/in/ahmedyasinramzan',
  githubUrl: 'https://github.com/AhmedYasinRamzan',
  cvPath: '/Ahmed_Yasin_CV_Professional.pdf',
  cvFileName: 'Ahmed_Yasin_CV_Professional.pdf',
  closingHeadline:
    "Not sure what should be automated in your business yet? That's where I start.",
  footerNote: 'Multan, Pakistan · Working Remotely Worldwide',
} as const;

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
  'Operations & CRM',
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'ai-prompt-builder',
    diagramId: 'prompt-builder',
    title: 'AI Prompt Builder & RAG Engine',
    category: 'AI & RAG',
    isFlagship: true,
    summary:
      'Domain-agnostic 13-node n8n + RAG system that turns internal company docs into validated, model-ready prompts—without hallucinating missing context.',
    specs: ['13-Node n8n', 'RAG', '18/18 E2E Checks'],
    bottleneck:
      'Teams repeatedly wrote ad-hoc prompts without grounding them in internal SOPs or domain documents, causing inconsistent model outputs and silent hallucinations whenever key context was missing.',
    strategicDecision: {
      eliminated:
        'Manual copy-pasting of company files into chat windows and blind single-shot prompt generation when inputs are incomplete.',
      automated:
        'Multi-format document ingestion (PDF, CSV, TXT, Markdown) into a vector knowledge base, mandatory retrieval before generation, and schema-validated JSON/XML prompt formatting for ChatGPT, Gemini, and Claude.',
      keptHuman:
        'The deliberate needs_info clarification gate asks 1–3 targeted questions when retrieved context is thin, keeping the human operator in control of final strategic direction.',
    },
    architectureSummary:
      'A deterministic 13-node n8n workflow separating knowledge ingestion from query-time RAG retrieval, enforcing a strict context-sufficiency branch before emitting target-model JSON/XML schemas.',
    architectureHighlights: [
      'Ingests PDF, CSV, TXT, and Markdown files into a domain-agnostic vector knowledge base.',
      'Enforces mandatory vector retrieval prior to any prompt synthesis step.',
      'Branches through a needs_info clarification gate (1–3 targeted questions) whenever evidence coverage is insufficient.',
      'Validates output structure against model-specific JSON/XML prompt contracts for ChatGPT, Gemini, and Claude.',
    ],
    verificationSummary:
      'Every transformation branch and schema validator was verified through automated regression runs before production handoff.',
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
      '37-node multi-source analysis pipeline combining automated data aggregation with strict statistical guardrails and mandatory human approval.',
    specs: ['37-Node n8n', 'Human-in-the-Loop', '19/19 Tests Passing'],
    bottleneck:
      'Manual comparable-sales underwriting required cross-checking fragmented real estate portals and state tax rolls, burning hours per parcel while risking unverified pricing errors on edge cases.',
    strategicDecision: {
      eliminated:
        'Manual tab-switching across Realtor, Zillow, Redfin, and public tax portals to assemble baseline spreadsheets.',
      automated:
        'Multi-source property and NY State tax data extraction into structured Google Sheets, enforcing a 3-comp minimum, ±10% lot-size adjustment caps, and Q1–Q3 interquartile median banding.',
      keptHuman:
        'Deliberately pauses execution at a mandatory Wait + Human Approval gate so high-stakes underwriting decisions and atypical parcel edge cases are never rubber-stamped blindly.',
    },
    architectureSummary:
      'A 37-node n8n orchestration pipeline joining four external property/tax sources into a statistical guardrail engine that halts at an explicit human approval checkpoint before finalizing valuations.',
    architectureHighlights: [
      'Aggregates Realtor, Zillow, Redfin, and NY State public tax records into a normalized Google Sheets model.',
      'Enforces deterministic statistical rules: 3-comp minimum threshold, ±10% lot-size adjustment caps, and Q1–Q3 median banding.',
      'Halts automatically on a Wait + Human-in-the-Loop approval gate before final underwriting sign-off.',
    ],
    verificationSummary:
      'Validated across edge-case parcels, insufficient-comp fallbacks, and boundary adjustment conditions.',
    verificationMetrics: [
      { label: 'Automated Test Suite', value: '19 / 19 Passing' },
      { label: 'Workflow Architecture', value: '37 n8n Nodes' },
      { label: 'Statistical Guardrail', value: '3-Comp Min · ±10% Cap' },
      { label: 'Decision Control', value: 'Wait + Human Approval' },
    ],
  },
  {
    id: 'scraper101',
    diagramId: 'scraper101',
    title: 'Scraper101 — Async Multi-Source Data Pipeline',
    category: 'Data Pipelines',
    summary:
      '37-node n8n backend with a React/TypeScript frontend orchestrating parallel scrapers without silently dropping high-value leads.',
    specs: ['37-Node n8n', 'React + TypeScript', 'Apify'],
    bottleneck:
      'Solved a costly business-data blind spot: raw listing search cards routinely omit technical specs, so naive hard-filtering during initial scraping silently discarded high-value deals before analysts ever saw them.',
    strategicDecision: {
      eliminated:
        'Fragile synchronous scrapes that time out on large queries and premature hard-filtering on incomplete summary cards.',
      automated:
        'Async job runner backed by n8n Data Tables with polling webhooks, parallel Apify actors, full detail-page enrichment, regex description parsing, USPS address deduplication, and automated Google Sheets export.',
      keptHuman:
        'Operators configure search parameters via a clean React/TypeScript interface and review enriched, deduplicated deal lists with full spec visibility.',
    },
    architectureSummary:
      'A decoupled React/TypeScript control frontend paired with a 37-node async n8n backend using n8n Data Tables for job state, polling webhooks, parallel Apify enrichment, regex parsing, and USPS deduplication.',
    architectureHighlights: [
      'React + TypeScript frontend dispatches non-blocking scraping jobs and tracks live status via polling webhooks.',
      'n8n Data Tables manage async job state across parallel Apify actor executions.',
      'Performs detail-page enrichment and regex description parsing before applying business filters so valid deals are never silently dropped.',
      'Normalizes and deduplicates records via USPS address matching prior to automated Google Sheets export.',
    ],
    verificationSummary:
      'Hardened against timeout failures, duplicate listing records, and missing search-card attributes across parallel runs.',
    verificationMetrics: [
      { label: 'Backend Engine', value: '37 n8n Nodes' },
      { label: 'Control Interface', value: 'React + TypeScript' },
      { label: 'Deduplication', value: 'USPS Address Match' },
      { label: 'Execution Model', value: 'Async + Polling Hooks' },
    ],
  },
  {
    id: 'crm-ops-suite',
    diagramId: 'crm-ops',
    title: 'CRM & Internal Operations Suite',
    category: 'Operations & CRM',
    summary:
      'Connected ticketing, daily reporting, and CRM workflows that remove repetitive admin work so teams stay focused on revenue-generating conversations.',
    specs: ['Frappe', 'GoHighLevel', 'Webhooks'],
    bottleneck:
      'Fragmented helpdesk tickets, duplicate CRM webhook entries, manual daily status chasing, and inconsistent showing vs. meeting reminders drained operator hours every week.',
    strategicDecision: {
      eliminated:
        'Manual duplicate contact cleanup, ad-hoc daily status chasing across channels, and repetitive reminder follow-ups.',
      automated:
        'Frappe Helpdesk & Insights ticketing and daily reporting, GoHighLevel (GHL) webhook integrations with duplicate prevention, Outscraper prospecting pipelines, and branched meeting vs. showing scheduling and reminders.',
      keptHuman:
        'Actual client conversations, deal negotiations, and relationship-sensitive escalations remain 100% human-led.',
    },
    architectureSummary:
      'An event-driven internal operations fabric connecting Outscraper lead ingestion, GoHighLevel webhook deduplication, calendar-branched reminders, and Frappe Helpdesk & Insights daily operational digests.',
    architectureHighlights: [
      'Internal Frappe Helpdesk & Insights ticketing system with automated daily operational reporting.',
      'GoHighLevel (GHL) webhook integrations hardened with deterministic duplicate prevention.',
      'Outscraper prospecting pipelines feeding clean, structured records directly into CRM stages.',
      'Automated meeting vs. showing scheduling branches with tailored reminder sequences.',
    ],
    verificationSummary:
      'Verified webhook idempotency under duplicate payloads, accurate meeting/showing branch routing, and scheduled daily digest delivery.',
    verificationMetrics: [
      { label: 'Internal Ops', value: 'Frappe Helpdesk + Insights' },
      { label: 'CRM Integrity', value: 'GHL Deduplicated Hooks' },
      { label: 'Prospecting', value: 'Outscraper Pipeline' },
      { label: 'Scheduling', value: 'Meeting vs. Showing Logic' },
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
    role: 'IT Intern — AI & Automation',
    company: 'Emlak Realty',
    locationNote: 'Remote · US',
    description:
      'Diagnosing operational bottlenecks and shipping production n8n, Apify, RAG, Frappe, and GoHighLevel automation systems.',
  },
  {
    index: '02',
    role: 'Digital Marketing & Lead Generation',
    company: 'Zen Digitizing',
    description:
      'Built hands-on business intuition across acquisition funnels, lead quality, and digital growth operations.',
  },
  {
    index: '03',
    role: 'Web Development Intern',
    company: 'S3DR',
    description:
      'Contributed to web application development and frontend implementation.',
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
