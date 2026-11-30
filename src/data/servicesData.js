import {
  FiCode,
  FiCloud,
  FiDatabase,
  FiSmartphone,
  FiGlobe,
  FiShield,
  FiServer,
  FiMonitor,
  FiLayout,
  FiTool,
  FiCpu,
  FiHardDrive,
  FiTerminal,
  FiSettings,
  FiBox,
  FiTrendingUp,
} from 'react-icons/fi';

export const servicesData = [
  {
    slug: 'custom-software-development',
    name: 'Custom Software Development',
    shortDescription: 'Tailored solutions for your business',
    icon: FiCode,
    category: 'Engineering',
    tagline: 'Software built around how your organization actually operates.',
    overview:
      'Off-the-shelf tools rarely fit nuanced business workflows. At DevDen Lab, we design and build custom web platforms, internal operational tools, and customer-facing products tailored to your exact requirements—with clean architecture that stays maintainable as your team grows.',
    deliverables: [
      {
        title: 'Domain-Driven Architecture',
        description: 'Modular codebases structured around your business rules and long-term roadmap.',
      },
      {
        title: 'Full-Stack Implementation',
        description: 'End-to-end engineering across modern front-end interfaces, APIs, and data layers.',
      },
      {
        title: 'Automated Testing & QA',
        description: 'Comprehensive integration and unit test coverage to keep releases dependable.',
      },
      {
        title: 'Documentation & Handover',
        description: 'Clear technical documentation and team onboarding for smooth ownership.',
      },
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'Python', 'PostgreSQL', 'Docker'],
    outcomes: [
      'Eliminate manual workarounds across disconnected spreadsheets and legacy tools',
      'Ship predictable iterations with transparent sprint milestones',
      'Own a clean, well-documented codebase without vendor lock-in',
    ],
  },
  {
    slug: 'cloud-solutions',
    name: 'Cloud Solutions',
    shortDescription: 'Scalable cloud infrastructure',
    icon: FiCloud,
    category: 'Infrastructure',
    tagline: 'Resilient, cost-conscious cloud environments built for growth.',
    overview:
      'Whether migrating from on-premise servers or optimizing an existing multi-region setup, we architect cloud infrastructure that balances performance, security, and predictable spend across AWS, Google Cloud, and Azure.',
    deliverables: [
      {
        title: 'Cloud Migration Strategy',
        description: 'Phased, low-risk transition plans with minimal disruption to live operations.',
      },
      {
        title: 'Infrastructure as Code',
        description: 'Version-controlled, reproducible environments provisioned with Terraform.',
      },
      {
        title: 'High Availability Design',
        description: 'Multi-zone redundancy, automated backups, and disaster recovery drills.',
      },
      {
        title: 'Cost & Resource Optimization',
        description: 'Right-sized compute, caching, and autoscaling aligned to real traffic patterns.',
      },
    ],
    technologies: ['AWS', 'Google Cloud', 'Azure', 'Terraform', 'Kubernetes', 'Cloudflare'],
    outcomes: [
      'Maintain 99.9%+ availability during traffic spikes and routine deployments',
      'Reduce wasted cloud spend with clear visibility into usage',
      'Spin up staging and production environments consistently in minutes',
    ],
  },
  {
    slug: 'database-management',
    name: 'Database Management',
    shortDescription: 'Efficient data handling',
    icon: FiDatabase,
    category: 'Data & Storage',
    tagline: 'Fast, reliable, and well-governed data foundations.',
    overview:
      'Your applications are only as dependable as the data layer underneath them. We design schemas, tune slow queries, automate backups, and manage migrations so your data stays accurate, fast, and recoverable.',
    deliverables: [
      {
        title: 'Schema Design & Modeling',
        description: 'Normalized relational and document models built for integrity and query speed.',
      },
      {
        title: 'Query & Index Tuning',
        description: 'Profiling bottlenecks and eliminating slow queries under real production load.',
      },
      {
        title: 'Backup & Replication',
        description: 'Point-in-time recovery, read replicas, and verified restore procedures.',
      },
      {
        title: 'Zero-Downtime Migrations',
        description: 'Safe schema evolution and data transfers without interrupting active users.',
      },
    ],
    technologies: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'DynamoDB', 'Prisma'],
    outcomes: [
      'Cut query latency and database CPU load under heavy workloads',
      'Protect critical business records with automated, tested backups',
      'Scale read and write throughput smoothly as datasets grow',
    ],
  },
  {
    slug: 'mobile-app-development',
    name: 'Mobile App Development',
    shortDescription: 'iOS and Android solutions',
    icon: FiSmartphone,
    category: 'Engineering',
    tagline: 'Responsive mobile experiences designed for everyday reliability.',
    overview:
      'From consumer apps to field-operations tools, we craft iOS and Android applications that feel natural on every device—combining smooth performance, offline resilience, and thoughtful mobile UX.',
    deliverables: [
      {
        title: 'Cross-Platform & Native Builds',
        description: 'Shared React Native or Flutter foundations tailored to platform conventions.',
      },
      {
        title: 'Offline-First Synchronization',
        description: 'Local caching and conflict-safe syncing when connectivity drops.',
      },
      {
        title: 'Push Notifications & Telemetry',
        description: 'Timely user engagement and privacy-respecting crash diagnostics.',
      },
      {
        title: 'App Store & Play Store Release',
        description: 'Complete submission, review readiness, and automated release pipelines.',
      },
    ],
    technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase', 'GraphQL'],
    outcomes: [
      'Reach iOS and Android users from a unified, maintainable engineering workflow',
      'Deliver fast startup times and smooth, accessible mobile navigation',
      'Streamline updates with CI/CD mobile build and testing pipelines',
    ],
  },
  {
    slug: 'web-development',
    name: 'Web Development',
    shortDescription: 'Modern web applications',
    icon: FiGlobe,
    category: 'Engineering',
    tagline: 'Accessible, high-performing web applications built with modern standards.',
    overview:
      'We build fast, responsive web applications and customer portals engineered for Core Web Vitals, accessibility, and clean user journeys across desktop and mobile browsers.',
    deliverables: [
      {
        title: 'Interactive Web Platforms',
        description: 'Rich, responsive interfaces built with React, Next.js, and modern CSS.',
      },
      {
        title: 'Performance Optimization',
        description: 'Lean bundles, smart caching, and fast Largest Contentful Paint.',
      },
      {
        title: 'WCAG Accessibility',
        description: 'Semantic markup, keyboard navigation, and screen-reader compatibility.',
      },
      {
        title: 'SEO & Analytics Readiness',
        description: 'Clean metadata, structured content, and clear conversion tracking.',
      },
    ],
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'TypeScript', 'Vite', 'Node.js'],
    outcomes: [
      'Improve conversion and retention with sub-second page transitions',
      'Provide a consistent, accessible experience across devices and browsers',
      'Scale front-end features rapidly using reusable component systems',
    ],
  },
  {
    slug: 'cybersecurity',
    name: 'Cybersecurity',
    shortDescription: 'Advanced security solutions',
    icon: FiShield,
    category: 'Security',
    tagline: 'Proactive protection for your applications, data, and users.',
    overview:
      'Security works best when woven into everyday engineering rather than bolted on before launch. We conduct application security reviews, harden access controls, and help teams establish pragmatic security practices.',
    deliverables: [
      {
        title: 'Application Security Audits',
        description: 'Code, dependency, and configuration reviews against OWASP standards.',
      },
      {
        title: 'Identity & Access Hardening',
        description: 'Least-privilege IAM roles, SSO, MFA, and secure session handling.',
      },
      {
        title: 'Network & Secrets Hygiene',
        description: 'Encrypted storage, key rotation, WAF rules, and secret scanning.',
      },
      {
        title: 'Compliance Readiness',
        description: 'Practical technical controls supporting SOC 2, GDPR, and ISO practices.',
      },
    ],
    technologies: ['OWASP', 'OAuth 2.0', 'OIDC', 'AWS IAM', 'Cloudflare WAF', 'Vault'],
    outcomes: [
      'Identify and remediate vulnerabilities before they reach production',
      'Protect customer trust with strong authentication and data encryption',
      'Give stakeholders clear security posture documentation',
    ],
  },
  {
    slug: 'devops-services',
    name: 'DevOps Services',
    shortDescription: 'Streamlined operations',
    icon: FiServer,
    category: 'Infrastructure',
    tagline: 'Calm, automated delivery pipelines from commit to production.',
    overview:
      'Slow manual deployments hold engineering teams back. We build CI/CD pipelines, container workflows, and observability stacks so your developers can ship small, safe changes with confidence.',
    deliverables: [
      {
        title: 'CI/CD Pipeline Automation',
        description: 'Automated linting, testing, preview environments, and zero-downtime deploys.',
      },
      {
        title: 'Containerization & Orchestration',
        description: 'Consistent Docker images and managed Kubernetes or ECS workloads.',
      },
      {
        title: 'Observability & Alerting',
        description: 'Structured logging, distributed tracing, and actionable uptime alerts.',
      },
      {
        title: 'Incident Readiness',
        description: 'Runbooks, rollback automation, and post-incident review practices.',
      },
    ],
    technologies: ['GitHub Actions', 'Docker', 'Kubernetes', 'Prometheus', 'Grafana', 'Terraform'],
    outcomes: [
      'Shorten release cycles from weeks to minutes without sacrificing stability',
      'Detect performance regressions early with unified metrics and logs',
      'Free engineers from repetitive manual deployment tasks',
    ],
  },
  {
    slug: 'it-consulting',
    name: 'IT Consulting',
    shortDescription: 'Expert technology guidance',
    icon: FiMonitor,
    category: 'Advisory',
    tagline: 'Clear, unbiased technical strategy aligned with business priorities.',
    overview:
      'Making the right architectural or vendor choices early saves months of rework. Our senior engineers partner with leadership teams to assess current systems, evaluate trade-offs, and map out realistic roadmaps.',
    deliverables: [
      {
        title: 'Architecture & Code Audits',
        description: 'Honest assessments of scalability bottlenecks, technical debt, and risk.',
      },
      {
        title: 'Build vs. Buy Evaluation',
        description: 'Objective comparisons of commercial tools, integrations, and custom builds.',
      },
      {
        title: 'Technical Roadmapping',
        description: 'Phased execution plans scoped to budget, team size, and milestones.',
      },
      {
        title: 'Team & Process Advisory',
        description: 'Practical engineering workflows, code review standards, and hiring support.',
      },
    ],
    technologies: ['Architecture Review', 'Cloud Strategy', 'System Audits', 'Agile Delivery'],
    outcomes: [
      'Align technical investments directly with measurable business goals',
      'De-risk major platform rewrites and vendor selections',
      'Empower internal teams with clear priorities and architectural clarity',
    ],
  },
  {
    slug: 'ui-ux-design',
    name: 'UI/UX Design',
    shortDescription: 'User-centered design',
    icon: FiLayout,
    category: 'Design',
    tagline: 'Interfaces shaped around human clarity, not visual clutter.',
    overview:
      'Great software respects the user’s time and attention. Our designers conduct research, map user flows, prototype interactions, and deliver clean design systems that engineers can implement accurately.',
    deliverables: [
      {
        title: 'User Research & Flows',
        description: 'Workflow mapping, stakeholder interviews, and usability validation.',
      },
      {
        title: 'Interactive Prototypes',
        description: 'Clickable Figma prototypes tested with real scenarios before coding starts.',
      },
      {
        title: 'Design Systems',
        description: 'Consistent typography, spacing, tokens, and accessible UI components.',
      },
      {
        title: 'Design-to-Engineering Handoff',
        description: 'Responsive specs, states, and close pairing during implementation.',
      },
    ],
    technologies: ['Figma', 'Design Systems', 'WCAG AA', 'Prototyping', 'Usability Testing'],
    outcomes: [
      'Reduce user onboarding friction and support tickets',
      'Keep product interfaces consistent across new features and teams',
      'Accelerate front-end development with reusable component patterns',
    ],
  },
  {
    slug: 'maintenance-support',
    name: 'Maintenance & Support',
    shortDescription: '24/7 technical support',
    icon: FiTool,
    category: 'Operations',
    tagline: 'Dependable ongoing care long after launch day.',
    overview:
      'Software needs steady stewardship to stay fast, secure, and compatible with evolving dependencies. We provide dedicated monitoring, dependency updates, bug resolution, and continuous enhancements.',
    deliverables: [
      {
        title: 'Proactive Monitoring',
        description: 'Round-the-clock health checks, error tracking, and rapid incident triage.',
      },
      {
        title: 'Security & Dependency Patching',
        description: 'Scheduled framework, runtime, and package updates tested before release.',
      },
      {
        title: 'Performance Tuning',
        description: 'Ongoing database, caching, and front-end optimization as usage grows.',
      },
      {
        title: 'Retainer Enhancements',
        description: 'Dedicated engineering hours each month for small features and refinements.',
      },
    ],
    technologies: ['Sentry', 'Datadog', 'Uptime Monitoring', 'SLA Support', 'Automated Backups'],
    outcomes: [
      'Keep critical production applications healthy without hiring a large ops team',
      'Resolve issues quickly with engineers who know your codebase',
      'Extend software lifespan through steady, predictable maintenance',
    ],
  },
  {
    slug: 'ai-solutions',
    name: 'AI Solutions',
    shortDescription: 'Intelligent automation',
    icon: FiCpu,
    category: 'Data & AI',
    tagline: 'Practical AI integrations focused on real workflow value.',
    overview:
      'We help organizations adopt AI thoughtfully—building document search, workflow automation, classification, and assistant tooling with clear guardrails, evaluation metrics, and human-in-the-loop review.',
    deliverables: [
      {
        title: 'Use-Case Feasibility & ROI',
        description: 'Identifying where AI genuinely improves speed or accuracy over rules.',
      },
      {
        title: 'RAG & Knowledge Search',
        description: 'Grounded retrieval over your private documents with source citations.',
      },
      {
        title: 'Workflow Automation',
        description: 'Structured extraction, summarization, and routing integrated into your tools.',
      },
      {
        title: 'Evaluation & Guardrails',
        description: 'Latency monitoring, prompt versioning, access controls, and quality benchmarks.',
      },
    ],
    technologies: ['Python', 'OpenAI / Gemini APIs', 'pgvector', 'FastAPI', 'LangChain'],
    outcomes: [
      'Automate repetitive triage and document review while keeping humans in control',
      'Ground AI responses in verified company data rather than guesswork',
      'Track accuracy, cost, and latency in production',
    ],
  },
  {
    slug: 'data-analytics',
    name: 'Data Analytics',
    shortDescription: 'Insightful data analysis',
    icon: FiHardDrive,
    category: 'Data & Storage',
    tagline: 'Turn fragmented operational data into clear decisions.',
    overview:
      'When metrics live across separate SaaS tools and databases, teams waste hours reconciling numbers. We build reliable data pipelines, clean warehouses, and intuitive dashboards tailored to each role.',
    deliverables: [
      {
        title: 'ETL / ELT Pipelines',
        description: 'Automated ingestion from CRMs, billing systems, and product databases.',
      },
      {
        title: 'Data Warehousing',
        description: 'Tested, documented analytical models with consistent metric definitions.',
      },
      {
        title: 'Executive & Team Dashboards',
        description: 'Clear visual reporting focused on actionable operational KPIs.',
      },
      {
        title: 'Data Quality Checks',
        description: 'Automated anomaly alerts and schema validation before reports refresh.',
      },
    ],
    technologies: ['Python', 'SQL', 'dbt', 'BigQuery', 'Snowflake', 'Metabase'],
    outcomes: [
      'Replace manual weekly spreadsheet reporting with live, trusted metrics',
      'Give leadership and product teams a single source of truth',
      'Spot customer trends and operational bottlenecks early',
    ],
  },
  {
    slug: 'api-development',
    name: 'API Development',
    shortDescription: 'Seamless integration',
    icon: FiTerminal,
    category: 'Engineering',
    tagline: 'Clean, well-documented APIs built for partners and internal teams.',
    overview:
      'Reliable APIs are the connective tissue of modern software. We design and implement REST and GraphQL services with clear contracts, strong authentication, rate limiting, and developer-friendly documentation.',
    deliverables: [
      {
        title: 'REST & GraphQL Design',
        description: 'Consistent resource modeling, versioning, pagination, and error contracts.',
      },
      {
        title: 'Authentication & Rate Limiting',
        description: 'OAuth 2.0, API keys, webhook signatures, and abuse protection.',
      },
      {
        title: 'OpenAPI Documentation',
        description: 'Interactive specs and SDK examples that make integration effortless.',
      },
      {
        title: 'Contract & Load Testing',
        description: 'Automated verification of response schemas and throughput under load.',
      },
    ],
    technologies: ['Node.js', 'FastAPI', 'GraphQL', 'OpenAPI', 'Redis', 'PostgreSQL'],
    outcomes: [
      'Onboard internal apps and external partners faster with clear API contracts',
      'Prevent breaking changes through versioned schemas and automated tests',
      'Handle traffic spikes reliably with caching and rate controls',
    ],
  },
  {
    slug: 'system-integration',
    name: 'System Integration',
    shortDescription: 'Connected ecosystems',
    icon: FiSettings,
    category: 'Operations',
    tagline: 'Bridge your ERP, CRM, billing, and custom tools into one cohesive flow.',
    overview:
      'Disconnected software creates duplicate data entry and costly human errors. We connect third-party platforms and legacy systems through resilient webhooks, event queues, and middleware.',
    deliverables: [
      {
        title: 'Third-Party Connectors',
        description: 'Reliable integrations with Stripe, Salesforce, HubSpot, Slack, and ERPs.',
      },
      {
        title: 'Event-Driven Middleware',
        description: 'Idempotent message queues and retry handling so syncs never silently fail.',
      },
      {
        title: 'Legacy System Bridges',
        description: 'Modern API wrappers around older on-premise or SOAP-based systems.',
      },
      {
        title: 'Sync Monitoring',
        description: 'Visibility into webhook deliveries, dead-letter queues, and reconciliation.',
      },
    ],
    technologies: ['Webhooks', 'RabbitMQ', 'AWS SQS', 'REST / SOAP', 'Node.js', 'Python'],
    outcomes: [
      'Eliminate duplicate manual data entry across sales, finance, and ops',
      'Keep customer and inventory state synchronized in real time',
      'Recover gracefully from third-party API outages with automated retries',
    ],
  },
  {
    slug: 'product-development',
    name: 'Product Development',
    shortDescription: 'End-to-end solutions',
    icon: FiBox,
    category: 'Engineering',
    tagline: 'From early validation to a polished, market-ready product.',
    overview:
      'Building a new digital product requires tight alignment across product strategy, UX design, engineering, and launch operations. Our cross-functional squads take ideas from discovery through production and beyond.',
    deliverables: [
      {
        title: 'Product Discovery & Scoping',
        description: 'Prioritizing core user value so your first release ships focused and fast.',
      },
      {
        title: 'MVP to Production Engineering',
        description: 'Iterative two-week milestones with working software you can test early.',
      },
      {
        title: 'Design & Usability Iteration',
        description: 'Refining onboarding, core workflows, and edge cases with real feedback.',
      },
      {
        title: 'Launch & Growth Readiness',
        description: 'Telemetry, billing integration, documentation, and post-launch support.',
      },
    ],
    technologies: ['React', 'Next.js', 'Node.js', 'PostgreSQL', 'Stripe', 'AWS'],
    outcomes: [
      'Validate product assumptions with real users in weeks rather than quarters',
      'Avoid throwaway prototypes by building on clean, extensible architecture',
      'Work with one integrated team across design, engineering, and cloud',
    ],
  },
  {
    slug: 'digital-marketing',
    name: 'Digital Marketing',
    shortDescription: 'Full-spectrum online growth',
    icon: FiTrendingUp,
    category: 'Marketing',
    tagline: 'Full-funnel digital marketing across search, social, content, and conversion.',
    overview:
      'Great products still need the right audience to discover and trust them. DevDen Lab delivers all types of digital marketing—combining technical SEO, paid search and social campaigns, social media management, content strategy, email lifecycle automation, and conversion analytics into measurable growth.',
    deliverables: [
      {
        title: 'SEO & Content Marketing',
        description: 'Technical site audits, keyword strategy, editorial calendars, and high-intent organic content.',
      },
      {
        title: 'Paid Search & Social Ads (PPC)',
        description: 'Targeted Google Ads, Meta, LinkedIn, and YouTube campaigns managed for clear ROAS.',
      },
      {
        title: 'Social Media & Brand Growth',
        description: 'Channel strategy, creative direction, community engagement, and consistent brand voice.',
      },
      {
        title: 'Email, Lifecycle & CRO',
        description: 'Automated onboarding sequences, retention campaigns, A/B testing, and funnel attribution.',
      },
    ],
    technologies: [
      'Google Ads',
      'Meta Ads',
      'LinkedIn Ads',
      'Google Analytics 4',
      'Search Console',
      'HubSpot',
      'Mailchimp',
    ],
    outcomes: [
      'Attract qualified traffic across organic search, paid media, and social channels',
      'Improve lead conversion rates with landing-page testing and clear attribution',
      'Scale campaigns efficiently using transparent reporting tied to real revenue metrics',
    ],
  },
];

export function getServiceBySlug(slug) {
  return servicesData.find((service) => service.slug === slug);
}
