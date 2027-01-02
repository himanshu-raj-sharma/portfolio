/**
 * About-section copy.
 *
 * All prose for the About section lives here — components stay content-free.
 * Edit this file to rewrite the intro or refresh the stat tiles.
 */

export const aboutParagraphs = {
  /**
   * The opening statement. Rendered word-by-word (see `wordReveal`), so
   * avoid markup — plain text only.
   */
  lead:
    'Computer Science Engineer (B.Tech, 2026). Founding developer of Niyuvia, a multi-tenant applicant tracking system built end to end. Scope: data model, API authorization, schema-validated LLM resume extraction, and pgvector matching scored against job requirements. Matching returns evidence for a recruiter to review. It does not advance candidates automatically.',
  /**
   * The supporting paragraph. Rendered as body copy.
   */
  body:
    'Working method: short briefs, weekly demos, written handoffs. Stack: Python, FastAPI, Next.js, PostgreSQL, pgvector. Recurring concerns: authorization on every query, migrations under version control, and automated tests that fail when behaviour changes.',
} as const;

export type AboutStat = {
  label: string;
  value: string;
  note: string;
};

export const aboutStats: AboutStat[] = [
  { label: 'Products shipped', value: '3', note: 'SaaS · NGO platform · capstone' },
  { label: 'Automated tests', value: '794', note: '644 backend · 150 frontend' },
  { label: 'Load tested', value: '300K', note: 'Applications, synthetic data' },
  { label: 'Response time', value: '<24h', note: 'For inquiries' },
];
