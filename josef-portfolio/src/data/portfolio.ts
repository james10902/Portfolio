// Portfolio data for Josef S. Muronga

export interface PersonalInfo {
  name: string
  firstName: string
  lastName: string
  initials: string
  title: string
  titles: string[]
  location: string
  email: string
  github: string
  linkedin: string
  phone: string
  bio: string
  shortBio: string
  resumeUrl: string
  availableForWork: boolean
}

export interface Skill {
  name: string
  category: SkillCategory
  description: string
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert'
}

export type SkillCategory =
  | 'Languages'
  | 'Frontend'
  | 'Backend & Cloud'
  | 'Automation & AI'
  | 'Systems & Infrastructure'
  | 'Methodologies'

export interface Project {
  id: string
  title: string
  shortTitle: string
  description: string
  bullets: string[]
  tech: string[]
  category: ProjectCategory
  githubUrl?: string
  liveUrl?: string
  imageUrl?: string
  featured: boolean
  year: string
}

export type ProjectCategory = 'fullstack' | 'automation' | 'systems' | 'data'

export interface ExperienceEntry {
  id: string
  role: string
  company: string
  companyFull: string
  location: string
  startDate: string
  endDate: string
  current: boolean
  bullets: string[]
  tags: string[]
}

export const personalInfo: PersonalInfo = {
  name: 'Josef S. Muronga',
  firstName: 'Josef',
  lastName: 'Muronga',
  initials: 'JSM',
  title: 'Full-Stack Developer & Automation Engineer',
  titles: [
    'Full-Stack Developer',
    'Automation Engineer',
    'Systems Architect',
    'IT Infrastructure Specialist',
  ],
  location: 'Windhoek, Namibia',
  email: 'josefmuronga0@gmail.com',
  github: 'https://github.com/james10902',
  linkedin: 'https://www.linkedin.com/in/josef-muronga',
  phone: '+264 81 476 8349',
  bio: "I'm Josef S. Muronga — a Full-Stack Developer, Automation Engineer, and Computing student at the University of Namibia, where I'm completing my Bachelor of Science in Computing. My approach to software is rooted in one principle: every system should be as efficient as it is elegant.\n\nI engineered a custom J.A.R.V.I.S. AI Assistant, an advanced automation system optimized for intelligent task management, context parsing, and deep hardware diagnostic auditing. This system serves as a live demonstration of my capabilities in script-driven automation, low-level performance tuning, and natural language processing pipelines. This hands-on experience with system-level control heavily influences how I write code: I don't just build UI features, I architect automated systems that perform flawlessly under pressure.\n\nOn the development side, I've shipped production React applications backed by Supabase and PostgreSQL, engineered Python-driven AI agents, and built data intelligence dashboards that turn raw business data into actionable insight. I lead teams, manage project lifecycles, and communicate technical complexity to non-technical stakeholders with clarity.\n\nI code anywhere ideas strike — and I build things that last.",
  shortBio: 'Full-Stack Developer, Automation Engineer, and Computing student at UNAM. Engineer of J.A.R.V.I.S. AI Assistant.',
  resumeUrl: '/api/resume',
  availableForWork: true,
}

export const skillCategories: SkillCategory[] = [
  'Languages',
  'Frontend',
  'Backend & Cloud',
  'Automation & AI',
  'Systems & Infrastructure',
  'Methodologies',
]

export const skills: Skill[] = [
  // Languages
  { name: 'TypeScript', category: 'Languages', description: 'Strongly-typed JavaScript for scalable, maintainable codebases.', level: 'advanced' },
  { name: 'JavaScript', category: 'Languages', description: 'Core language for web development, async patterns, and Node.js.', level: 'expert' },
  { name: 'Python', category: 'Languages', description: 'Primary language for automation, AI agents, data pipelines, and scripting.', level: 'advanced' },
  { name: 'SQL', category: 'Languages', description: 'Relational query language for PostgreSQL, data modeling, and ETL pipelines.', level: 'advanced' },
  { name: 'HTML5', category: 'Languages', description: 'Semantic markup for accessible, SEO-optimized web structures.', level: 'expert' },
  { name: 'CSS3', category: 'Languages', description: 'Advanced styling including animations, Grid, Flexbox, and custom properties.', level: 'expert' },
  { name: 'Bash', category: 'Languages', description: 'Shell scripting for system automation, deployment, and OS configuration.', level: 'intermediate' },
  // Frontend
  { name: 'React', category: 'Frontend', description: 'Component-based UI library for building dynamic, stateful web applications.', level: 'advanced' },
  { name: 'Next.js', category: 'Frontend', description: 'Full-stack React framework with SSR, SSG, and App Router architecture.', level: 'advanced' },
  { name: 'Tailwind CSS', category: 'Frontend', description: 'Utility-first CSS framework for rapid, consistent UI development.', level: 'expert' },
  { name: 'Framer Motion', category: 'Frontend', description: 'Production-ready animation library for React with spring physics.', level: 'intermediate' },
  { name: 'Vite', category: 'Frontend', description: 'Next-generation frontend build tool with lightning-fast HMR.', level: 'intermediate' },
  // Backend & Cloud
  { name: 'Supabase', category: 'Backend & Cloud', description: 'Open-source Firebase alternative with PostgreSQL, Auth, and real-time APIs.', level: 'advanced' },
  { name: 'PostgreSQL', category: 'Backend & Cloud', description: 'Advanced relational database for complex queries and data integrity.', level: 'advanced' },
  { name: 'Node.js', category: 'Backend & Cloud', description: 'JavaScript runtime for building scalable server-side applications and APIs.', level: 'intermediate' },
  { name: 'Netlify', category: 'Backend & Cloud', description: 'CDN-powered deployment platform for JAMstack and serverless applications.', level: 'advanced' },
  { name: 'REST APIs', category: 'Backend & Cloud', description: 'Design and consumption of RESTful services with proper HTTP semantics.', level: 'advanced' },
  // Automation & AI
  { name: 'Python Automation', category: 'Automation & AI', description: 'Scripting complex multi-step task pipelines with robust error handling.', level: 'advanced' },
  { name: 'AI Agent Design', category: 'Automation & AI', description: 'Architecting LLM-powered agents with context-aware decision logic.', level: 'intermediate' },
  { name: 'LLM API Integration', category: 'Automation & AI', description: 'Integrating OpenAI and similar APIs for intelligent response generation.', level: 'intermediate' },
  { name: 'ETL Pipelines', category: 'Automation & AI', description: 'Extract, Transform, Load workflows for business data processing.', level: 'advanced' },
  { name: 'Power Query', category: 'Automation & AI', description: 'Excel Power Query for automated data transformation and refresh.', level: 'advanced' },
  // Systems & Infrastructure
  { name: 'IT Diagnostics', category: 'Systems & Infrastructure', description: 'Hardware and software failure analysis — CPU, RAM, storage, OS layers.', level: 'expert' },
  { name: 'Windows Server', category: 'Systems & Infrastructure', description: 'Configuration, administration, and troubleshooting of Windows environments.', level: 'advanced' },
  { name: 'Linux', category: 'Systems & Infrastructure', description: 'CLI proficiency, system administration, and shell-based automation.', level: 'intermediate' },
  { name: 'Network Diagnostics', category: 'Systems & Infrastructure', description: 'TCP/IP troubleshooting, connectivity analysis, and infrastructure auditing.', level: 'intermediate' },
  { name: 'OS Deployment', category: 'Systems & Infrastructure', description: 'Clean-slate OS installations, imaging, and secure migration scripts.', level: 'advanced' },
  // Methodologies
  { name: 'Agile / Scrum', category: 'Methodologies', description: 'Sprint planning, standups, retrospectives, and iterative delivery.', level: 'advanced' },
  { name: 'Git & GitHub', category: 'Methodologies', description: 'Version control, branching strategies, pull requests, and code review.', level: 'advanced' },
  { name: 'Project Management', category: 'Methodologies', description: 'Full lifecycle management from requirements to stakeholder sign-off.', level: 'advanced' },
  { name: 'Technical Writing', category: 'Methodologies', description: 'Documentation, audit reports, and communicating complexity clearly.', level: 'advanced' },
  { name: 'STAR Method', category: 'Methodologies', description: 'Structured problem-solving and results-oriented communication framework.', level: 'advanced' },
]

export const projects: Project[] = [
  {
    id: 'porkys-meat-market',
    title: "Porky's Meat Market — Commercial Web Platform",
    shortTitle: "Porky's Meat Market",
    description:
      "A fully deployed, production-grade e-commerce web application for a Windhoek-based meat retailer. Built a dynamic real-time product catalog with seamless Supabase PostgreSQL integration, optimized for low-latency asset delivery and fluid client-side navigation.",
    bullets: [
      'Real-time product catalog synced to cloud PostgreSQL schema',
      'Optimized Netlify CDN deployment for sub-second load times',
      'Responsive Tailwind UI with mobile-first architecture',
      'State management architecture for fluid cart and catalog interactions',
    ],
    tech: ['React', 'Supabase', 'PostgreSQL', 'Tailwind CSS', 'Netlify', 'JavaScript'],
    category: 'fullstack',
    liveUrl: 'https://porky-s-meat-market.vercel.app/',
    featured: true,
    year: '2026',
  },
  {
    id: 'jarvis-ai-assistant',
    title: 'J.A.R.V.I.S. AI Assistant & System Automations',
    shortTitle: 'J.A.R.V.I.S. AI Assistant',
    description:
      'A custom-engineered AI assistant optimized for intelligent task management, context parsing, and deep hardware diagnostic auditing. A live demonstration of script-driven automation, low-level performance tuning, and natural language processing pipelines.',
    bullets: [
      'Built a responsive, multi-turn AI agent capable of executing system tasks and parsing complex user requests',
      'Implemented robust exception handling and optimized script performance to minimize CPU/RAM utilization during continuous background tasks',
      'Engineered clean context-retrieval mechanisms for structured troubleshooting logic',
      'Integrated system shell commands with LLM orchestration for seamless hardware-level automation',
    ],
    tech: ['Python', 'Core Automation Scripting', 'LLM API Orchestration', 'System Shell Integration'],
    category: 'systems',
    featured: true,
    year: '2025',
  },

  {
    id: 'bi-dashboard',
    title: 'Business Intelligence Dashboard — Enterprise Analytics',
    shortTitle: 'BI Dashboard',
    description:
      'A comprehensive data analysis platform transforming fragmented raw business datasets into executive-level KPI dashboards. Executed full ETL pipelines in Excel Power Query, built relational data models, and engineered interactive PowerBI visualizations.',
    bullets: [
      'Designed ETL pipeline processing 10,000+ raw data records',
      'Built relational data models linking 6+ business data sources',
      'Engineered interactive PowerBI dashboard with 15+ KPI visualizations',
      'Reduced manual reporting time by 70% through automated data refresh',
    ],
    tech: ['PowerBI', 'Power Query', 'Excel', 'ETL', 'Data Modeling', 'SQL'],
    category: 'data',
    featured: false,
    year: '2026',
  },
]

export const experience: ExperienceEntry[] = [
  {
    id: 'unam-project-manager',
    role: 'Project Manager',
    company: 'UNAM',
    companyFull: 'University of Namibia',
    location: 'Windhoek, Namibia',
    startDate: 'Early 2026',
    endDate: 'Present',
    current: true,
    bullets: [
      'Situation: University required structured technical project delivery for a core computing module with cross-functional student teams.',
      'Task: Spearhead project management group, coordinate developers, and serve as formal liaison to university stakeholders.',
      'Action: Established sprint milestones, managed full project lifecycle deliverables, facilitated daily standups, and maintained direct communication channels with lecturers.',
      'Result: Delivered project on schedule with full stakeholder sign-off, demonstrating Agile methodology in an academic engineering context.',
    ],
    tags: ['Agile', 'Project Management', 'Team Leadership', 'Stakeholder Communication'],
  },
  {
    id: 'unam-enrollment-assistant',
    role: 'Student Enrollment Assistant & ICT Registration Team Lead',
    company: 'UNAM',
    companyFull: 'University of Namibia',
    location: 'Windhoek, Namibia',
    startDate: 'Jan 2025',
    endDate: 'Jul 2025',
    current: false,
    bullets: [
      'Situation: Peak university enrollment cycles created high-volume, error-prone registration bottlenecks affecting thousands of students.',
      'Task: Lead the ICT registration team, manage multi-user systems, and optimize the data entry pipeline.',
      'Action: Collaborated directly with UNAM\'s central ICT department, diagnosed real-time system bottlenecks, and restructured data entry workflows for both new and returning students.',
      'Result: Achieved zero critical registration failures during peak enrollment, processing student data with measurably improved throughput and accuracy.',
    ],
    tags: ['ICT Systems', 'Team Leadership', 'Data Management', 'Process Optimization'],
  },
  {
    id: 'mdc-verification-officer',
    role: 'Verification Officer',
    company: 'MDC',
    companyFull: 'MDC Distribution Centre',
    location: 'Windhoek, Namibia',
    startDate: 'Oct 2025',
    endDate: 'Jan 2026',
    current: false,
    bullets: [
      'Situation: Warehouse distribution operations required precise inventory auditing to ensure zero-error delivery to satellite centers.',
      'Task: Oversee physical and digital inventory tracking, audit materials against distribution manifests, and compile technical verification reports.',
      'Action: Implemented systematic dual-verification protocols, synchronized logistics data with distribution teams, and maintained exhaustive audit trails.',
      'Result: Achieved 100% manifest accuracy across all audited distribution cycles, with zero discrepancy reports filed during tenure.',
    ],
    tags: ['Inventory Management', 'Audit & Compliance', 'Data Accuracy', 'Logistics'],
  },
]
