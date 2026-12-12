export type SectionId =
  | 'introduction'
  | 'perspective'
  | 'capabilities'
  | 'work'
  | 'experience'
  | 'contact';

export type DiagramId =
  | 'comps-scout'
  | 'cre-data-platform'
  | 'policy-first-ai'
  | 'crm-ops';

export interface NavItem {
  id: SectionId;
  index: string;
  label: string;
  href: string;
}

export interface PerspectivePrinciple {
  number: string;
  statement: string;
  detail: string;
}

export interface CapabilityPillar {
  id: 'systems' | 'automation' | 'software';
  index: string;
  title: string;
  tagline: string;
  summary: string;
  focusAreas: string[];
  boundaryNote: string;
}

export interface ExperienceMilestone {
  id: string;
  index: string;
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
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
  statusLabel: string;
  role: string;
  metaTitle: string;
  metaDescription: string;
  problemSummary: string;
  oneLineSolution: string;
  technologies: string[];
  previewMetric: string;
  proofFigure: string;
  proofCaption: string;
  proofMode: 'error-drop' | 'checks' | 'specs';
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
  title: 'Systems & Automation Engineer',
  defaultTitle: 'Ahmed Yasin Ramzan — Systems & Automation Engineer',
  defaultDescription:
    'Ahmed Yasin Ramzan — Systems & Automation Engineer. I understand how businesses operate, identify where processes break down, and engineer solutions using automation and software.',
} as const;

export const PROFILE = {
  name: 'Ahmed Yasin Ramzan',
  shortName: 'Ahmed Yasin',
  role: 'Systems & Automation Engineer',
  positioning:
    'I engineer systems that make business operations work better.',
  narrative:
    'I understand how businesses operate, identify where processes break down, and turn operational problems into engineered solutions using automation and software.',
  email: 'ahmedyasinkamboh@gmail.com',
  linkedinUrl: 'https://linkedin.com/in/ahmedyasinramzan',
  githubUrl: 'https://github.com/AhmedYasinRamzan',
  cvPath: '/assets/aistudio/AhmedYasinCVProfessional_eff66ce5.pdf',
  cvFileName: 'Ahmed_Yasin_CV_Professional.pdf',
  locationNote: 'Based in Pakistan · Working with teams worldwide',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'perspective', index: '01', label: 'How I Engineer', href: '#perspective' },
  { id: 'work', index: '02', label: 'Selected Work', href: '#work' },
  { id: 'capabilities', index: '03', label: 'Capabilities', href: '#capabilities' },
  { id: 'experience', index: '04', label: 'Experience', href: '#experience' },
];

export const TOOLS_STRIP = [
  { code: 'N8', name: 'n8n' },
  { code: 'TS', name: 'TypeScript' },
  { code: 'RC', name: 'React' },
  { code: 'PY', name: 'Python' },
  { code: 'AP', name: 'Apify' },
  { code: 'GH', name: 'GoHighLevel' },
  { code: 'FR', name: 'Frappe' },
  { code: 'GS', name: 'Google Sheets API' },
  { code: 'WH', name: 'Webhooks & REST' },
] as const;

export const PERSPECTIVE_CONTENT = {
  eyebrow: '02 / Perspective',
  headlineLead: 'Understand',
  headlineItalic: 'before',
  headlineTrail: 'you automate.',
  lead: 'Every process has inputs, handoffs, exceptions and constraints. I understand those first, then decide what should change.',
  principles: [
    {
      number: '01',
      statement: 'Understand the operation',
      detail: 'Trace how work actually moves before deciding what needs fixing.',
    },
    {
      number: '02',
      statement: 'Solve the right problem',
      detail:
        'Choose the simplest suitable solution, whether that means redesigning a process, integrating systems or building software.',
    },
    {
      number: '03',
      statement: 'Engineer for reliability',
      detail:
        'Account for edge cases, validate the result and keep critical decisions visible to people.',
    },
  ] as PerspectivePrinciple[],
} as const;

export const CAPABILITY_PILLARS: CapabilityPillar[] = [
  {
    id: 'systems',
    index: '01',
    title: 'Systems Engineering',
    tagline: 'Understand operations. Design better systems.',
    summary:
      'I analyse processes, identify bottlenecks and define how people, data and technology should work together.',
    focusAreas: [
      'Process analysis',
      'System architecture',
      'Business process improvement',
      'Workflow design',
    ],
    boundaryNote: 'Sets boundaries before build.',
  },
  {
    id: 'automation',
    index: '02',
    title: 'Automation Engineering',
    tagline: 'Connect systems. Orchestrate reliable workflows.',
    summary:
      'I build integrations and automated pipelines that remove repetitive work while preserving control over important decisions.',
    focusAreas: [
      'Workflow orchestration',
      'API integrations',
      'CRM automation',
      'Data collection and processing',
      'Operational reporting',
    ],
    boundaryNote: 'Links tools into guarded flows.',
  },
  {
    id: 'software',
    index: '03',
    title: 'Software Development',
    tagline: 'Build the software that closes the gaps.',
    summary:
      'I develop applications, interfaces and backend logic when existing tools and integrations are not enough.',
    focusAreas: [
      'Application development',
      'Backend engineering',
      'Data processing',
      'Web technologies',
      'System integration',
    ],
    boundaryNote: 'Covers custom UI and logic.',
  },
];

export const EXPERIENCE_MILESTONES: ExperienceMilestone[] = [
  {
    id: 'emlak-realty',
    index: '04',
    company: 'Emlak Realty',
    role: 'IT & Systems Automation (following Social Media / SEO Internship)',
    period: 'Sept 2026 – Nov 2026',
    location: 'Remote · US',
    featured: true,
    summary:
      'Joined in Social Media and SEO before transitioning into IT and Systems Automation. Independently analysed operational problems and engineered workflows, data systems and internal tools.',
  },
  {
    id: 'zen-digitizing',
    index: '03',
    company: 'Zen Digitizing',
    role: 'Digital Marketing & Lead Generation',
    period: 'Apr 2026',
    location: 'Remote · Multan',
    summary:
      'Worked across digital acquisition and lead generation, gaining practical exposure to lead quality, sales handoffs and marketing operations.',
  },
  {
    id: 'dyes-and-threads',
    index: '02',
    company: 'Dyes & Threads',
    role: 'Founder · Business Operations',
    period: 'Jan 2026 – Apr 2026',
    location: 'Pakistan · dyesandthreads.pk',
    summary:
      'Founded and operated an online hand-printed cotton bedding brand, managing positioning, pricing and sales channels.',
  },
  {
    id: 's3dr',
    index: '01',
    company: 'S3DR',
    role: 'Web Development Intern',
    period: 'Jun 2025 – Aug 2025',
    location: 'Lahore',
    summary:
      'Built responsive web features using HTML, CSS and JavaScript while working with team-based Git workflows.',
  },
];

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: 'comps-scout',
    slug: 'comps-scout',
    index: '01',
    diagramId: 'comps-scout',
    title: 'Comps Scout',
    category: 'Property Valuation & Decision Support',
    statusLabel: 'Built · 142-sale benchmark',
    role: 'Independently analysed, designed, built & benchmarked',
    metaTitle: 'Comps Scout — Systems Case Study · Ahmed Yasin Ramzan',
    metaDescription:
      '37-node property underwriting workflow combining four data sources, statistical guardrails, and mandatory human analyst approval.',
    problemSummary:
      'Property valuation required analysts to manually combine listing and public-record data across four sources, creating inconsistent comparable selection and pricing errors.',
    oneLineSolution:
      'A 37-node underwriting pipeline that collects property data, applies statistical guardrails and requires analyst approval before release.',
    technologies: ['n8n', 'Google Sheets API', 'Realtor / Zillow / Redfin', 'NY State Tax Records'],
    previewMetric: '12.3% → 5.6% benchmark valuation error · 142 historical closed sales',
    proofFigure: '12.3% → 5.6%',
    proofCaption: 'benchmark valuation error across 142 closed sales',
    proofMode: 'error-drop',
    narrative: {
      introduction:
        'Comps Scout is a property valuation and underwriting workflow built to replace manual multi-portal spreadsheet research. It automates comparable-sales collection and statistical checks while holding every valuation for analyst approval.',
      businessContext:
        'Reliable acquisition pricing depends on pairing current listing data with public tax records. When analysts assemble comparables by hand across separate sites, turnaround slows and inconsistent spreadsheet formulas introduce silent pricing drift.',
      problem:
        'Baseline valuation across Realtor, Zillow, Redfin and New York State tax records showed a 12.3% average error rate driven by inconsistent comparable selection, unadjusted lot-size outliers and copy-paste mistakes.',
      analysisAndApproach:
        'Reviewing 142 historical closed sales separated repeatable data and math errors from genuine property nuance. I automated multi-source intake and deterministic outlier rules, while keeping atypical parcels and final pricing release strictly human-approved.',
      architectureSummary:
        'A 37-node n8n workflow ingesting four property and public-record sources into structured Google Sheets, applying statistical guardrails, and halting at a mandatory Wait + Human Approval checkpoint.',
      architectureHighlights: [
        'Pulls Realtor, Zillow, Redfin and New York State tax records into normalized Google Sheets tables.',
        'Applies deterministic valuation rules: minimum 3 comparable properties, ±10% lot-size adjustment cap and Q1–Q3 median banding.',
        'Halts downstream release at a mandatory Wait + Human Approval gate until an analyst signs off.',
      ],
      engineeringImplementation: [
        'Normalized heterogeneous field schemas across the four listing and tax sources so comparable records align consistently.',
        'Encoded the 3-comp minimum, ±10% adjustment ceiling and quartile banding inside workflow logic rather than editable spreadsheet cells.',
        'Structured flagged edge cases at the approval stop so analysts review exceptions directly before releasing final underwriting sheets.',
      ],
      technicalDecisions: [
        {
          decision: 'Mandatory human approval gate instead of automatic dispatch',
          rationale:
            'Unusual parcels and local market context carry direct financial risk; stopping before release prevents unreviewed numbers from leaving the workflow.',
        },
        {
          decision: 'Fixed Q1–Q3 median banding and ±10% lot-size caps',
          rationale:
            'Bounding extreme comparables prevented single outlier sales from distorting underwriting estimates.',
        },
      ],
      validationAndTesting: {
        summary:
          'Evaluated against 142 historical closed sales and verified with an automated test suite covering guardrail math and boundary conditions.',
        checks: [
          { label: 'Historical Benchmark', value: '142 closed sales', qualification: 'Benchmark validation dataset' },
          { label: 'Valuation Error', value: '12.3% → 5.6%', qualification: 'Measured on historical benchmark' },
          { label: 'Automated Tests', value: '19 / 19 passing' },
          { label: 'Workflow Scale', value: '37 n8n nodes' },
        ],
      },
      resultsAndEvidence: {
        summary:
          'Replaced manual four-portal spreadsheet assembly with a reproducible underwriting pipeline that cut benchmark valuation error by more than half while preserving 100% analyst control over release.',
        scopeNote:
          'Qualification: The 12.3% → 5.6% error reduction is a historical benchmark validation result across 142 closed sales, not an audited live-production financial outcome.',
        evidenceItems: [
          'Deterministic rules eliminated ad-hoc formula drift across comparable calculations.',
          'Mandatory approval gate prevented unreviewed valuations from dispatching downstream.',
        ],
      },
    },
  },
  {
    id: 'cre-data-platform',
    slug: 'commercial-real-estate-data-platform',
    index: '02',
    diagramId: 'cre-data-platform',
    title: 'Commercial Real Estate Data Platform',
    category: 'Commercial Real Estate Data Collection & Enrichment',
    statusLabel: 'Built · 37-node pipeline',
    role: 'Independently architected, built & tested',
    metaTitle: 'Commercial Real Estate Data Platform — Systems Case Study · Ahmed Yasin Ramzan',
    metaDescription:
      'Self-serve React and TypeScript commercial property search portal backed by a 37-node asynchronous n8n and Apify enrichment pipeline.',
    problemSummary:
      'Important commercial property specifications were hidden in listing descriptions, causing viable deals to be missed by conventional search filters.',
    oneLineSolution:
      'A self-serve React and TypeScript portal backed by asynchronous n8n and Apify enrichment, full-page parsing and USPS address deduplication.',
    technologies: ['React', 'TypeScript', 'n8n', 'Apify', 'USPS Deduplication', 'Google Sheets'],
    previewMetric: 'Self-serve search · Async enrichment · Address deduplication',
    proofFigure: '37 nodes',
    proofCaption: 'async n8n backend · React/TS portal · USPS dedup',
    proofMode: 'specs',
    narrative: {
      introduction:
        'The Commercial Real Estate Data Platform is a self-serve search portal and asynchronous enrichment pipeline built for commercial deal sourcing. It recovers property details buried inside free-text descriptions and exports clean, deduplicated spreadsheets.',
      businessContext:
        'Commercial real estate analysts rely on timely listing discovery, but brokerage portals frequently leave structured fields blank on search preview cards and place key specifications only in narrative descriptions.',
      problem:
        'Conventional search filters silently excluded qualified properties with incomplete preview cards, while synchronous scraping runs timed out on larger queries and exported duplicate listings across overlapping sources.',
      analysisAndApproach:
        'Auditing missed listings confirmed that filtering had to happen after full detail-page extraction, not before. I decoupled search submission from background collection, automated parsing and deduplication, and kept deal qualification and broker outreach human-led.',
      architectureSummary:
        'A React and TypeScript self-serve interface connected via polling webhooks to a 37-node asynchronous n8n backend running parallel Apify actors, n8n Data Tables state tracking, regex description parsing, USPS deduplication and Google Sheets export.',
      architectureHighlights: [
        'React and TypeScript portal lets analysts configure searches and track live job progress without engineering support.',
        'n8n Data Tables and polling webhooks coordinate parallel Apify actors asynchronously without request timeouts.',
        'Full detail-page enrichment and regex extraction run prior to filtering so hidden specifications are recovered.',
        'USPS address normalization collapses duplicate multi-listing rows before exporting to Google Sheets.',
      ],
      engineeringImplementation: [
        'Built typed search-parameter dispatch and asynchronous status polling in the React + TypeScript frontend.',
        'Tracked concurrent actor runs and completion states inside n8n Data Tables to handle partial delays cleanly.',
        'Wrote regex extraction patterns to pull unstructured property attributes out of full listing body text.',
        'Standardized raw listing addresses through USPS matching prior to deduplication and sheet writes.',
      ],
      technicalDecisions: [
        {
          decision: 'Enrich full detail pages before applying deal filters',
          rationale:
            'Filtering on incomplete preview cards dropped qualified properties whenever brokers omitted structured metadata.',
        },
        {
          decision: 'Asynchronous job dispatch with polling webhooks over synchronous requests',
          rationale:
            'Multi-page extraction exceeds standard HTTP timeouts; async polling keeps the operator interface reliable during long runs.',
        },
      ],
      validationAndTesting: {
        summary:
          'Tested across concurrent extraction runs covering timeout resilience, missing preview-card fields and duplicate multi-listing addresses.',
        checks: [
          { label: 'Backend Pipeline', value: '37 n8n nodes' },
          { label: 'Execution Model', value: 'Async + polling webhooks' },
          { label: 'Deduplication', value: 'USPS address matching' },
          { label: 'Operator Portal', value: 'React + TypeScript' },
        ],
      },
      resultsAndEvidence: {
        summary:
          'Delivered a self-serve data platform that recovers hidden listing attributes and produces duplicate-free deal sheets ready for human qualification.',
        scopeNote:
          'Qualification: Evidence reflects verified architectural and functional testing of the platform; no unverified time-saved percentage or revenue figure is claimed.',
        evidenceItems: [
          'Eliminated synchronous timeout failures through asynchronous state tracking and polling.',
          'Recovered property attributes omitted from preview cards prior to spreadsheet export.',
        ],
      },
    },
  },
  {
    id: 'policy-first-ai',
    slug: 'policy-first-ai-assistant',
    index: '03',
    diagramId: 'policy-first-ai',
    title: 'Policy-First AI Assistant',
    category: 'Document Intelligence & AI Reliability',
    statusLabel: 'Built · 18/18 E2E checks',
    role: 'Independently designed, engineered & verified',
    metaTitle: 'Policy-First AI Assistant — Systems Case Study · Ahmed Yasin Ramzan',
    metaDescription:
      '13-node n8n RAG pipeline enforcing mandatory policy retrieval, clarification gating, and structured JSON/XML validation.',
    problemSummary:
      'AI-generated operational drafts could overlook internal policies or fill missing information with unsupported assumptions.',
    oneLineSolution:
      'A document-backed RAG pipeline enforcing policy retrieval, clarification gates and structured JSON/XML validation.',
    technologies: ['n8n', 'RAG / Vector KB', 'JSON/XML Validation', 'ChatGPT · Gemini · Claude'],
    previewMetric: '13-node architecture · 9/9 code checks · 18/18 E2E checks',
    proofFigure: '18 / 18',
    proofCaption: 'end-to-end checks passing · 9/9 code checks',
    proofMode: 'checks',
    narrative: {
      introduction:
        'The Policy-First AI Assistant is a retrieval-backed workflow engineered for operational reliability. It grounds generation in internal documentation and stops to ask clarifying questions whenever required context is missing.',
      businessContext:
        'When teams paste partial notes into general-purpose AI tools without referencing internal SOPs, the model produces plausible drafts that can quietly contradict company rules.',
      problem:
        'Ad-hoc prompting required manual copy-pasting of internal files and allowed one-shot completions to invent missing operational parameters rather than flagging incomplete inputs.',
      analysisAndApproach:
        'Reviewing prompt failures showed the gap was workflow control, not model capability. I made policy retrieval mandatory, turned missing context into an explicit branch condition, and kept final human review and approval in the loop.',
      architectureSummary:
        'A 13-node n8n RAG pipeline ingesting PDF, CSV, TXT and Markdown documents, enforcing mandatory retrieval, branching through a needs_info clarification gate (1–3 targeted questions) and validating JSON/XML outputs for ChatGPT, Gemini and Claude.',
      architectureHighlights: [
        'Ingests internal PDF, CSV, TXT and Markdown documentation into a domain-agnostic vector knowledge base.',
        'Executes mandatory policy lookup before any generation node can run.',
        'Routes incomplete requests through a needs_info clarification gate asking 1–3 targeted questions.',
        'Validates structured JSON/XML prompt outputs compatible with ChatGPT, Gemini and Claude.',
      ],
      engineeringImplementation: [
        'Separated document ingestion, mandatory retrieval, completeness gating and schema validation into deterministic stages across 13 nodes.',
        'Implemented code-node validation logic to reject malformed JSON/XML outputs before handoff.',
        'Structured clarification prompts to collect only missing operational parameters rather than restarting the request.',
      ],
      technicalDecisions: [
        {
          decision: 'Clarification gate (1–3 questions) instead of best-effort completion',
          rationale:
            'A fluent guess that violates internal policy is harder to catch than an explicit pause that collects missing facts.',
        },
        {
          decision: 'Model-agnostic structured JSON/XML outputs',
          rationale:
            'Keeping validated outputs portable across ChatGPT, Gemini and Claude avoids single-vendor lock-in.',
        },
      ],
      validationAndTesting: {
        summary:
          'Verified every code node, retrieval path, clarification branch and output schema through automated checks.',
        checks: [
          { label: 'Code-Node Checks', value: '9 / 9 passing' },
          { label: 'End-to-End Checks', value: '18 / 18 passing' },
          { label: 'Workflow Architecture', value: '13 n8n nodes' },
          { label: 'Guesswork Guardrail', value: 'needs_info gate' },
        ],
      },
      resultsAndEvidence: {
        summary:
          'Confirmed reliable policy grounding, deterministic clarification branching on thin inputs, and valid structured output formatting while preserving human sign-off.',
        scopeNote:
          'Qualification: Evidence is based on automated code-node and end-to-end verification checks; no unverified enterprise adoption metric is claimed.',
        evidenceItems: [
          'Blocked ungrounded one-shot generation whenever supporting context was incomplete.',
          'Kept final tone, commercial intent and approval under human operator control.',
        ],
      },
    },
  },
  {
    id: 'crm-ops-suite',
    slug: 'crm-and-internal-operations-suite',
    index: '04',
    diagramId: 'crm-ops',
    title: 'CRM & Internal Operations Suite',
    category: 'Business Process Automation',
    statusLabel: 'Independently built workflows · Helpdesk prototype tested',
    role: 'Independently analysed, designed, built, implemented & tested',
    metaTitle: 'CRM & Internal Operations Suite — Systems Case Study · Ahmed Yasin Ramzan',
    metaDescription:
      'Independently engineered lead routing, GoHighLevel webhook deduplication, reminder workflows, and a tested Frappe Helpdesk prototype.',
    problemSummary:
      'Disconnected lead sources, duplicate CRM records, inconsistent reminders and fragmented internal reporting created avoidable operational work.',
    oneLineSolution:
      'Independently engineered lead-routing, CRM deduplication and reminder workflows, alongside a completed and tested Frappe Helpdesk prototype.',
    technologies: ['n8n', 'GoHighLevel', 'Frappe Helpdesk & Insights', 'Zillow / Outscraper', 'Webhooks'],
    previewMetric: 'Completed CRM workflows · Tested Helpdesk prototype',
    proofFigure: '0 dupes',
    proofCaption: 'idempotent GHL hooks · tested Helpdesk prototype',
    proofMode: 'specs',
    narrative: {
      introduction:
        'The CRM & Internal Operations Suite combines independently built lead-handling, GoHighLevel middleware and reminder workflows with a completed, tested Frappe Helpdesk ticketing and reporting prototype.',
      businessContext:
        'When lead sources, CRM stages, scheduling reminders and internal requests run in separate tools without shared rules, staff spend hours cleaning duplicates and chasing updates manually.',
      problem:
        'Unchecked webhooks created duplicate GoHighLevel leads, Zillow rental and Outscraper leads required manual entry, meeting versus showing reminders were inconsistent, and leadership lacked structured daily operational summaries.',
      analysisAndApproach:
        'I independently audited the daily administrative bottlenecks and drew a clear scope boundary: normalize leads, block duplicates, automate reminders and structure reporting in the background, while keeping client conversations and negotiations 100% human-led.',
      architectureSummary:
        'An n8n middleware layer connecting Zillow rental and Outscraper lead pipelines into deduplicated GoHighLevel webhooks and branched meeting/showing reminders, paired with a tested Frappe Helpdesk & Insights ticketing and daily reporting prototype.',
      architectureHighlights: [
        'Integrates Zillow rental lead collection and Outscraper prospecting into GoHighLevel via n8n middleware.',
        'Enforces deterministic webhook deduplication before contacts enter CRM stages.',
        'Branches automated reminders separately for client meetings versus property showings.',
        'Configures Frappe Helpdesk & Insights for internal ticketing and daily management digests (completed, tested prototype).',
      ],
      engineeringImplementation: [
        'Implemented idempotent webhook checks in n8n middleware so repeated lead events do not create duplicate GoHighLevel records or duplicate reminders.',
        'Mapped separate calendar and notification triggers for meeting reminders versus showing reminders.',
        'Built and tested ticket intake, assignment and daily digest reporting inside the Frappe Helpdesk & Insights prototype.',
      ],
      technicalDecisions: [
        {
          decision: 'Deduplicate at the webhook middleware layer rather than via periodic CRM cleanup',
          rationale:
            'Stopping duplicates before insertion prevents downstream reminder workflows from firing twice on the same contact.',
        },
        {
          decision: 'Keep client outreach and negotiations outside automation',
          rationale:
            'Confining automation to administrative hygiene protects high-trust client relationships.',
        },
      ],
      validationAndTesting: {
        summary:
          'Tested webhook duplicate-event protection, GoHighLevel lead routing, meeting vs. showing reminder branching, and end-to-end ticketing/digest flows in the Frappe Helpdesk prototype.',
        checks: [
          { label: 'CRM & Lead Workflows', value: 'Completed & tested', qualification: 'Zillow/Outscraper + GHL deduplication & reminders' },
          { label: 'Frappe Helpdesk', value: 'Completed & tested prototype', qualification: 'Not a live production deployment' },
          { label: 'Ownership', value: 'Independent end-to-end' },
        ],
      },
      resultsAndEvidence: {
        summary:
          'Delivered completed, tested workflows for lead integration, webhook deduplication and reminder routing, alongside a verified Frappe Helpdesk ticketing and daily reporting prototype.',
        scopeNote:
          'Status distinction: The CRM lead-routing, deduplication and reminder workflows were completed and tested implementations; the Frappe Helpdesk & Insights system was a completed and tested prototype, not a fully deployed production rollout.',
        evidenceItems: [
          'Confirmed idempotent GoHighLevel webhook handling under duplicate lead payloads.',
          'Confirmed distinct routing behavior for meeting reminders versus showing reminders.',
          'Verified ticket lifecycle and daily management digest generation in the Frappe Helpdesk prototype.',
        ],
      },
    },
  },
];

export const CLOSING_CONTENT = {
  eyebrow: '06 / What now',
  headlineLead: 'Have a system worth',
  headlineItalic: 'improving?',
  subheadline: "Let's engineer something better.",
  note: "Tell me what is slowing your operation down. Let's work out what should change.",
} as const;
