export interface ProblemEntry {
  id: string;
  problem: string;
  symptom: string;
  built: string;
  projectId: string;
  projectLabel: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  subtitle: string;
  metaTitle: string;
  metaDescription: string;
  problem: string;
  processGap: string;
  whatIBuilt: string;
  toolsUsed: string[];
  result: string;
  linkLabel?: string;
  linkUrl?: string;
  linkPlaceholder?: string;
}

export interface ExperienceEntry {
  role: string;
  company: string;
  period: string;
  location?: string;
  details: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export const SITE_META = {
  name: 'Ahmed Yasin Ramzan',
  tagline: 'Better Processes. Better Business.',
  defaultTitle: 'Ahmed Yasin Ramzan — Better Processes. Better Business.',
  defaultDescription:
    'Portfolio of Ahmed Yasin Ramzan, a software engineer, business analyst, and AI/automation systems builder. Better Processes. Better Business.',
} as const;

export const HERO_CONTENT = {
  tagline: 'Better Processes. Better Business.',
  headline:
    'I find where your business is stuck, then build the system that gets it moving.',
  subheadline:
    "I'm Ahmed Yasin Ramzan, a software engineer and business analyst. I map how your business actually works, then build the n8n, CRM and Python automations that remove the repetitive work.",
  primaryCta: 'See how I solve problems',
  secondaryCta: 'Start a conversation',
} as const;

export const NAV_LINKS = [
  { label: 'Problems', href: '#problems' },
  { label: 'How I work', href: '#how-i-work' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'About', href: '#about' },
  { label: 'FAQ', href: '#faq' },
] as const;

export const PROBLEMS_I_SOLVE: ProblemEntry[] = [
  {
    id: 'scattered-leads',
    problem: 'Leads scattered across platforms',
    symptom:
      'Listings and contacts copied by hand from several sites into spreadsheets.',
    built:
      'Multi-platform data collection with Apify and Outscraper, routed into GoHighLevel CRM through n8n.',
    projectId: 'real-estate-crm',
    projectLabel: 'Real Estate Lead Collection & CRM Routing',
  },
  {
    id: 'leads-going-cold',
    problem: 'Leads going cold',
    symptom: 'No clear owner or follow-up for new leads.',
    built: 'CRM lead-routing and meeting-notification workflows.',
    projectId: 'real-estate-crm',
    projectLabel: 'Real Estate Lead Collection & CRM Routing',
  },
  {
    id: 'messy-raw-data',
    problem: 'Messy raw data',
    symptom: 'Hundreds of files and chat exports sorted by hand.',
    built:
      'A Python pipeline that parsed WhatsApp logs, resolved inconsistent student names and sorted hundreds of photos into per-student folders with no manual steps.',
    projectId: 'whatsapp-media-pipeline',
    projectLabel: 'Automated WhatsApp Log & Media Sorting Pipeline',
  },
  {
    id: 'buried-group-info',
    problem: 'Important information buried in group chats',
    symptom: 'Deadlines missed because they are lost in message noise.',
    built:
      'My Uni Groups, an Android app that extracts deadlines and tasks from selected group notifications.',
    projectId: 'my-uni-groups',
    projectLabel: 'My Uni Groups',
  },
  {
    id: 'no-plan-visibility',
    problem: 'Work with no plan or visibility',
    symptom: 'Leadership cannot see what is being done or when.',
    built:
      'A 16-week Cold Calling Agent Gantt chart and an executive work report.',
    projectId: 'real-estate-crm',
    projectLabel: 'Real Estate Lead Collection & CRM Routing',
  },
];

export const HOW_I_WORK = {
  intro:
    'Automation on a broken process just makes the mess faster. So I start by understanding the business.',
  steps: [
    {
      number: '01',
      title: 'Listen and map the current process',
      description:
        'Map each step, handoff, tool and exception, including unofficial workarounds.',
    },
    {
      number: '02',
      title: 'Find the bottleneck',
      description:
        'Measure how long each step takes and where work stops, repeats or gets dropped.',
    },
    {
      number: '03',
      title: 'Fix the process first',
      description:
        'Remove duplicate steps, unclear ownership and unnecessary handoffs, then design the improved process.',
    },
    {
      number: '04',
      title: 'Choose what is worth automating',
      description:
        'Rank opportunities by time saved against effort and pick the right tool (n8n, a CRM workflow, a Python script or a small app).',
    },
    {
      number: '05',
      title: 'Build a small pilot',
      description:
        'Start with one workflow that proves the value, then expand.',
    },
    {
      number: '06',
      title: 'Measure and hand over',
      description:
        'Compare against the starting baseline, document the system and report in plain language.',
    },
  ] as ProcessStep[],
  clientQuestions: [
    'What takes the most time each week?',
    'Where do things get lost or delayed?',
    'Who touches this work, and in which tools?',
    'What happens when something goes wrong?',
    'How will we know it worked?',
  ],
  deliverables: [
    'A before-and-after process map',
    'A prioritized list of what to automate',
    'A working workflow',
    'Documentation',
    'A short report',
  ],
} as const;

export const AUTOMATION_AREAS = [
  {
    title: 'Lead capture and CRM routing',
    description:
      'Collecting incoming leads from multiple sources, assigning clear ownership, and triggering timely follow-up inside your CRM.',
  },
  {
    title: 'Data scraping and cleanup',
    description:
      'Pulling structured records from external platforms, cleaning inconsistent fields, and delivering usable data without manual copy-paste.',
  },
  {
    title: 'Notifications and reminders',
    description:
      'Meeting-notification workflows and targeted alerts so deadlines and scheduled calls do not get missed.',
  },
  {
    title: 'Reporting',
    description:
      'Clear project timelines, Gantt plans, and executive work reports that give leadership visibility into progress.',
  },
  {
    title: 'File and media organization',
    description:
      'Automated pipelines that parse raw exports, match naming variations, and sort large batches of files and photos into clean folder structures.',
  },
] as const;

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'whatsapp-media-pipeline',
    title: 'Automated WhatsApp Log & Media Sorting Pipeline',
    subtitle: 'Freelance · Sept – Oct 2026',
    metaTitle:
      'Automated WhatsApp Log & Media Sorting Pipeline — Ahmed Yasin Ramzan',
    metaDescription:
      'A fully automated Python pipeline that parsed WhatsApp chat logs, resolved inconsistent student names, and sorted hundreds of photos into per-student folders.',
    problem:
      'A 23-student digital portfolio project had raw exported WhatsApp chat logs and hundreds of unsorted activity photos.',
    processGap:
      'Sorting chat exports and matching photos to inconsistent student name variations by hand created repetitive manual work and high risk of misfiled files.',
    whatIBuilt:
      'A fully automated Python pipeline with zero manual steps that parses the chat logs, resolves inconsistent student name variations using pattern matching, and routes the photos into a folder for each student.',
    toolsUsed: ['Python'],
    result: '[Result to add]',
    linkPlaceholder: '[Source code or demo link to add]',
  },
  {
    id: 'real-estate-crm',
    title: 'Real Estate Lead Collection & CRM Routing',
    subtitle: 'Emlak Realty',
    metaTitle:
      'Real Estate Lead Collection & CRM Routing — Ahmed Yasin Ramzan',
    metaDescription:
      'Multi-platform data collection, GoHighLevel CRM lead-routing workflows, meeting notifications, Gantt planning, and executive reporting built at Emlak Realty.',
    problem:
      'Listings and contacts were scattered across multiple platforms, new leads needed clear routing and follow-up, and leadership needed visibility into ongoing work and timelines.',
    processGap:
      'Manual copying from separate listing sites into spreadsheets slowed lead intake, while disconnected follow-ups and informal tracking left leads going cold and work unmapped.',
    whatIBuilt:
      'Multi-platform data collection and lead-routing workflows using n8n, Apify, Outscraper and GoHighLevel, along with link-in-bio setups, meeting-notification workflows, a 16-week Cold Calling Agent Gantt chart, and an executive work report.',
    toolsUsed: ['n8n', 'Apify', 'Outscraper', 'GoHighLevel'],
    result: '[Result to add]',
    linkPlaceholder: '[Project link or workflow screenshots to add]',
  },
  {
    id: 'my-uni-groups',
    title: 'My Uni Groups',
    subtitle: 'Native Android App',
    metaTitle: 'My Uni Groups (Android App) — Ahmed Yasin Ramzan',
    metaDescription:
      'Native Android app built with Kotlin, Jetpack Compose and Room that extracts deadlines and tasks from selected university WhatsApp group notifications.',
    problem:
      'Important university deadlines and tasks get buried inside noisy group chats and are easily missed.',
    processGap:
      'Students had to manually scroll through long group chat threads to spot assignment dates and track what was due.',
    whatIBuilt:
      'A native Android app that reads WhatsApp notifications from selected university groups and extracts deadlines and tasks into a structured task list.',
    toolsUsed: ['Kotlin', 'Jetpack Compose', 'Room'],
    result: '[Result to add]',
    linkLabel: 'View source code on GitHub',
    linkUrl: 'https://github.com/AhmedYasinRamzan/cant-decide-now',
  },
  {
    id: 'dyes-and-threads',
    title: 'Dyes & Threads',
    subtitle: 'Online Handmade Bedding Brand',
    metaTitle: 'Dyes & Threads (dyesandthreads.pk) — Ahmed Yasin Ramzan',
    metaDescription:
      'Online handmade bedding brand selling hand-printed cotton textiles: sales channels, pricing, and positioning.',
    problem:
      'Bringing hand-printed cotton bedding to online buyers required clear positioning, structured pricing, and organized sales channels.',
    processGap:
      '[Process gap details to add]',
    whatIBuilt:
      'Built and operated an online handmade bedding brand selling hand-printed cotton textiles, covering sales channels, pricing, and brand positioning.',
    toolsUsed: ['Sales channels', 'Pricing', 'Positioning'],
    result: '[Result to add]',
    linkLabel: 'Visit dyesandthreads.pk',
    linkUrl: 'https://dyesandthreads.pk',
  },
];

export const EXPERIENCE_LIST: ExperienceEntry[] = [
  {
    role: 'IT Intern',
    company: 'Emlak Realty',
    period: 'Oct 2026 – Present',
    details:
      'Started as a Social Media Intern (Sept 3 – Sept 30, 2026), then moved into the IT Department under an automation lead. Builds multi-platform real estate data collection and CRM lead-routing workflows using n8n, Apify, Outscraper and GoHighLevel. Work includes link-in-bio setups, meeting-notification architectures, a 16-week Cold Calling Agent Gantt chart and an executive work report.',
  },
  {
    role: 'Digital Marketing & Lead Generation',
    company: 'Zen Digitizing',
    location: 'Remote',
    period: 'From Apr 2026',
    details:
      'Lead generation, custom embroidery digitizing showcases and promotional materials.',
  },
  {
    role: 'Founder',
    company: 'Dyes & Threads',
    period: 'Jan 2026 – Apr 2026',
    details:
      'Handmade bedding business selling hand-printed cotton textiles (dyesandthreads.pk), managing sales channels, pricing and positioning.',
  },
  {
    role: 'Web Development Intern',
    company: 'S3DR',
    location: 'Lahore',
    period: 'Jun 2025 – Aug 2025',
    details: 'Internship at a three-person startup software house.',
  },
];

export const ABOUT_CONTENT = {
  heading: 'Software engineering paired with business analysis.',
  paragraphs: [
    'I am Ahmed Yasin Ramzan, a software engineer, business analyst, and AI/automation systems builder. My work sits at the intersection of understanding how a business operates and writing the software that removes repetitive manual effort.',
    'Having worked across web development, running an online brand, digital lead generation, and building IT automation systems, I approach every problem from the business side first: map what is happening today, fix the process gaps, and then build the right automation—whether that is an n8n and CRM workflow, a Python pipeline, or a dedicated app.',
  ],
} as const;

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Automation & Integration',
    items: ['n8n', 'Apify', 'Outscraper', 'GoHighLevel'],
  },
  {
    category: 'Programming & Web Development',
    items: ['Python', 'Kotlin', 'Jetpack Compose', 'Room', 'Web development'],
  },
  {
    category: 'Business Analysis & CRM',
    items: ['Process mapping', 'Workflow design', 'CRM routing', 'Reporting'],
  },
  {
    category: 'Data & Scraping',
    items: [
      'Multi-platform data collection',
      'Log parsing & pattern matching',
      'Data cleanup & sorting pipelines',
    ],
  },
  {
    category: 'Marketing & Lead Generation',
    items: [
      'Lead generation',
      'Sales channels & positioning',
      'Promotional showcases',
    ],
  },
];

export const FAQ_ITEMS: FaqEntry[] = [
  {
    question: 'What do you need from me?',
    answer: '[Answer to add]',
  },
  {
    question: 'How long does a first workflow take?',
    answer: '[Answer to add]',
  },
  {
    question: 'What tools do you work with?',
    answer: '[Answer to add]',
  },
];

export const CONTACT_PLACEHOLDERS = {
  emailLabel: '[Email to add]',
  linkedinLabel: '[LinkedIn URL to add]',
  githubLabel: '[GitHub URL to add]',
  resumeLabel: '[Download resume — placeholder file]',
} as const;
