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
    "I'm a Computer Science Engineer (B.Tech CSE, 2026) and the founding developer of Niyuvia, a multi-tenant AI-assisted applicant tracking SaaS I designed and built end to end (0 to 1). I specialise in evidence-backed AI — schema-validated LLM extraction and pgvector semantic matching that supports a human decision instead of replacing it.",
  /**
   * The supporting paragraph. Rendered as body copy.
   */
  body:
    "I work in tight loops: short briefs, weekly demos, and clean handoffs. My stack is Python, FastAPI, Next.js and PostgreSQL with pgvector, but the part I care about most is the boring half — authorization on every query, migrations that don't drift, and tests that fail when the product breaks.",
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
