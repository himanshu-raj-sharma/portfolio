import { siteConfig } from '@content/site';
import { faqs } from '@content/faq';
import { credentialHighlights } from '@content/certifications';

/**
 * `siteConfig.location` is "Noida, India" — schema.org wants the bare
 * locality in `addressLocality` and the country in `addressCountry`. Deriving
 * both from the single config value means the structured data can never
 * disagree with the address shown on the page.
 */
const [locality, countryName = ''] = siteConfig.location.split(',').map((part) => part.trim());

/**
 * Google expects `addressCountry` as an ISO 3166-1 alpha-2 code ("IN"),
 * not the country name ("India"). Map the configured name to its code and
 * fall back to the raw value if the country is ever something new.
 */
const ISO_COUNTRY_CODES: Record<string, string> = {
  india: 'IN',
};
const country = ISO_COUNTRY_CODES[countryName.toLowerCase()] ?? countryName ?? 'IN';

export function JsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${siteConfig.url}/#person`,
        name: siteConfig.name,
        url: siteConfig.url,
        jobTitle: siteConfig.role,
        description: siteConfig.description,
        address: { '@type': 'PostalAddress', addressLocality: locality, addressCountry: country },
        // Only verified profiles go into `sameAs`. The LinkedIn handle is
        // unconfirmed, so it is deliberately excluded rather than published
        // as a wrong identity link.
        sameAs: [siteConfig.social.github].filter(Boolean),
        knowsAbout: [
          'Applied AI engineering',
          'Large language model APIs',
          'Semantic search',
          'Retrieval pipelines',
          'FastAPI',
          'Next.js',
          'PostgreSQL',
          'Multi-tenant SaaS architecture',
        ],
        // Named qualifications and certifications, so the profile can surface
        // for credential-based searches.
        hasCredential: credentialHighlights.map((c) => ({
          '@type': 'EducationalOccupationalCredential',
          name: c.name,
          ...(c.year ? { dateCreated: c.year } : {}),
        })),
      },
      {
        '@type': 'WebSite',
        '@id': `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        inLanguage: 'en',
        publisher: { '@id': `${siteConfig.url}/#person` },
      },
      {
        '@type': 'ProfessionalService',
        '@id': `${siteConfig.url}/#service`,
        name: `${siteConfig.name} — AI & Full-Stack Engineering`,
        provider: { '@id': `${siteConfig.url}/#person` },
        areaServed: 'Worldwide',
        serviceType: [
          'AI / ML engineering',
          'Data engineering',
          'Web development',
          'App development',
          'Cloud deployment',
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${siteConfig.url}/#faq`,
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}