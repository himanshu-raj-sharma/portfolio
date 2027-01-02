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
  /** Optional cover image URL. Uses placeholder when missing. */
  cover?: string;
  /** Screenshot list rendered on the case-study page. */
  screenshots?: { src: string; alt: string; caption?: string }[];
};

/**
 * Project seed. Numbers and outcomes that aren't confirmed are marked TODO
 * (see README for the master TODO list).
 *
 * `cover` and `screenshots` are optional. When omitted, the card and the
 * case-study page render without imagery. No placeholder assets are shipped;
 * add real files under `public/` and point `cover` at them when they exist.
 */
export const projects: Project[] = [
  {
    slug: 'niyuvia',
    title: 'Niyuvia',
    subtitle: 'Multi-tenant AI applicant tracking SaaS, founder',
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
      'Multi-tenant applicant tracking SaaS, built end to end (0 to 1). Organization-scoped isolation, schema-validated LLM resume extraction, and semantic matching scored against job requirements. Matching returns evidence for a recruiter. It does not replace the decision.',
    problem:
      'Keyword filters produce long shortlists with weak signal. Most ATS tools either ignore AI or let a model make the hiring call. Recruiters need a reviewable reason for every shortlist decision.',
    architecture:
      'FastAPI and SQLAlchemy on PostgreSQL with pgvector. Arq worker backed by Redis for asynchronous processing. Next.js and TypeScript frontend. Every query is organization-scoped. Resume parsing and matching run as background jobs. Google Calendar sync, Stripe subscriptions, and reminder scheduling use the same queue.',
    challenges: [
      'Evidence-backed scoring: deterministic per-requirement scores combined with Jina embedding similarity over pgvector. Every match lists its evidence. The model never advances a candidate on its own.',
      'Privacy into the model: PII is redacted from resumes before any LLM API call. Resume data is encrypted at rest with AES-256-GCM.',
      'Multi-tenant correctness: organization-scoped authorization on every query, three-role access control, revocable sessions with token-version invalidation, TOTP MFA, fail-closed malware scanning.',
      'Scale: load-tested at 300,000 applications. N+1 queries removed (job list 49 to 10 statements), database-side funnel aggregation, composite and trigram indexes, bounded pool and statement timeouts.',
      'Delivery: 644 backend and 150 frontend tests. CI runs linting, type checks, real PostgreSQL migrations with schema-drift checks, dependency audits, and secret scanning.',
    ],
    outcome:
      'Live SaaS. Job lifecycle, kanban pipeline, interview scheduling, offers, candidate portal, public careers board. 794 automated tests. CI-guarded deploys.',
    links: [],
  },
  {
    slug: 'acfm-net',
    title: 'ACFM-Net',
    subtitle: 'Real-time fatigue monitoring, capstone project',
    year: '2025',
    category: 'ai-ml',
    featured: true,
    role: 'Team lead · ML, backend, hardware integration',
    stack: ['Python', 'PyTorch', 'OpenCV', 'FastAPI', 'React', 'WebSockets'],
    summary:
      'Computer vision system. Webcam frames are processed to detect fatigue and alertness using eye and face landmarks with an LSTM classifier. Inference latency is under 100ms end to end.',
    problem:
      'Driver fatigue is a major cause of road accidents. Existing detectors are expensive wearables or coarse. A webcam-only detector removes the hardware requirement.',
    architecture:
      'OpenCV and MediaPipe extract facial landmarks from webcam frames. An LSTM classifier (PyTorch) processes the sequence and outputs an alertness score. FastAPI serves predictions over WebSockets to a live React dashboard.',
    challenges: [
      'Inference under 100ms: MediaPipe pipeline optimized, frames batched.',
      'Limited labelled data: data augmentation and sequence windowing.',
      'Constrained environment: model size reduced, WebSockets for transport.',
    ],
    outcome:
      'Sub-100ms end-to-end inference latency achieved. Demonstrated to faculty and reviewed as part of the capstone project.',
    links: [
      { label: 'GitHub', href: 'https://github.com/himanshu-raj-sharma/ACFM-System' },
    ],
  },
  {
    slug: 'punyakart-foundation',
    title: 'Punyakart Foundation',
    subtitle: 'NGO donation platform',
    year: '2026',
    category: 'web',
    featured: true,
    role: 'Solo developer · design + build',
    stack: ['MongoDB', 'Express', 'React', 'Node.js', 'Razorpay'],
    summary:
      'Public donation portal for an NGO. Campaign pages, Razorpay payments, and a donation ledger.',
    problem:
      'The foundation relied on a manual UPI flow with no visibility into recurring donors and no automated receipts. There was no way to track donation history or issue 80G certificates.',
    architecture:
      'React frontend, Express REST API, MongoDB for persistence, Razorpay for payments, email and WhatsApp notifications for donor updates.',
    challenges: [
      'Integrating Razorpay securely with proper webhook validation and handling payment confirmations reliably.',
      'Building the 80G certificate workflow so donors could self-serve without manual intervention from volunteers.',
    ],
    outcome:
      'Live at punyakart.com. Donations processed with automated receipts delivered to donors.',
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
