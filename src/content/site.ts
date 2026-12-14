/**
 * Site-wide configuration. Edit this file to retune identity, navigation,
 * social links, and SEO defaults without touching components.
 *
 * Every value used in `<head>` metadata, footer, navbar and contact form
 * prefill is sourced from here.
 */
import { env } from '@/lib/env';

export const siteConfig = {
  name: 'Himanshu Raj Sharma',
  shortName: 'Himanshu',
  initials: 'HR',
  role: 'Software Engineer',
  tagline:
    'I build fast, scalable websites and apps for businesses — clean code, calm interfaces, ships on time.',
  description:
    'Portfolio of Himanshu Raj Sharma — early-career full-stack developer (Next.js, React, Node, MongoDB, cloud) building freelance websites, apps, and tools for businesses and NGOs.',
  /**
   * Base city. Dehradun is where the B.Tech was completed (DIT University);
   * Gaya is the hometown and where the earlier Diploma was taken. The base
   * city is what the site, the SEO metadata and the JSON-LD `PostalAddress`
   * all report — keep them sourced from here so they can never drift apart.
   */
  location: 'Dehradun, India',
  hometown: 'Gaya, Bihar',
  email: 'rajhimanshu5522@gmail.com',
  phone: '+91-8529762940',
  url: env.NEXT_PUBLIC_SITE_URL,
  social: {
    github: 'https://github.com/himanshu-raj-sharma',
    /**
     * The LinkedIn handle is unverified. It is kept out of the JSON-LD
     * `sameAs` array (see `src/components/seo/JsonLd.tsx`) because a wrong
     * handle in structured data is worse than no handle at all — it actively
     * misidentifies the person to search engines.
     */
    linkedin: 'https://www.linkedin.com/in/himanshu-raj-sharma',
    instagram: 'https://www.instagram.com/gurillawarfare',
  },
  availability: {
    status: 'available' as 'available' | 'limited' | 'unavailable',
    label: 'Open to freelance and full-time roles',
  },
  resumeUrl: '/resume.pdf',
  /**
   * OG image is generated at build time by src/app/opengraph-image.tsx via
   * Next.js `ImageResponse`. Next.js auto-generates the route at
   * /opengraph-image and injects the matching <meta> tags, so this path
   * points at the generated asset rather than a file in /public.
   */
  ogImage: '/opengraph-image',
  bookingUrl: undefined as string | undefined,
} as const;

export const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#projects', label: 'Work' },
  { href: '#process', label: 'Process' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
] as const;