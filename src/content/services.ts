import type { ComponentType } from 'react';
import { BrainCircuit, LayoutTemplate, Server } from 'lucide-react';
import type { projectTypes } from '@/lib/schemas';

export type ServiceItem = {
  id: (typeof projectTypes)[number];
  title: string;
  description: string;
  deliverables: string[];
  icon: ComponentType<{ size?: number; className?: string; strokeWidth?: number }>;
};

export const services: ServiceItem[] = [
  {
    id: 'ai-ml',
    title: 'AI & Retrieval Systems',
    description:
      'LLM extraction and semantic retrieval over your own data. Outputs are schema-validated and scored against explicit evidence, so a human can audit every result.',
    deliverables: [
      'Schema-validated LLM extraction',
      'pgvector semantic search',
      'RAG / retrieval pipelines',
      'Evaluation & guardrails',
    ],
    icon: BrainCircuit,
  },
  {
    id: 'full-stack-web',
    title: 'Full-Stack Product Engineering',
    description:
      'Product builds end to end: data model, API, frontend, auth, payments, and admin tooling. A working URL each week, not status decks.',
    deliverables: [
      'Next.js + TypeScript frontend',
      'API & database design',
      'Auth & payments (Stripe, Razorpay)',
      'Admin dashboard tooling',
    ],
    icon: LayoutTemplate,
  },
  {
    id: 'backend-api',
    title: 'Backend & Cloud Infrastructure',
    description:
      'APIs, database design, and deployment on AWS or Docker. CI pipelines, migrations, monitoring, and query performance work.',
    deliverables: [
      'REST API & migrations',
      'CI/CD pipeline',
      'Cloud setup (AWS, Docker)',
      'Monitoring & performance tuning',
    ],
    icon: Server,
  },
];
