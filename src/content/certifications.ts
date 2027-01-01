/**
 * Certifications and professional qualifications.
 *
 * Grouped by the issuing organisation — the resume lists them the same way.
 */

export type CertificationGroup = {
  issuer: string;
  caption: string;
  items: string[];
};

export const certificationGroups: CertificationGroup[] = [
  {
    issuer: 'IBM',
    caption: 'SkillsBuild',
    items: [
      'Docker, Kubernetes & OpenShift',
      'Python for Data Science, AI & Development',
      'Cybersecurity Essentials',
      'Relational Databases (RDBMS)',
    ],
  },
  {
    issuer: 'LearnQuest',
    caption: 'Cloud & development',
    items: [
      'Introduction to Java',
      'Java Enterprise Edition (EE)',
      'Cloud Computing Basics (Cloud 101)',
      'Cisco Networking Basics',
    ],
  },
  {
    issuer: 'University of Maryland',
    caption: 'Entrepreneurship specialization',
    items: [
      'Launching an Innovative Business',
      'Entrepreneurship Capstone',
      'Developing Innovative Ideas for New Companies',
      'Innovation for Entrepreneurs',
      'New Venture Finance',
    ],
  },
  {
    issuer: 'University at Buffalo',
    caption: 'Blockchain',
    items: ['Blockchain Basics'],
  },
];

/**
 * Professional qualification — a government teaching eligibility test, not a
 * certification. Kept separate because it is the one credential that lets him
 * teach Computer Science in Bihar schools.
 */
export const professionalQualification = {
  label: 'Bihar Secondary Teacher Eligibility Test (STET) — Paper II (Computer Science)',
  status: 'Qualified',
  year: '2026',
} as const;

/**
 * Flat list used for the JSON-LD `hasCredential` property. Only the named
 * qualifications are listed here — the provider courses are too granular to
 * enumerate as credentials and add no structured-data value.
 */
export type CredentialHighlight = {
  name: string;
  type: 'EducationalOccupationalCredential';
  /** Optional year the credential was awarded. */
  year?: string;
};

export const credentialHighlights: CredentialHighlight[] = [
  {
    name: 'Bihar Secondary Teacher Eligibility Test (STET) — Paper II (Computer Science)',
    type: 'EducationalOccupationalCredential',
    year: '2026',
  },
  {
    name: 'IBM — Docker, Kubernetes & OpenShift',
    type: 'EducationalOccupationalCredential',
  },
  {
    name: 'IBM — Cybersecurity Essentials',
    type: 'EducationalOccupationalCredential',
  },
  {
    name: 'University of Maryland — Entrepreneurship Specialization',
    type: 'EducationalOccupationalCredential',
  },
  {
    name: 'University at Buffalo — Blockchain Basics',
    type: 'EducationalOccupationalCredential',
  },
];
