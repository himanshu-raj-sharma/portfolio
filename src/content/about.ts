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
    "I'm a B.Tech Computer Science student at DIT University (Cloud Computing & Blockchain) with a prior Diploma in Electronics Engineering — so I move comfortably between low-level signals and cloud-native web apps. I've shipped real products for businesses and NGOs, not just side projects.",
  /**
   * The supporting paragraph. Rendered as body copy.
   */
  body:
    'I work in tight loops: short briefs, weekly demos, and clean handoffs. My stack is mostly Next.js, Node, MongoDB and AWS, but I care more about the right tool for the problem than the framework on my CV.',
} as const;

export type AboutStat = {
  label: string;
  value: string;
  note: string;
};

export const aboutStats: AboutStat[] = [
  { label: 'Production projects', value: '5+', note: 'Web, mobile, embedded' },
  { label: 'Freelance clients', value: '2', note: 'Independent clients' },
  { label: 'Response time', value: '<24h', note: 'For inquiries' },
  { label: 'Stack focus', value: 'TS · Node', note: 'Next.js + Mongo' },
];
