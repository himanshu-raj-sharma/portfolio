export type ProjectCategory = 'web' | 'ai-ml';

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  year: string;
  category: ProjectCategory;
  featured: boolean;
  role: string;
  stack: string[];
  summary: string;
  problem: string;
  architecture: string;
  challenges: string[];
  outcome: string;
  links: { label: string; href: string }[];
  /** Optional cover image URL — uses placeholder when missing. */
  cover?: string;
  /** Screenshot list rendered on the case-study page. */
  screenshots?: { src: string; alt: string; caption?: string }[];
};

/**
 * Project seed. Numbers and outcomes that aren't confirmed are marked TODO
 * (see README for the master TODO list).
 *
 * `cover` and `screenshots` are optional — when omitted, the card and the
 * case-study page render without imagery. No placeholder assets are shipped;
 * add real files under `public/` and point `cover` at them when they exist.
 */
export const projects: Project[] = [
  {
    slug: 'niyuvia',
    title: 'Niyuvia',
    subtitle: 'Multi-tenant AI applicant tracking SaaS — founder',
    year: '2026',
    category: 'ai-ml',
    featured: true,
    role: 'Founder · full-stack · AI',
    stack: [
      'Python',
      'FastAPI',
      'Next.js',
      'TypeScript',
      'PostgreSQL',
      'pgvector',
      'Redis',
      'Arq',
      'Docker',
    ],
    summary:
      'A multi-tenant, AI-assisted applicant tracking SaaS designed and built end to end (0 to 1) — organization-scoped isolation, schema-validated LLM resume extraction, and evidence-backed semantic matching that supports a human decision instead of replacing it.',
    problem:
      'Recruiters sift through thousands of applications with keyword filters that either drown good candidates or miss good ones entirely. Most ATS tools either ignore AI or let a model make the hiring call. Nothing gave a recruiter a defensible, auditable reason for every shortlist decision.',
    architecture:
      'FastAPI + SQLAlchemy backend on PostgreSQL with pgvector, an Arq worker backed by Redis for asynchronous processing, and a Next.js + TypeScript frontend. Every query is organization-scoped. Resume parsing and matching run as background jobs; Google Calendar sync, Stripe subscriptions and reminder scheduling sit on the same queue.',
    challenges: [
      'Evidence-backed AI — deterministic per-requirement scoring combined with Jina-embedding pgvector similarity, so every match shows the evidence behind it and the model never advances a candidate on its own.',
      'Privacy on the way into the model — PII is redacted from resumes before they leave the system for any LLM API, and resume data is encrypted at rest with AES-256-GCM.',
      'Multi-tenant correctness — organization-scoped authorization on every query, three-role access control, revocable sessions with token-version invalidation, TOTP MFA and fail-closed malware scanning.',
      'Scale — load-tested at 300,000 applications: N+1 queries removed (job list 49 → 10 statements), database-side funnel aggregation, composite and trigram indexes, bounded pool and statement timeouts.',
      'Delivery confidence — 644 backend and 150 frontend tests, plus a CI pipeline that runs linting, type checks, real PostgreSQL migrations with schema-drift checks, dependency audits and secret scanning.',
    ],
    outcome:
      'Live as a working SaaS with a complete job-to-hire workflow — job lifecycle, kanban pipeline, interview scheduling, offers, candidate portal and public careers board — backed by 794 automated tests and a CI-guarded deploy pipeline.',
    links: [],
  },
  {
    slug: 'acfm-net',
    title: 'ACFM-Net',
    subtitle: 'Real-Time Fatigue Monitoring — capstone',
    year: '2025',
    category: 'ai-ml',
    featured: true,
    role: 'Team lead · ML, backend, hardware integration',
    stack: ['Python', 'PyTorch', 'OpenCV', 'FastAPI', 'React', 'WebSockets'],
    summary:
      'Real-time computer vision system that processes webcam frames to detect fatigue and alertness levels — using eye/face landmarks and an LSTM classifier with sub-100ms end-to-end inference.',
    problem:
      'Driver fatigue causes thousands of accidents yearly. Existing solutions are expensive wearables or coarse detection. This project provides a non-intrusive, real-time alternative using just a webcam.',
    architecture:
      'OpenCV + MediaPipe extracts facial landmarks from webcam frames; an LSTM classifier (PyTorch) processes the sequence and outputs an alertness score; FastAPI serves predictions over WebSockets to a live React dashboard.',
    challenges: [
      'Processing webcam frames in real time while keeping inference under 100ms — solved by optimising the MediaPipe pipeline and batching frames.',
      'Training an LSTM with limited labelled data — addressed through data augmentation and careful windowing of the input sequences.',
      'Deploying on a resource-constrained environment — optimised model size and used WebSockets for efficient real-time communication.',
    ],
    outcome:
      'Achieved sub-100ms end-to-end inference latency. Demonstrated to faculty and reviewed as part of the capstone project.',
    links: [
      { label: 'GitHub', href: 'https://github.com/himanshu-raj-sharma/ACFM-System' },
    ],
  },
  {
    slug: 'punyakart-foundation',
    title: 'Punyakart Foundation',
    subtitle: 'NGO Donation Platform',
    year: '2026',
    category: 'web',
    featured: true,
    role: 'Solo developer · design + build',
    stack: ['MongoDB', 'Express', 'React', 'Node.js', 'Razorpay'],
    summary:
      'Public donation portal for a small NGO — campaign pages, secure Razorpay payment integration, and a transparent donation ledger.',
    problem:
      'The foundation relied on a manual UPI flow with no visibility into recurring donors and no automated receipts. There was no way to track donation history or issue 80G certificates.',
    architecture:
      'React SPA frontend · Express REST API · MongoDB for data persistence · Razorpay for secure payment processing · Email and WhatsApp notifications for real-time donor updates.',
    challenges: [
      'Integrating Razorpay securely with proper webhook validation and handling payment confirmations reliably.',
      'Building the 80G certificate workflow so donors could self-serve without manual intervention from volunteers.',
    ],
    outcome:
      'Live at punyakart.com. Processed donations successfully with automated receipts delivered to donors.',
    links: [
      { label: 'Live site', href: 'https://punyakart.com' },
      { label: 'GitHub', href: 'https://github.com/himanshu-raj-sharma/punyakart' },
    ],
  },
];

export const projectCategories: { id: ProjectCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All work' },
  { id: 'web', label: 'Web' },
  { id: 'ai-ml', label: 'AI / ML' },
];