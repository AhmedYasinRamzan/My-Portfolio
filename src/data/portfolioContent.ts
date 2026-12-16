export type SectionId =
  | 'introduction'
  | 'perspective'
  | 'work'
  | 'capabilities'
  | 'experience'
  | 'contact';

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
  title: string;
  category: string;
  proofBadge: string;
  role: string;
  metaTitle: string;
  metaDescription: string;
  // Stripped 3 high-impact rows for main-page cards
  whatsAutomatedShort: string;
  whatsAutomated: string;
  theReason: string;
  implementation: string;
  technologies: string[];
  // Full modal case study narrative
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

export const SITE_META = {
  name: 'Ahmed Yasin Ramzan',
  title: 'AI & Systems Automation Engineer',
  defaultTitle: 'Ahmed Yasin Ramzan — AI & Systems Automation Engineer',
  defaultDescription:
    'I audit how businesses run, eliminate unnecessary friction, and engineer AI workflows and internal tools—keeping humans in the loop where judgment matters.',
} as const;

export const PROFILE = {
  name: 'Ahmed Yasin Ramzan',
  shortName: 'Ahmed Yasin',
  role: 'AI & Systems Automation Engineer',
  eyebrow: 'Ahmed Yasin Ramzan · AI & Systems Automation Engineer',
  subheadline:
    'I audit how businesses run, eliminate unnecessary friction, and engineer AI workflows and internal tools—keeping humans in the loop where judgment matters.',
  email: 'ahmedyasinkamboh@gmail.com',
  linkedinUrl: 'https://linkedin.com/in/ahmedyasinramzan',
  githubUrl: 'https://github.com/AhmedYasinRamzan',
  cvPath: '/Ahmed_Yasin_CV_Professional.pdf',
  cvFileName: 'Ahmed_Yasin_CV_Professional.pdf',
  locationNote: 'Based in Pakistan · Working with teams worldwide',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'perspective', label: 'How I Work', href: '#perspective' },
  { id: 'work', label: 'Selected Work', href: '#work' },
  { id: 'capabilities', label: 'Capabilities', href: '#capabilities' },
  { id: 'experience', label: 'Experience', href: '#experience' },
];

export const TOOLS_MARQUEE = [
  { code: 'N8', name: 'n8n' },
  { code: 'CL', name: 'Claude' },
  { code: 'OA', name: 'OpenAI' },
  { code: 'GM', name: 'Gemini' },
  { code: 'RG', name: 'RAG & Vector KB' },
  { code: 'AP', name: 'Apify' },
  { code: 'GH', name: 'GoHighLevel' },
  { code: 'FR', name: 'Frappe' },
  { code: 'PY', name: 'Python' },
  { code: 'TS', name: 'TypeScript' },
  { code: 'RC', name: 'React' },
  { code: 'GS', name: 'Google Sheets API' },
  { code: 'WH', name: 'Webhooks & REST' },
] as const;

export const PERSPECTIVE_CONTENT = {
  eyebrow: '02 / How I Work',
  headlineLead: 'Understand',
  headlineItalic: 'before',
  headlineTrail: 'you automate.',
  lead: "Every process has inputs, handoffs, and risk. I map the business first, simplify what shouldn't exist, and automate only what holds up.",
} as const;

export const CAPABILITY_PILLARS: CapabilityPillar[] = [
  {
    id: 'diagnostics',
    index: 'Branch 01',
    title: 'Process & Systems Diagnostics',
    summary:
      'Audit operations, cut unnecessary steps, and define human-in-the-loop boundaries before building.',
    focusAreas: [
      'Workflow & bottleneck mapping',
      'System architecture',
      'Human approval guardrails',
    ],
  },
  {
    id: 'automation',
    index: 'Branch 02',
    title: 'AI & Workflow Automation',
    summary:
      'Policy-grounded RAG assistants, idempotent n8n pipelines, data enrichment, and CRM orchestration.',
    focusAreas: [
      'n8n orchestration & webhooks',
      'Policy-first RAG & schema checks',
      'CRM sync & enrichment pipelines',
    ],
  },
  {
    id: 'tools',
    index: 'Branch 03',
    title: 'Custom Internal Tools',
    summary:
      'Lightweight portals, webhooks, and custom logic built where off-the-shelf connectors stop.',
    focusAreas: [
      'React & TypeScript operator UIs',
      'Async job runners & APIs',
      'Data parsing & deduplication',
    ],
  },
];

export const FLAGSHIP_EXPERIENCE: ExperienceMilestone[] = [
  {
    id: 'emlak-it-automation',
    company: 'Emlak Realty',
    role: 'IT & Automation Intern',
    period: 'Oct 2026 – Nov 2026',
    location: 'Remote · US',
    featured: true,
    summary:
      'Engineered end-to-end AI workflows, 37-node multi-source real estate data and underwriting pipelines, GoHighLevel CRM automations, and internal operations systems for a US real estate brokerage.',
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
    location: 'Remote · US',
    featured: true,
    summary:
      'Audited digital channels and core operational workflows from a business-analysis perspective and delivered an executive roadmap of growth and systems improvements.',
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
      'Executed outbound lead generation and digital acquisition campaigns for remote clients.',
  },
  {
    id: 'dyes-and-threads',
    company: 'Dyes & Threads',
    role: 'Founder, Business Operations',
    period: 'Jan 2026 – Apr 2026',
    location: 'Pakistan',
    summary:
      'Built and ran end-to-end ecommerce operations, fulfillment workflows, and storefront systems.',
  },
  {
    id: 's3dr',
    company: 'S3DR',
    role: 'Web Development Intern',
    period: 'Jun 2025 – Aug 2025',
    location: 'Lahore',
    summary:
      'Built responsive front-end interfaces and foundational web components.',
  },
];

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: 'comps-engine',
    slug: 'comps-engine',
    index: '01',
    diagramId: 'comps-engine',
    title: 'Comps Engine',
    category: 'Property Valuation & Underwriting',
    proofBadge: '12.3% → 5.6% error · 19/19 tests',
    role: 'Independently analysed, designed, built & benchmarked',
    metaTitle: 'Comps Engine — Architecture Case Study · Ahmed Yasin Ramzan',
    metaDescription:
      '37-node n8n comparable-sales underwriting pipeline with deterministic math guardrails, median banding, and human approval gate.',
    whatsAutomatedShort: 'Multi-source comparable-sales underwriting across 4 portals.',
    whatsAutomated:
      'Multi-source comparable-sales underwriting across Realtor, Zillow, Redfin, and NY State tax records.',
    theReason:
      'Manual comp gathering was slow, inconsistent, and prone to outlier-driven valuation errors.',
    implementation:
      '37-node n8n pipeline with deterministic math guardrails, median banding, and a human approval gate (validated on a 142-sale benchmark).',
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
    title: 'DealFlow Harvester',
    category: 'Commercial Real Estate Data Platform',
    proofBadge: '37-node async pipeline',
    role: 'Independently architected, built & tested',
    metaTitle: 'DealFlow Harvester — Architecture Case Study · Ahmed Yasin Ramzan',
    metaDescription:
      'Async n8n and Apify commercial real estate prospecting pipeline with USPS deduplication, regex spec parsing, and a React/TypeScript portal.',
    whatsAutomatedShort: 'Commercial real estate prospecting, spec parsing & dedup.',
    whatsAutomated:
      'Industrial commercial real estate prospecting, spec extraction, and deduplicated reporting across four listing portals.',
    theReason:
      'Brokers wasted hours cross-checking fragmented listings where key warehouse specs were buried in free-text descriptions.',
    implementation:
      'Async n8n + Apify multi-actor orchestration with USPS address deduplication, regex spec parsing, and a self-serve React/TypeScript portal.',
    technologies: ['React', 'TypeScript', 'n8n', 'Apify', 'USPS Deduplication', 'Google Sheets'],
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
    title: 'PolicyGate AI',
    category: 'Document Intelligence & AI Reliability',
    proofBadge: '18/18 E2E checks',
    role: 'Independently designed, engineered & verified',
    metaTitle: 'PolicyGate AI — Architecture Case Study · Ahmed Yasin Ramzan',
    metaDescription:
      '13-node n8n RAG vector pipeline enforcing mandatory policy retrieval, a needs_info clarification gate, and JSON/XML schema validation.',
    whatsAutomatedShort: 'Policy-grounded internal retrieval & structured AI prompts.',
    whatsAutomated:
      'Internal knowledge retrieval and structured prompt generation for ChatGPT, Gemini, and Claude.',
    theReason:
      'Unconstrained AI tools hallucinated answers and skipped critical context when staff submitted vague requests.',
    implementation:
      '13-node n8n + RAG vector pipeline enforcing mandatory retrieval, a needs_info clarification gate, and JSON/XML schema validation.',
    technologies: ['n8n', 'RAG & Vector KB', 'JSON/XML Validation', 'Claude / OpenAI / Gemini'],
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
    title: 'OpsCore CRM',
    category: 'CRM & Internal Operations Automation',
    proofBadge: 'Live CRM · Tested Helpdesk',
    role: 'Independently analysed, designed, built & tested',
    metaTitle: 'OpsCore CRM — Architecture Case Study · Ahmed Yasin Ramzan',
    metaDescription:
      'GoHighLevel webhook orchestration, Outscraper prospecting, rental meeting/showing reminders, and a tested Frappe Helpdesk prototype.',
    whatsAutomatedShort: 'CRM lead intake, dedup, reminders & internal ticketing.',
    whatsAutomated:
      'Lead intake, duplicate prevention, rental meeting/showing reminders, and internal support ticketing.',
    theReason:
      'Disconnected CRM and support tools caused duplicate leads, missed follow-ups, and zero operational visibility.',
    implementation:
      'GoHighLevel webhook orchestration, Outscraper prospecting, and a tested Frappe Helpdesk & Insights ticketing prototype.',
    technologies: ['n8n', 'GoHighLevel', 'Frappe Helpdesk & Insights', 'Outscraper', 'Webhooks'],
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
  eyebrow: '06 / Start a conversation',
  headlineLead: 'Have a bottleneck worth',
  headlineItalic: 'fixing?',
  subheadline: "Let's engineer something reliable.",
  note: "Tell me what is slowing your operation down. I'll give you a direct read on what to simplify, automate, or leave alone.",
} as const;
