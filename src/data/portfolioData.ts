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
  shortTabLabel: string;
  contextLine: string;
  simpleTakeaway: string;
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
  plainProblem: string;
  howIAnalyzed: string;
  howItWasMade: string;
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

export interface OperateStage {
  id: string;
  number: string;
  label: string;
  title: string;
  summary: string;
  asIsRisk: string;
  businessFirstApproach: string;
  stageRule: string;
  exitGate: string;
}

export interface CapabilityPillar {
  id: string;
  number: string;
  title: string;
  problemStatement: string;
  targetOutcome: string;
  deliverables: string[];
  stackGroupId: string;
}

export interface StackGroup {
  id: string;
  category: string;
  summary: string;
  outcomeTitle: string;
  outcomeDescription: string;
  outcomeMetric: string;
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

export interface AuditPainOption {
  id: string;
  title: string;
  subtitle: string;
  promptSnippet: string;
  relatedCaseStudyIds: string[];
}

export const PROFILE = {
  name: 'AHMED YASIN RAMZAN',
  statusLabel: 'Available for New Projects',
  eyebrow: 'SOFTWARE ENGINEER · BUSINESS ANALYST · AI & AUTOMATION SYSTEMS · REMOTE',
  headline: 'Better Processes. Better Business.',
  subheadline:
    'Most business automations fail because they speed up broken workflows. I start by analyzing how your operations actually work—removing manual friction first, keeping your team in control of key calls, and building tested software, data, and AI systems only where they create measurable leverage.',
  email: 'ahmedyasinkamboh@gmail.com',
  linkedinUrl: 'https://linkedin.com/in/ahmedyasinramzan',
  githubUrl: 'https://github.com/AhmedYasinRamzan',
  cvPath: '/assets/aistudio/AhmedYasinCVProfessional_eff66ce5.pdf',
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
  { label: 'How I Operate', href: '#operate' },
  { label: 'Systems', href: '#systems' },
  { label: 'Toolkit', href: '#stack' },
  { label: 'Experience', href: '#background' },
] as const;

export const TRIAGE_SCENARIOS: TriageScenario[] = [
  {
    id: 'knowledge-prompting',
    tabLabel: 'Knowledge & Prompting',
    shortTabLabel: 'AI & Docs',
    contextLine: 'Turning internal company documentation into reliable, model-ready prompts.',
    simpleTakeaway:
      'Instead of letting AI guess when details are missing, the workflow checks company rules first and pauses to ask your team.',
    workflowSummary: {
      eliminateLabel: 'Ad-hoc guessing',
      automateLabel: 'Policy Lookup',
      gateLabel: 'Ask 1–3 Qs',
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
    shortTabLabel: 'Valuations',
    contextLine: 'Multi-source property valuation and underwriting workflows with financial exposure.',
    simpleTakeaway:
      'Data gathering and guardrails run automatically, while high-stakes pricing always stops for human sign-off before release.',
    workflowSummary: {
      eliminateLabel: 'Manual tabs',
      automateLabel: '4-Source Math',
      gateLabel: 'Analyst Sign-Off',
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
    shortTabLabel: 'CRM & Ops',
    contextLine: 'Cleaning up fragmented ticketing, lead pipelines, and daily sales administration.',
    simpleTakeaway:
      'Duplicate data entry and status chasing are removed completely so your team spends its time on real client conversations.',
    workflowSummary: {
      eliminateLabel: 'Duplicate entry',
      automateLabel: 'Clean Sync',
      gateLabel: 'Client Calls',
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
    title: 'Understand the Business First',
    description:
      'Before choosing any software or AI model, I map how work actually moves through your team—where time leaks, where costly errors begin, and which bottlenecks actually affect revenue.',
  },
  {
    number: '02',
    title: 'Simplify Before Automating',
    description:
      'Automating an unexamined process only produces friction faster. We cut unnecessary steps, standardize inputs, and separate repeatable rules from decisions that need human context.',
  },
  {
    number: '03',
    title: 'Protect Judgment & Ship Tested Systems',
    description:
      'High-stakes calls stay with your team through deliberate human approval gates, while the automated layer is built with validation, deduplication, and automated checks so it holds up on Monday morning.',
  },
];

export const OPERATE_STAGES: OperateStage[] = [
  {
    id: 'analyze',
    number: '01',
    label: 'Analyze',
    title: 'Map the Real Operation',
    summary:
      'Trace how work actually moves across people, spreadsheets, and tools to find where time leaks and costly errors begin.',
    asIsRisk:
      'Wiring tools straight onto existing steps automates redundant handoffs and moves unclear data faster across disconnected apps.',
    businessFirstApproach:
      'Audit the live operational workflow first so we fix root friction before choosing any platform or AI model.',
    stageRule: 'Never automate a bottleneck until you can name why it exists.',
    exitGate: 'Documented friction map & prioritized fixes',
  },
  {
    id: 'design',
    number: '02',
    label: 'Design',
    title: 'Simplify & Set Human Boundaries',
    summary:
      'Remove unnecessary steps, standardize inputs, and draw an explicit boundary between repeatable rules and human judgment.',
    asIsRisk:
      'End-to-end automation runs blindly on edge cases, leaving your team to fix pricing mistakes or off-policy drafts after the fact.',
    businessFirstApproach:
      'Cut waste first, then place mandatory clarification loops and approval gates wherever financial or client risk lives.',
    stageRule: 'Repeatable rules run automatically; high-stakes calls stay human-owned.',
    exitGate: 'Clear cut / automate / keep-human split',
  },
  {
    id: 'build',
    number: '03',
    label: 'Build',
    title: 'Engineer Deterministic Systems',
    summary:
      'Ship maintainable workflows, data pipelines, and self-serve software interfaces engineered around idempotency and clean schemas.',
    asIsRisk:
      'Fragile quick-fix automations break silently on webhook retries, incomplete search cards, or missing context.',
    businessFirstApproach:
      'Combine deterministic math caps, USPS/webhook deduplication, async job polling, and structured schemas so the system holds up under real load.',
    stageRule: 'Reliability comes from clear data contracts and guardrails, not prompt luck.',
    exitGate: 'Hardened workflow & clean operator interface',
  },
  {
    id: 'validate',
    number: '04',
    label: 'Validate',
    title: 'Verify Edge Cases & Guardrails',
    summary:
      'Prove accuracy against real operational records and automated checks before the system reaches your team.',
    asIsRisk:
      'Stopping once the happy path works in a demo exposes operators to silent failures on Monday morning.',
    businessFirstApproach:
      'Verify code nodes, end-to-end paths, fallback handling, and human sign-off gates against real historical benchmarks before handoff.',
    stageRule: 'A workflow is production-ready only after its failure modes are tested.',
    exitGate: 'Passing automated checks & safe team handoff',
  },
];

export const CONTRAST_ROWS: ContrastRow[] = [
  {
    typical: 'Automates existing steps as-is before checking if they are needed',
    ahmed: 'Audits the business workflow first to cut friction before building',
  },
  {
    typical: 'Runs end-to-end blindly without human checkpoints',
    ahmed: 'Separates repeatable rules from high-stakes human judgment',
  },
  {
    typical: 'Stops once the happy path works in a demo',
    ahmed: 'Ships hardened systems with guardrails, fallbacks, and automated tests',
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
      'Stopped inconsistent, off-policy AI drafts by checking company guidelines first and asking 1–3 quick clarifying questions whenever details are missing.',
    plainProblem:
      'Team members were pasting partial context into AI tools without checking internal SOPs—leading to inconsistent outputs and silent guesswork whenever key business details were missing.',
    howIAnalyzed:
      'By auditing how staff actually used AI day to day, the core issue was clear: the model was not the problem—missing company context and single-shot guessing were. The workflow needed mandatory policy lookup and a built-in pause to ask questions instead of fabricating answers.',
    howItWasMade:
      'Built a 13-node n8n RAG system that reads internal PDF, CSV, TXT, and Markdown files into a searchable knowledge base, forces a policy check before drafting, pauses at a clarification gate (1–3 targeted questions) when context is thin, and outputs validated structured prompts for ChatGPT, Gemini, and Claude—backed by 9/9 code-node checks and 18/18 end-to-end checks.',
    specs: ['13-Node n8n', 'Policy-First RAG', '18/18 E2E Checks'],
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
    title: 'Comps Scout — Automated Property Underwriting',
    category: 'Data Pipelines',
    summary:
      'Cut property valuation error from 12.3% to 5.6% across 142 closed sales while keeping mandatory analyst approval before any numbers go out.',
    plainProblem:
      'Valuing a single property meant manually cross-checking four separate listing and tax websites inside spreadsheets—taking hours per deal and leaving valuations with a 12.3% average error rate.',
    howIAnalyzed:
      'Benchmarking against 142 closed sales showed valuation drift came from inconsistent comparable selection, extreme lot-size outliers, and manual copy-paste—yet unusual properties still needed human judgment before pricing was finalized.',
    howItWasMade:
      'Engineered a 37-step n8n underwriting workflow pulling Realtor, Zillow, Redfin, and NY State tax records into Google Sheets with strict math guardrails (3-comp minimums, ±10% adjustment caps, Q1–Q3 median banding), halting at a mandatory human sign-off checkpoint before release—verified with 19/19 passing tests.',
    specs: ['12.3% → 5.6% Error', 'Human Sign-Off', '19/19 Tests'],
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
    title: 'Scraper101 — Self-Serve Commercial Deal Sourcing',
    category: 'Data Pipelines',
    summary:
      'Replaced hours of manual commercial listing research with a self-serve search portal that uncovers hidden property details and exports duplicate-free spreadsheets.',
    plainProblem:
      'Deal analysts spent hours manually clicking through commercial real estate listings because standard search filters hid valid deals whenever key property specs were missing from summary cards.',
    howIAnalyzed:
      'Reviewing missed deals revealed a silent operational blind spot: raw listing previews often omit critical numbers that only appear inside full descriptions. Filtering too early threw away qualified opportunities.',
    howItWasMade:
      'Built a clean React + TypeScript self-serve search portal connected to a 37-node asynchronous n8n backend using parallel Apify actors, full detail-page enrichment, description text parsing, USPS address deduplication, and automated Google Sheets export so the team reviews clean deals instead of raw tabs.',
    specs: ['37-Node Async', 'Self-Serve Portal', 'USPS Dedup'],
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
      'Cleared out duplicate CRM leads, manual ticket follow-ups, and scattered daily reporting so the team stays focused on client conversations.',
    plainProblem:
      'Disconnected CRM webhooks created duplicate leads, internal requests required constant manual chasing, daily management updates took manual compilation, and client appointment reminders were inconsistent.',
    howIAnalyzed:
      'Mapping daily team time exposed a clear boundary: administrative routing, duplicate cleanup, and reminder timing should run invisibly in the background, while every real client conversation must stay 100% human-led.',
    howItWasMade:
      'Connected Frappe Helpdesk & Insights for ticketing and automated daily executive digests, hardened GoHighLevel webhooks with deterministic duplicate prevention, integrated Outscraper lead pipelines, and built smart meeting vs. showing reminder workflows.',
    specs: ['Frappe Ops', 'GoHighLevel Sync', 'Zero Duplicates'],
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

export const CAPABILITY_PILLARS: CapabilityPillar[] = [
  {
    id: 'business-analysis',
    number: '01',
    title: 'Business Analysis',
    problemStatement:
      'Teams often lose hours to hidden workflow friction, unclear handoffs, and disconnected reporting before software is even the issue.',
    targetOutcome:
      'Clarity on what to cut, what to standardize, and where automation will actually create measurable leverage.',
    deliverables: [
      'Operational bottleneck & workflow mapping',
      'Eliminate vs. automate decision framing',
      'Human-in-the-loop approval & risk boundaries',
      'Executive roadmaps & benchmark verification',
    ],
    stackGroupId: 'analysis-guardrails',
  },
  {
    id: 'workflow-automation',
    number: '02',
    title: 'Workflow Automation',
    problemStatement:
      'Duplicate CRM leads, manual ticket follow-ups, and fragmented daily status updates quietly drain team bandwidth every week.',
    targetOutcome:
      'Clean background pipelines that remove repetitive admin while keeping client relationships 100% human-led.',
    deliverables: [
      'Multi-step n8n & API operational backbones',
      'Deterministic CRM & webhook deduplication',
      'Async job orchestration & polling pipelines',
      'Automated executive digests & client reminders',
    ],
    stackGroupId: 'orchestration',
  },
  {
    id: 'ai-data-systems',
    number: '03',
    title: 'AI & Data Systems',
    problemStatement:
      'Off-policy AI guesswork, slow multi-site research, and incomplete listing cards lead to costly errors and missed deals.',
    targetOutcome:
      'Company-grounded AI assistants, accurate multi-source data pipelines, and self-serve internal tools built for daily use.',
    deliverables: [
      'Policy-first RAG knowledge assistants',
      'Clarification loops & hallucination gates',
      'Multi-source enrichment, regex & USPS dedup',
      'Self-serve React + TypeScript internal portals',
    ],
    stackGroupId: 'ai-data-interfaces',
  },
];

export const STACK_GROUPS: StackGroup[] = [
  {
    id: 'analysis-guardrails',
    category: 'Analysis, Guardrails & Visibility',
    summary:
      'Translating messy operations into explicit rules, approval stops, and daily executive visibility.',
    outcomeTitle: 'Protected Decisions & Clear Visibility',
    outcomeDescription:
      'Replaces ad-hoc guesswork with benchmarked underwriting limits, policy checkpoints, and automated daily reporting.',
    outcomeMetric:
      'Comps Scout (142-sale underwriting benchmark) · Emlak Realty (executive roadmap)',
    items: [
      'Process Auditing',
      'Human-in-the-Loop Gates',
      'Frappe Helpdesk & Insights',
      'Google Sheets API',
      'Statistical Guardrail Caps',
    ],
  },
  {
    id: 'orchestration',
    category: 'Workflow & CRM Orchestration',
    summary:
      'Connecting CRMs, webhooks, async scrapers, and internal helpdesk queues with zero duplicate drift.',
    outcomeTitle: 'Eliminates Repetitive Admin',
    outcomeDescription:
      'Replaces manual copy-pasting, duplicate CRM records, and daily status chasing with tested background workflows.',
    outcomeMetric:
      'Scraper101 (37-node async n8n) · CRM & Ops Suite (deduplicated GHL webhooks & Frappe reporting)',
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
    id: 'ai-data-interfaces',
    category: 'AI, Data Pipelines & Interfaces',
    summary:
      'Grounded document retrieval, structured model outputs, multi-source enrichment, and self-serve React tools.',
    outcomeTitle: 'Grounded AI & Decision-Ready Data',
    outcomeDescription:
      'Stops silent AI guesswork and turns multi-site research into accurate, duplicate-free sheets and internal portals.',
    outcomeMetric:
      'AI Prompt Builder (18/18 E2E RAG checks) · Comps Scout (12.3% → 5.6% error across 142 sales)',
    items: [
      'n8n',
      'RAG Pipelines',
      'Vector Knowledge Bases',
      'Structured Prompting (JSON/XML)',
      'Human-in-the-Loop Gates',
      'TypeScript',
      'React',
      'Regex Enrichment',
      'Data Deduplication',
      'Google Sheets API',
      'Claude',
      'Gemini',
      'ChatGPT',
    ],
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    index: '01',
    role: 'IT & Automation Intern',
    company: 'Emlak Realty',
    locationNote: 'Remote · US · Oct–Nov 2026',
    description:
      'Diagnosed operational bottlenecks and shipped tested AI, RAG, CRM, and n8n automation systems that cut manual work and protected high-stakes decisions.',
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

export const AUDIT_PAIN_OPTIONS: AuditPainOption[] = [
  {
    id: 'crm-admin',
    title: 'CRM & Manual Admin',
    subtitle: 'Duplicate leads, manual ticket chasing, or missed follow-ups',
    promptSnippet: 'CRM duplicates, manual admin handoffs, and follow-up chasing',
    relatedCaseStudyIds: ['crm-ops-suite'],
  },
  {
    id: 'research-valuation',
    title: 'Slow Research & Analysis',
    subtitle: 'Hours spent pulling multi-site data or spreadsheet errors',
    promptSnippet: 'Slow multi-site data research, enrichment, or underwriting spreadsheets',
    relatedCaseStudyIds: ['comps-scout', 'scraper101'],
  },
  {
    id: 'team-ai',
    title: 'Inconsistent Team AI',
    subtitle: 'AI outputs that ignore company SOPs or guess missing facts',
    promptSnippet: 'Inconsistent AI outputs that need company policy lookup and guardrails',
    relatedCaseStudyIds: ['ai-prompt-builder'],
  },
  {
    id: 'ops-visibility',
    title: 'Scattered Reporting & Ops',
    subtitle: 'Disconnected tools and manual daily or weekly status updates',
    promptSnippet: 'Disconnected operational tools and manual daily executive reporting',
    relatedCaseStudyIds: ['crm-ops-suite'],
  },
];
