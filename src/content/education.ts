export type Education = {
  degree: string;
  school: string;
  location: string;
  specialization?: string;
  start: string;
  end: string;
  notes?: string[];
};

export const education: Education[] = [
  {
    degree: 'Bachelor of Technology · Computer Science Engineering',
    school: 'DIT University',
    location: 'Dehradun, Uttarakhand, India',
    specialization: 'Cloud Computing & Blockchain',
    start: 'Aug 2023',
    end: 'May 2026',
    notes: [
      'Focus: backend, data engineering, full-stack development.',
      'Capstone: ACFM-Net. See projects.',
    ],
  },
  {
    degree: 'Diploma · Electronics Engineering',
    school: 'Government Polytechnic Gaya',
    // Hometown — the Diploma was taken in Gaya, Bihar, before the B.Tech
    // moved to Dehradun.
    location: 'Gaya, Bihar, India',
    start: 'Aug 2019',
    end: 'Jul 2022',
    notes: ['Circuits, embedded systems, signal processing.'],
  },
];