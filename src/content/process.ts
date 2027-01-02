export type ProcessStep = {
  title: string;
  body: string;
};

export const processSteps: ProcessStep[] = [
  {
    title: 'Discovery and proposal',
    body: 'A 30-minute call on goals, constraints, and timeline. Followed by a written proposal: scope, milestones, price, and exclusions.',
  },
  {
    title: 'Build',
    body: 'Weekly demos against a working URL. Scope changes are priced in writing before they are built.',
  },
  {
    title: 'Launch and hand-off',
    body: 'Deploy, monitor, and document. A 30-day window for fixes and small corrections. Longer support by agreement.',
  },
];
