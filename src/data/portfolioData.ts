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
  headlineResult?: string;
  payoffNote?: string;
  thumbnailUrl?: string;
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
  notAutomated?: string;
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

export interface TestimonialItem {
  quote: string;
  authorName: string;
  authorRole: string;
  company: string;
  avatarUrl?: string;
}

/**
 * Add your client or supervisor testimonial here (e.g., Emlak Realty or LinkedIn rec).
 * While null, the site shows a clean ready-to-fill placeholder slot.
 */
export const FEATURED_TESTIMONIAL: TestimonialItem | null = null;

export const PROFILE = {
  name: 'AHMED YASIN RAMZAN',
  statusLabel: 'Open for Founder & Agency Projects',
  eyebrow: 'For founders & agencies',
  headline: 'Fix the process first. Automate only what pays off.',
  subheadline:
    'I help founders and agencies untangle messy operations before writing a single workflow. Cut the busywork that should not exist, keep real decisions in human hands, and build tested systems only where the math makes sense.',
  email: 'ahmedyasinkamboh@gmail.com',
  linkedinUrl: 'https://linkedin.com/in/ahmedyasinramzan',
  githubUrl: 'https://github.com/AhmedYasinRamzan',
  // Optional: drop in your Cal.com/Calendly URL, WhatsApp link (https://wa.me/...), and starting price
  bookingUrl: '',
  whatsappUrl: '',
  startingPriceLabel: '',
  cvPath: '/assets/aistudio/AhmedYasinCVProfessional_eff66ce5.pdf',
  cvFileName: 'Ahmed_Yasin_CV_Professional.pdf',
  portraitUrl: '/assets/aistudio/1782385885719_ec9b1b2f.jpg',
  closingHeadline:
    'Tell me what is slowing your team or client delivery down. I will give you an honest read on what to fix, what to build, and what to leave alone.',
  footerNote: 'Based in Pakistan · Working with clients worldwide',
  guarantees: [
    'Honest call on whether automation is even worth building',
    'You own every account, workflow, and line of code',
    'Plain-English documentation so your team never gets stuck',
  ],
} as const;

export interface BottleneckChip {
  label: string;
  query: string;
  matchedCaseStudyId: string;
}

export const BOTTLENECK_CHIPS: BottleneckChip[] = [
  {
    label: 'CRM Duplicates',
    query: 'Duplicate CRM leads, manual ticket follow-ups, and scattered daily reporting',
    matchedCaseStudyId: 'crm-ops-suite',
  },
  {
    label: 'Valuation / Underwriting',
    query: 'Slow multi-site property research and spreadsheet pricing errors',
    matchedCaseStudyId: 'comps-scout',
  },
  {
    label: 'Inconsistent AI',
    query: 'Staff AI drafts that ignore company policies or guess missing details',
    matchedCaseStudyId: 'ai-prompt-builder',
  },
];

export const NAV_LINKS = [
  { label: 'Method', href: '#operate' },
  { label: 'Systems', href: '#systems' },
  { label: 'Capabilities', href: '#stack' },
  { label: 'Background', href: '#background' },
] as const;

export const TRIAGE_SCENARIOS: TriageScenario[] = [
  {
    id: 'knowledge-prompting',
    tabLabel: 'Staff Getting Off-Policy AI Drafts',
    shortTabLabel: 'Team AI',
    contextLine:
      'When your team or agency staff use AI without checking internal SOPs or client guidelines.',
    simpleTakeaway:
      'Check company docs before drafting, pause to ask 1 to 3 quick questions when facts are missing, and keep final sign-off with your team.',
    workflowSummary: {
      eliminateLabel: 'Blind guessing',
      automateLabel: 'SOP Lookup',
      gateLabel: 'Clarify First',
    },
    steps: [
      {
        tag: 'AUTOMATE',
        roleLabel: 'Automate',
        action: 'Company doc & SOP lookup',
        rationale:
          'Pull verified internal rules and client guidelines before any AI draft starts.',
      },
      {
        tag: 'GATE',
        roleLabel: 'Gate',
        action: 'Missing-info clarification check',
        rationale:
          'Pause and ask 1 to 3 direct questions instead of letting AI invent missing details.',
      },
      {
        tag: 'HUMAN-IN-THE-LOOP',
        roleLabel: 'Keep Human',
        action: 'Final commercial review',
        rationale:
          'Your team owns tone, client nuance, and approval before anything ships.',
      },
    ],
  },
  {
    id: 'high-stakes-analysis',
    tabLabel: 'Hours Lost to Manual Research & Pricing',
    shortTabLabel: 'Research & Pricing',
    contextLine:
      'When analysts spend hours pulling numbers across portals and one bad spreadsheet cell costs money.',
    simpleTakeaway:
      'Automate the multi-site data pull and math checks, then halt for a human analyst to approve final pricing before anything goes out.',
    workflowSummary: {
      eliminateLabel: 'Manual tab switching',
      automateLabel: 'Data & Math Rules',
      gateLabel: 'Analyst Sign-Off',
    },
    steps: [
      {
        tag: 'AUTOMATE',
        roleLabel: 'Automate',
        action: 'Multi-source data pull & outlier caps',
        rationale:
          'Gather listing and public tax records automatically and apply fixed statistical limits.',
      },
      {
        tag: 'GATE',
        roleLabel: 'Gate',
        action: 'Mandatory pre-release pause',
        rationale:
          'Stop the workflow before downstream actions so risky numbers never leave unchecked.',
      },
      {
        tag: 'HUMAN-IN-THE-LOOP',
        roleLabel: 'Keep Human',
        action: 'Edge-case pricing sign-off',
        rationale:
          'Analysts review unusual properties, local context, and final deal terms.',
      },
    ],
  },
  {
    id: 'messy-crm-ops',
    tabLabel: 'Messy CRM, Duplicate Leads & Status Chasing',
    shortTabLabel: 'CRM & Ops',
    contextLine:
      'When agencies or sales teams lose hours every week to duplicate records, manual follow-ups, and scattered updates.',
    simpleTakeaway:
      'Remove duplicate data entry and manual status chasing altogether so your team spends its time on real client work.',
    workflowSummary: {
      eliminateLabel: 'Duplicate entry',
      automateLabel: 'Clean Sync',
      gateLabel: 'Client Calls',
    },
    steps: [
      {
        tag: 'ELIMINATE',
        roleLabel: 'Eliminate',
        action: 'Manual re-entry & status chasing',
        rationale:
          'Cut steps that only exist because your CRM, helpdesk, and reporting tools do not talk.',
      },
      {
        tag: 'AUTOMATE',
        roleLabel: 'Automate',
        action: 'Duplicate-safe sync & daily digests',
        rationale:
          'Block duplicate leads at the webhook layer and send clean daily summaries automatically.',
      },
      {
        tag: 'HUMAN-IN-THE-LOOP',
        roleLabel: 'Keep Human',
        action: 'Real client conversations',
        rationale:
          'Sales and account teams focus on negotiations, showings, and client relationships.',
      },
    ],
  },
];

export const OPERATING_PRINCIPLES: OperatingPrinciple[] = [
  {
    number: '01',
    title: 'Cut Before You Automate',
    description:
      'Half of operational drag disappears when you simplify a messy handoff. I map how work actually moves across your team first, and I will tell you plainly when a step should be deleted instead of automated.',
  },
  {
    number: '02',
    title: 'Keep Risky Calls Human',
    description:
      'Automation should handle repeatable busywork, never blind guesses. Pricing, client relationships, and edge cases stay behind clear approval stops so one bad input cannot break live operations.',
  },
  {
    number: '03',
    title: 'Tested Systems, Client-Owned',
    description:
      'Every build is checked against real records and failure cases before launch. Everything runs inside your own accounts with plain-English documentation and zero lock-in.',
  },
];

export const OPERATE_STAGES: OperateStage[] = [
  {
    id: 'analyze',
    number: '01',
    label: 'Diagnose',
    title: 'Look Under the Hood First',
    summary:
      'Trace how work actually happens across spreadsheets, inboxes, CRMs, and team handoffs before touching any tool.',
    asIsRisk:
      'Connecting tools straight onto an unexamined workflow just moves bad data faster and multiplies manual cleanup.',
    businessFirstApproach:
      'Audit the workflow as it really runs, spot where time and accuracy leak, and separate process problems from tech problems.',
    stageRule: 'Never prescribe a tool before you understand how the business makes money.',
    exitGate: 'Plain-English bottleneck map & priority call',
  },
  {
    id: 'design',
    number: '02',
    label: 'Filter',
    title: 'Decide What Not to Build',
    summary:
      'Draw a hard line between steps to delete, repeatable work to automate, and judgment calls that stay with your team.',
    asIsRisk:
      'Automating everything end-to-end creates brittle black boxes that fail quietly on edge cases and erode team trust.',
    businessFirstApproach:
      'Say no to low-ROI automation, simplify the remaining process, and place human sign-off stops wherever financial or client risk sits.',
    stageRule: 'If a simpler checklist beats a 30-step workflow, ship the checklist.',
    exitGate: 'Agreed cut / automate / keep-human plan',
  },
  {
    id: 'build',
    number: '03',
    label: 'Build',
    title: 'Build & Test on Real Data',
    summary:
      'Engineer clean workflows, data pipelines, or internal tools and verify them against real historical records and edge cases.',
    asIsRisk:
      'Demo-only builds pass once on sample data, then break on duplicate webhooks, missing fields, or messy real-world inputs.',
    businessFirstApproach:
      'Add deduplication, math guardrails, structured checks, and fallback handling, then test every branch against actual records before launch.',
    stageRule: 'A system is ready only after its failure paths are tested on real data.',
    exitGate: 'Verified system passing real-data checks',
  },
  {
    id: 'validate',
    number: '04',
    label: 'Handover',
    title: 'Clean Handover, Zero Lock-In',
    summary:
      'Deploy directly inside your own accounts with clear documentation so your team or agency can run and inspect it confidently.',
    asIsRisk:
      'Vendor-hosted black boxes leave businesses stranded whenever an API changes or a staff member needs to see why something ran.',
    businessFirstApproach:
      'Everything lives in your accounts, paired with clear runbooks, failure alerts, and a walkthrough for the people who use it daily.',
    stageRule: 'You own every account, workflow, and line of code from day one.',
    exitGate: 'Client-owned deployment & team walkthrough',
  },
];

export const CONTRAST_ROWS: ContrastRow[] = [
  {
    typical: 'Automates existing steps as-is before checking if they are needed',
    ahmed: 'Audits how the work actually runs and cuts unnecessary steps first',
  },
  {
    typical: 'Runs blindly end-to-end with no safety stops',
    ahmed: 'Keeps pricing, client nuance, and edge cases behind clear human sign-off',
  },
  {
    typical: 'Hosts fragile black boxes in vendor accounts after a quick demo',
    ahmed: 'Tests on real records and hands over client-owned systems with clear docs',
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
    title: 'Policy-First AI Assistant & Prompt Builder',
    category: 'AI & RAG',
    isFlagship: true,
    summary:
      'Stopped off-policy AI drafts by checking company SOPs first and asking 1 to 3 quick questions whenever details are missing.',
    plainProblem:
      'Team members were pasting partial notes into AI tools without checking internal SOPs. Whenever key business details were missing, the model filled in the blanks and produced off-policy drafts.',
    howIAnalyzed:
      'Reviewing real staff prompts showed the AI model was not the issue. Missing company context and one-shot guessing were. The workflow needed mandatory document lookup and a hard pause to ask clarifying questions instead of fabricating answers.',
    howItWasMade:
      'Built a document-backed assistant that indexes internal PDF, CSV, TXT, and Markdown files, checks company rules before drafting, pauses for 1 to 3 targeted questions when details are thin, and outputs structured prompts ready for ChatGPT, Gemini, or Claude.',
    specs: ['SOP-Backed AI', 'Zero Guessing', '18/18 Checks Passing'],
    bottleneck:
      'Staff were writing ad-hoc AI prompts without checking internal SOPs, creating inconsistent drafts and quiet guesswork whenever context was incomplete.',
    strategicDecision: {
      eliminated:
        'Manual copy-pasting of company files into chat windows and blind one-shot AI answers on incomplete requests.',
      automated:
        'Automatic ingestion of internal PDF, CSV, TXT, and Markdown docs, mandatory policy retrieval before drafting, and validated JSON/XML prompt formatting for ChatGPT, Gemini, and Claude.',
      keptHuman:
        'Whenever required context is missing, the workflow pauses to ask 1 to 3 targeted questions so a human always sets the final direction.',
    },
    notAutomated:
      'Final commercial intent, tone, and approval stay with the operator. The system refuses to guess missing facts on its own.',
    architectureSummary:
      'A 13-node n8n RAG pipeline that enforces mandatory policy lookup against internal documentation, branches through a clarification check when evidence is thin, and validates structured JSON/XML outputs for ChatGPT, Gemini, and Claude.',
    architectureHighlights: [
      'Ingests internal PDF, CSV, TXT, and Markdown documents into a domain-agnostic vector knowledge base.',
      'Enforces mandatory policy retrieval before any generation step runs.',
      'Branches through a needs_info clarification gate (1–3 targeted questions) instead of guessing when context is missing.',
      'Validates structured JSON/XML prompt outputs tailored for ChatGPT, Gemini, and Claude.',
    ],
    verificationSummary:
      'Verified every code node, retrieval branch, clarification stop, and output schema before handover.',
    verificationMetrics: [
      { label: 'Code-Node Checks', value: '9 / 9 Passing' },
      { label: 'End-to-End Checks', value: '18 / 18 Passing' },
      { label: 'Workflow Architecture', value: '13 n8n Nodes' },
      { label: 'Guesswork Guardrail', value: 'Clarify-First Gate' },
    ],
  },
  {
    id: 'comps-scout',
    diagramId: 'comps-scout',
    title: 'Comps Scout: Property Valuation Pipeline',
    category: 'Data Pipelines',
    summary:
      'Cut property valuation error from 12.3% to 5.6% across 142 closed sales while keeping mandatory analyst sign-off before numbers go out.',
    plainProblem:
      'Valuing a single property took hours of manually checking four listing and tax sites in spreadsheets, leaving pricing estimates with a 12.3% average error rate.',
    howIAnalyzed:
      'Testing against 142 closed sales showed pricing drift came from inconsistent comparable selection, lot-size outliers, and copy-paste mistakes. Even with cleaner math, unusual properties still needed an analyst to make the final call.',
    howItWasMade:
      'Built an automated multi-source underwriting workflow pulling Realtor, Zillow, Redfin, and NY State tax records into Google Sheets with fixed statistical limits, stopping at a mandatory human approval gate before anything is released.',
    specs: ['12.3% → 5.6% Error', '142-Sale Benchmark', 'Human Sign-Off'],
    bottleneck:
      'Manual research across four property and tax portals took hours per deal and left valuations exposed to inconsistent comps and pricing drift.',
    strategicDecision: {
      eliminated:
        'Manual tab-switching across four portals and ad-hoc spreadsheet formulas.',
      automated:
        'Automated data pulls from Realtor, Zillow, Redfin, and NY State tax records into Google Sheets with 3-comp minimums, ±10% lot-size adjustment caps, and Q1–Q3 median banding.',
      keptHuman:
        'A hard Wait + human approval stop holds every valuation for analyst review so atypical properties and pricing calls never go out unchecked.',
    },
    notAutomated:
      'Final pricing release and unusual parcel adjustments stay 100% analyst-approved. Nothing dispatches without human sign-off.',
    architectureSummary:
      'A 37-node multi-source n8n underwriting workflow joining four property and public tax sources into fixed statistical guardrails, halting at an explicit Wait + Human Approval checkpoint before release.',
    architectureHighlights: [
      'Pulls Realtor, Zillow, Redfin, and NY State tax records automatically into structured Google Sheets.',
      'Enforces fixed valuation guardrails: 3-comp minimums, ±10% adjustment caps, and Q1–Q3 median banding.',
      'Halts execution at a mandatory Wait + human approval gate before any external dispatch.',
    ],
    verificationSummary:
      'Benchmarked against 142 closed sales, cutting valuation error from 12.3% to 5.6% with all 19 automated tests passing.',
    verificationMetrics: [
      { label: '142-Sale Benchmark', value: '12.3% → 5.6% Error' },
      { label: 'Automated Test Suite', value: '19 / 19 Passing' },
      { label: 'Math Guardrails', value: '3-Comp · ±10% · Q1–Q3' },
      { label: 'Release Control', value: 'Wait + Human Sign-Off' },
    ],
  },
  {
    id: 'scraper101',
    diagramId: 'scraper101',
    title: 'Scraper101: Self-Serve Commercial Deal Sourcing',
    category: 'Data Pipelines',
    summary:
      'Replaced hours of manual listing checks with a self-serve search portal that recovers hidden deal specs and exports duplicate-free sheets.',
    plainProblem:
      'Analysts spent hours clicking through commercial real estate listings because standard search filters hid qualified deals whenever key numbers were missing from preview cards.',
    howIAnalyzed:
      'Auditing missed deals showed that listing previews frequently leave out critical specs that only appear inside full property descriptions. Filtering too early silently threw away viable deals.',
    howItWasMade:
      'Built a self-serve React and TypeScript search portal backed by an asynchronous scraping and enrichment pipeline that reads full detail pages, extracts specs from descriptions, removes duplicate addresses via USPS matching, and exports clean spreadsheets.',
    specs: ['Self-Serve Portal', 'Zero Duplicate Leads', 'Full-Spec Recovery'],
    bottleneck:
      'Standard listing filters silently dropped valid commercial deals whenever preview cards omitted key specs, forcing analysts back into hours of manual checking.',
    strategicDecision: {
      eliminated:
        'Hours of manual listing clicks, brittle synchronous scrapes, and premature filtering on incomplete preview cards.',
      automated:
        'Async job runner with n8n Data Tables, polling webhooks, parallel Apify actors, full detail-page enrichment, regex description parsing, USPS address deduplication, and Google Sheets export.',
      keptHuman:
        'Analysts run searches themselves through a simple web portal and spend their time evaluating clean, deduplicated deal lists.',
    },
    notAutomated:
      'Deal qualification and outreach remain human-led. The portal delivers clean, verified deal sheets rather than auto-contacting brokers.',
    architectureSummary:
      'A self-serve React/TypeScript search portal backed by a 37-node async n8n pipeline using Data Tables, polling webhooks, parallel Apify actors, detail-page enrichment, regex parsing, and USPS address deduplication.',
    architectureHighlights: [
      'Self-serve React + TypeScript portal dispatches async jobs and tracks live progress via polling webhooks.',
      'Coordinates parallel Apify actors through n8n Data Tables without blocking or timing out.',
      'Enriches full detail pages with regex parsing before filtering so qualified deals are never silently dropped.',
      'Deduplicates listings via USPS address matching and exports clean deal spreadsheets automatically.',
    ],
    verificationSummary:
      'Tested against scrape timeouts, duplicate listings, and missing preview-card specs across parallel runs.',
    verificationMetrics: [
      { label: 'Backend Engine', value: '37 n8n Nodes' },
      { label: 'Operator Portal', value: 'React + TypeScript' },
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
      'Cleared out duplicate CRM leads, manual ticket chasing, and scattered daily reporting so the team stays focused on clients.',
    plainProblem:
      'Disconnected CRM webhooks created duplicate leads, internal requests needed constant manual follow-up, daily management reports were compiled by hand, and appointment reminders were inconsistent.',
    howIAnalyzed:
      'Tracing where the team lost time each day drew a clear line: routing, duplicate cleanup, daily summaries, and reminders should run quietly in the background while every real client conversation stays completely human.',
    howItWasMade:
      'Set up Frappe Helpdesk and Insights for internal ticketing and automated daily executive digests, hardened GoHighLevel webhooks against duplicates, connected Outscraper lead pipelines, and built separate reminder flows for meetings versus showings.',
    specs: ['Zero Duplicate Leads', 'Automated Daily Digests', 'Clean CRM Sync'],
    bottleneck:
      'Duplicate CRM leads, manual ticket follow-ups, hand-built daily updates, and missed appointment reminders drained team bandwidth every week.',
    strategicDecision: {
      eliminated:
        'Manual ticket chasing, recurring CRM duplicate cleanup, and ad-hoc daily status compilation.',
      automated:
        'Frappe Helpdesk & Insights ticketing and daily executive digests, GoHighLevel webhook deduplication, Outscraper lead routing, and automated meeting vs. showing reminders.',
      keptHuman:
        'Every client conversation, negotiation, and relationship stays 100% human-led.',
    },
    notAutomated:
      'Client outreach, negotiations, and relationship follow-ups stay with the team. Automation handles only admin hygiene and reminders.',
    architectureSummary:
      'An integrated operations layer combining Frappe Helpdesk & Insights daily executive reporting, deduplicated GoHighLevel webhooks, Outscraper prospecting pipelines, and automated client scheduling reminders.',
    architectureHighlights: [
      'Deployed internal Frappe Helpdesk & Insights ticketing and automated daily executive digests.',
      'Hardened GoHighLevel (GHL) webhook integrations with duplicate-prevention checks.',
      'Connected Outscraper prospecting directly into clean, deduplicated CRM lead stages.',
      'Automated client scheduling and separate meeting vs. showing reminder workflows.',
    ],
    verificationSummary:
      'Verified duplicate-event webhook protection, reliable daily executive reporting, and accurate meeting vs. showing reminder routing.',
    verificationMetrics: [
      { label: 'Ticketing & Reporting', value: 'Frappe Helpdesk + Insights' },
      { label: 'CRM Hygiene', value: 'GHL Deduplicated Hooks' },
      { label: 'Lead Sourcing', value: 'Outscraper Pipeline' },
      { label: 'Client Comms', value: 'Meeting & Showing Alerts' },
    ],
  },
];

export const CAPABILITY_PILLARS: CapabilityPillar[] = [
  {
    id: 'business-analysis',
    number: '01',
    title: 'Process & Ops Diagnostics',
    problemStatement:
      'Founders and agency leads often know their team is buried in admin, but cannot see which steps should be cut, simplified, or automated first.',
    targetOutcome:
      'A clear priority map of what to delete, what stays human, and which systems will actually pay back their build cost.',
    deliverables: [
      'Live workflow & bottleneck audits',
      'Cut vs. automate vs. keep-human specs',
      'Approval gates & risk boundaries',
      'Executive roadmaps & benchmark testing',
    ],
    stackGroupId: 'analysis-guardrails',
  },
  {
    id: 'workflow-automation',
    number: '02',
    title: 'CRM, Ops & Delivery Pipelines',
    problemStatement:
      'Duplicate CRM leads, manual ticket chasing, and messy handoffs between internal or client tools quietly eat hours every week.',
    targetOutcome:
      'Quiet background systems that keep CRMs clean, reports on time, and agency or sales teams focused on real client work.',
    deliverables: [
      'Duplicate-safe CRM & webhook pipelines',
      'Multi-step n8n & API integrations',
      'Async data jobs & background syncs',
      'Automated daily digests & client reminders',
    ],
    stackGroupId: 'orchestration',
  },
  {
    id: 'ai-data-systems',
    number: '03',
    title: 'Grounded AI & Internal Tools',
    problemStatement:
      'Generic AI guesses past company rules, while slow multi-site research and broken spreadsheets cause costly mistakes and missed deals.',
    targetOutcome:
      'SOP-backed AI assistants, accurate multi-source data pipelines, and simple internal portals your team actually uses.',
    deliverables: [
      'SOP-grounded internal AI assistants',
      'Clarification checks that stop AI guesswork',
      'Multi-source enrichment & address deduplication',
      'Self-serve React + TypeScript internal tools',
    ],
    stackGroupId: 'ai-data-interfaces',
  },
];

export const STACK_GROUPS: StackGroup[] = [
  {
    id: 'analysis-guardrails',
    category: 'Diagnostics, Guardrails & Reporting',
    summary:
      'Turning messy internal or client workflows into clear rules, approval stops, and reliable daily reporting.',
    outcomeTitle: 'Protected Decisions & Clear Visibility',
    outcomeDescription:
      'Replaces ad-hoc guesswork with tested underwriting limits, policy checkpoints, and automated daily executive digests.',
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
    category: 'CRM, Webhook & Ops Execution',
    summary:
      'Connecting CRMs, webhooks, async scrapers, and internal helpdesk queues with zero duplicate drift.',
    outcomeTitle: 'Clean Operations Without Admin Drag',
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
    category: 'Grounded AI, Data Pipelines & Portals',
    summary:
      'Document-backed AI retrieval, structured outputs, multi-source enrichment, and self-serve React tools.',
    outcomeTitle: 'Accurate Data & Policy-Safe AI',
    outcomeDescription:
      'Stops off-policy AI guessing and turns multi-site research into accurate, duplicate-free sheets and internal portals.',
    outcomeMetric:
      'Policy-First AI Assistant (18/18 E2E checks) · Comps Scout (12.3% → 5.6% error across 142 sales)',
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
      'Audited brokerage operations and shipped four production systems across AI knowledge lookup, property underwriting, commercial deal sourcing, and CRM operations.',
  },
  {
    index: '02',
    role: 'Digital Strategy & Business Analysis Intern',
    company: 'Emlak Realty',
    locationNote: 'Remote · US',
    description:
      'Reviewed the brokerage website, LinkedIn, and social presence through a business-analysis lens, delivering a prioritized roadmap of positioning and process fixes.',
  },
  {
    index: '03',
    role: 'Digital Marketing & Lead Generation',
    company: 'Zen Digitizing',
    locationNote: 'Multan',
    description:
      'Ran digital acquisition and lead-generation workflows, building firsthand grounding in funnels, lead quality, and how marketing handoffs break in sales ops.',
  },
  {
    index: '04',
    role: 'Web Development Intern',
    company: 'S3DR',
    locationNote: 'Lahore · Jun 2025',
    description:
      'Built responsive client web features with HTML, CSS, JavaScript, and team Git workflows.',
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
    title: 'Messy CRM & Manual Admin',
    subtitle: 'Duplicate leads, manual ticket chasing, or broken tool handoffs',
    promptSnippet: 'Duplicate CRM leads, manual admin handoffs, and follow-up chasing',
    relatedCaseStudyIds: ['crm-ops-suite'],
  },
  {
    id: 'research-valuation',
    title: 'Slow Research & Spreadsheet Work',
    subtitle: 'Hours lost pulling multi-site data or fixing pricing errors',
    promptSnippet: 'Slow multi-site data research, enrichment, or underwriting spreadsheets',
    relatedCaseStudyIds: ['comps-scout', 'scraper101'],
  },
  {
    id: 'team-ai',
    title: 'Unreliable Team AI',
    subtitle: 'AI drafts that ignore company SOPs or guess missing facts',
    promptSnippet:
      'Inconsistent AI outputs that need company policy lookup and clarification checks',
    relatedCaseStudyIds: ['ai-prompt-builder'],
  },
  {
    id: 'ops-visibility',
    title: 'Agency Delivery & Ops Bottlenecks',
    subtitle: 'Disconnected client systems, scattered reporting, or a build partner needed',
    promptSnippet: 'Agency operations, client workflow delivery, or automated daily reporting',
    relatedCaseStudyIds: ['crm-ops-suite', 'scraper101'],
  },
];
