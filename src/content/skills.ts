export type SkillCategory = {
  title: string;
  caption: string;
  items: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: 'Languages & Frameworks',
    caption: 'Core',
    items: ['Python', 'TypeScript', 'FastAPI', 'Next.js'],
  },
  {
    title: 'AI / ML & Data',
    caption: 'Applied',
    items: [
      'LLM APIs (Groq, OpenAI)',
      'Embeddings & pgvector search',
      'Prompt & output schema validation',
      'EDA & statistical analysis',
      'Data cleaning & preprocessing',
      'Data pipelines',
      'Data visualization',
    ],
  },
  {
    title: 'Data & Storage',
    caption: 'Durable',
    items: [
      'PostgreSQL + pgvector',
      'Redis',
      'Supabase',
      'S3-compatible storage (R2 / MinIO)',
      'Relational databases (RDBMS)',
    ],
  },
  {
    title: 'Cloud, DevOps & CI/CD',
    caption: 'Ship',
    items: [
      'Docker Compose',
      'GitHub Actions',
      'Nginx',
      'Let’s Encrypt',
      'AWS',
      'Virtual machines',
      'PaaS',
      'Serverless computing',
      'Cloud deployment & security',
    ],
  },
];
