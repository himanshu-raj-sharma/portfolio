export type Experience = {
  role: string;
  org: string;
  /** Optional qualifier shown after the role, e.g. "freelance". */
  tag?: string;
  location?: string;
  start: string;
  end: string;
  bullets: string[];
};

export const experiences: Experience[] = [
  {
    role: 'Founder & Full-Stack Developer',
    org: 'Niyuvia (AI Recruitment SaaS)',
    tag: 'founder',
    location: 'Dehradun, India',
    start: 'Oct 2026',
    end: 'Present',
    bullets: [
      'Built Niyuvia end-to-end (0 to 1) — a multi-tenant applicant tracking system with organization-scoped data isolation, three-role access (Admin / Recruiter / Hiring Manager), workspace switching, and 48 Alembic migrations on PostgreSQL via SQLAlchemy.',
      'Shipped the complete hiring workflow — job lifecycle, kanban pipeline with validated stage transitions, interview scheduling with panel feedback and self-scheduling, offers with approval flow, candidate portal, public careers board, automation rules and My Day follow-ups.',
      'Built schema-validated LLM resume extraction (Groq / OpenAI-compatible APIs, PII redacted before sending) and explainable matching — deterministic per-requirement evidence scoring combined with Jina-embedding pgvector semantic similarity. The AI shows evidence; it never advances a candidate on its own.',
      'Asynchronous processing with Arq and Redis — resume-parsing queue, hourly interview reminders, per-minute Google Calendar sync (OAuth, .ics fallback) and Stripe subscriptions with plan quotas and a 15-day free trial.',
      'Security engineering — organization-scoped authorization on every query, AES-256-GCM encryption of resume data at rest, revocable server-side sessions with token-version invalidation, TOTP MFA with recovery codes, brute-force lockout, fail-closed ClamAV malware scanning, and structured audit logging with PII redaction.',
      'Load-tested at 300,000 applications with synthetic data — removed N+1 queries (job list 49 → 10 statements), database-side funnel aggregation, composite and trigram indexes, bounded pool/statement timeouts, and query-count regression tests.',
      '644 backend and 150 frontend tests including an end-to-end job-to-hire test. GitHub Actions runs Ruff, Bandit, ESLint, TypeScript, Vitest, production builds, migrations on real PostgreSQL with schema-drift checks, dependency audits and secret scanning.',
      'Docker Compose production stack (API, worker, Redis, web; optional ClamAV and S3-compatible storage) behind Nginx with Let’s Encrypt, scheduled pg_dump backups, and a startup preflight that blocks misconfigured deploys.',
    ],
  },
  {
    role: 'Full Stack Web Developer',
    org: 'Independent clients',
    tag: 'freelance',
    location: 'Noida, India · Remote',
    start: 'Aug 2026',
    end: 'Present',
    bullets: [
      'Collaborate with stakeholders to define and deliver full-stack features, API integrations and application deployments.',
      'Develop web applications using modern frontend and backend technologies based on project requirements.',
      'Support deployment workflows and API integrations to improve application functionality.',
    ],
  },
  {
    role: 'Data Analyst Intern',
    org: 'HEXA Solutions',
    tag: 'internship',
    location: 'Remote',
    start: 'Sep 2026',
    end: 'Oct 2026',
    bullets: [
      'Collected, cleaned and preprocessed structured datasets for business analysis during a 45-day Data Analytics Internship Program.',
      'Used Python, SQL and Microsoft Excel for exploratory data analysis and statistical analysis to identify trends and support data-driven decisions.',
      'Created interactive Power BI and Tableau visualizations and analytical reports for practical business problems.',
    ],
  },
  {
    role: 'Cloud Computing Intern',
    org: 'SmartED Innovations',
    tag: 'internship',
    location: 'Remote',
    start: 'Apr 2025',
    end: 'Jul 2025',
    bullets: [
      'Developed and deployed serverless applications using PaaS offerings, and configured static website deployments across AWS, Google Cloud Platform (GCP) and Microsoft Azure.',
      'Provisioned cloud virtual machines, storage solutions and managed database instances for scalable data storage and management.',
      'Built cloud data pipelines to process and analyze datasets, and applied security measures to protect deployed cloud environments.',
    ],
  },
];
