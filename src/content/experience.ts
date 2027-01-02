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
      'Built Niyuvia end to end (0 to 1). Multi-tenant applicant tracking system with organization-scoped data isolation, three roles (Admin, Recruiter, Hiring Manager), workspace switching, and 48 Alembic migrations on PostgreSQL via SQLAlchemy.',
      'Hiring workflow: job lifecycle, kanban pipeline with validated stage transitions, interview scheduling with panel feedback and self-scheduling, offers with approval, candidate portal, public careers board, automation rules, My Day follow-ups.',
      'AI pipeline: schema-validated LLM resume extraction (Groq and OpenAI-compatible APIs, PII redacted before sending). Matching combines deterministic per-requirement evidence scoring with Jina embedding similarity over pgvector. Output is evidence for review. It never advances a candidate on its own.',
      'Async processing with Arq and Redis: resume parsing queue, hourly interview reminders, per-minute Google Calendar sync (OAuth, .ics fallback), Stripe subscriptions with plan quotas and a 15-day free trial.',
      'Security: organization-scoped authorization on every query, AES-256-GCM encryption of resume data at rest, revocable server-side sessions with token-version invalidation, TOTP MFA with recovery codes, brute-force lockout, fail-closed ClamAV malware scanning, audit logging with PII redaction.',
      'Load test at 300,000 applications (synthetic data): removed N+1 queries (job list 49 to 10 statements), database-side funnel aggregation, composite and trigram indexes, bounded pool and statement timeouts, query-count regression tests.',
      'Tests: 644 backend, 150 frontend, including an end-to-end job-to-hire test. CI (GitHub Actions): Ruff, Bandit, ESLint, TypeScript, Vitest, production builds, migrations on PostgreSQL with schema-drift checks, dependency audits, secret scanning.',
      'Production stack: Docker Compose (API, worker, Redis, web; optional ClamAV and S3-compatible storage) behind Nginx with Let’s Encrypt. Scheduled pg_dump backups. Startup preflight blocks misconfigured deploys.',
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
      'Defined scope with clients. Delivered full-stack features, API integrations, and deployments.',
      'Built web applications to project requirements, frontend and backend.',
      'Maintained deployment workflows and API integrations.',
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
      'Cleaned and preprocessed structured datasets for business analysis. 45-day Data Analytics Internship Program.',
      'Exploratory and statistical analysis in Python, SQL, and Excel.',
      'Power BI and Tableau reports and visualizations for business questions.',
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
      'Deployed serverless applications on PaaS. Configured static website hosting on AWS, Google Cloud Platform, and Microsoft Azure.',
      'Provisioned virtual machines, storage, and managed database instances.',
      'Built cloud data pipelines. Applied security controls to deployed cloud environments.',
    ],
  },
];
