export type FAQItem = { question: string; answer: string };

export const faqs: FAQItem[] = [
  {
    question: 'How do you price projects?',
    answer:
      'Fixed-price for defined scopes, weekly rate for ongoing work. I share a written estimate after the discovery call — no surprises.',
  },
  {
    question: 'How long does a typical project take?',
    answer:
      'A small marketing site ships in 1–3 weeks. A full-stack web app MVP usually takes 6–10 weeks. I commit to a date and miss it rarely.',
  },
  {
    question: 'Which tech stack do you prefer?',
    answer:
      'Python and FastAPI on the back, Next.js and TypeScript on the front, PostgreSQL with pgvector for data, Docker and GitHub Actions to ship it. I will push back if a different choice fits the problem better.',
  },
  {
    question: 'How do you keep AI features honest in production?',
    answer:
      'Every AI output is schema-validated before it is stored, PII is redacted before anything leaves your infrastructure, and matches are scored against explicit evidence rather than a model’s opinion. The AI surfaces a recommendation — a human still makes the decision.',
  },
  {
    question: 'How many revisions are included?',
    answer:
      'Two rounds of revisions per deliverable are baked into the estimate. Beyond that I bill hourly so the work stays fair for both of us.',
  },
  {
    question: 'What happens after launch?',
    answer:
      'Every project ships with a 30-day hand-off window. After that I offer monthly maintenance or a one-off retainer — whatever fits.',
  },
  {
    question: 'Do you sign NDAs and contracts?',
    answer:
      'Yes. Standard MSA + project SOW before kickoff. Happy to use your legal team’s paper or provide mine.',
  },
  {
    question: 'Can you work with my existing designer / agency?',
    answer:
      'Frequently. I’m happy to integrate with in-house teams and partner agencies — clear roles up front make it work.',
  },
];