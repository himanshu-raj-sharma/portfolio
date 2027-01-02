export type FAQItem = { question: string; answer: string };

export const faqs: FAQItem[] = [
  {
    question: 'How do you price projects?',
    answer:
      'Fixed price for a defined scope. Weekly rate for ongoing work. The estimate is written and issued before kickoff.',
  },
  {
    question: 'How long does a project take?',
    answer:
      'A full-stack MVP is typically 6 to 10 weeks. The date is committed in writing once scope is fixed, and slippage is reported with a revised date, not discovered at delivery.',
  },
  {
    question: 'Which stack do you use?',
    answer:
      'Python and FastAPI on the backend, Next.js and TypeScript on the frontend, PostgreSQL with pgvector for data, Docker and GitHub Actions for delivery. A different stack is used when the problem requires it, and the reason is stated in the proposal.',
  },
  {
    question: 'How are AI features kept reliable in production?',
    answer:
      'Every model output is schema-validated before it is stored. PII is redacted before data leaves your infrastructure. Matches are scored against explicit evidence, not a model opinion. The system surfaces a recommendation. A human makes the decision.',
  },
  {
    question: 'What happens after launch?',
    answer:
      'A 30-day hand-off window for fixes and small corrections is included. Monthly maintenance or a retainer is available after that, by agreement.',
  },
];
