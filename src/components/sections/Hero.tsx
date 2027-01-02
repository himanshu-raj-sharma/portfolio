'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { GlassLinkButton } from '@/components/ui/GlassButton';
import { Badge } from '@/components/ui/Badge';
import { siteConfig } from '@content/site';
import { motionTokens } from '@/lib/motion-tokens';
import { onSiteReady } from '@/lib/site-ready';

function SplitHeadline({ text, ready }: { text: string; ready: boolean }) {
  const words = text.split(' ');
  return (
    <h1 className="display text-hero text-text-primary">
      <span className="-mb-2 block overflow-hidden pb-2">
        {words.map((word, i) => (
          <motion.span
            key={`${word}-${i}`}
            className="inline-block"
            initial={{ y: '110%', opacity: 0 }}
            animate={ready ? { y: '0%', opacity: 1 } : { y: '110%', opacity: 0 }}
            transition={{
              duration: 0.6,
              ease: motionTokens.easing.expressive,
              delay: 0.05 + i * 0.06,
            }}
          >
            {word}
            {i < words.length - 1 ? <span className="inline-block">&nbsp;</span> : null}
          </motion.span>
        ))}
      </span>
    </h1>
  );
}

export function Hero() {
  // The preloader covers the first paint — hold the entrance animation until
  // the curtain lifts, otherwise it plays out unseen behind the overlay.
  const [ready, setReady] = useState(false);
  useEffect(() => {
    onSiteReady(() => setReady(true));
    // Safety net: never leave the hero hidden if the signal is missed.
    const fallback = window.setTimeout(() => setReady(true), 4000);
    return () => window.clearTimeout(fallback);
  }, []);

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 8 },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 },
    transition: { duration: 0.4, ease: motionTokens.easing.primary, delay },
  });

  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden pt-8 pb-24 md:pt-16 md:pb-32"
    >
      <Container size="lg" className="relative z-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-9">
            <motion.div {...rise(0)} className="mb-6 flex items-center gap-3">
              <Badge>
                <span className="mr-1 inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent-1)]" />
                {siteConfig.availability.label}
              </Badge>
              <span className="mono-caption hidden md:inline">{siteConfig.location}</span>
            </motion.div>

            <div id="hero-title">
              <p className="mono-caption mb-4">{siteConfig.role}</p>
              <SplitHeadline text={siteConfig.name} ready={ready} />
            </div>

            <motion.p {...rise(0.2)} className="lead mt-8 max-w-2xl text-lg md:text-xl">
              {siteConfig.tagline}
            </motion.p>

            <motion.div {...rise(0.35)} className="mt-10 flex flex-wrap items-center gap-3">
              <GlassLinkButton as="a" href="#contact" size="lg" variant="primary">
                Hire me <ArrowRight size={16} strokeWidth={1.5} />
              </GlassLinkButton>
              <GlassLinkButton as="a" href="#projects" size="lg" variant="secondary">
                View work
              </GlassLinkButton>
            </motion.div>

            <motion.div
              {...rise(0.5)}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href={siteConfig.resumeUrl}
                className="link-arrow text-sm text-text-secondary"
                data-cursor="Download"
              >
                <Download size={16} strokeWidth={1.5} /> Resume
              </a>
              <span aria-hidden className="h-4 w-px bg-line" />
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-bg-elevated text-text-secondary transition-colors duration-150 hover:text-text-primary"
                data-cursor="Visit"
              >
                <Github size={16} strokeWidth={1.5} />
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-bg-elevated text-text-secondary transition-colors duration-150 hover:text-text-primary"
                data-cursor="Visit"
              >
                <Linkedin size={16} strokeWidth={1.5} />
              </a>
            </motion.div>
          </div>

          <div className="hidden md:col-span-3 md:block">
            <motion.aside
              initial={{ opacity: 0, y: 8 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              transition={{ duration: 0.4, delay: 0.35, ease: motionTokens.easing.primary }}
              className="sticky top-32 rounded-xl border border-line bg-bg-elevated p-6"
            >
              <p className="mono-caption">Currently</p>
              <p className="mt-2 text-sm leading-relaxed text-text-primary">
                Building <span className="font-medium">Niyuvia</span>. A multi-tenant AI
                applicant tracking SaaS. Schema-validated LLM extraction, pgvector semantic
                matching.
              </p>
              <hr className="my-5 border-line" />
              <p className="mono-caption">Open to</p>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                AI engineering and full-time roles, select freelance builds, long-term product
                partnerships.
              </p>
            </motion.aside>
          </div>
        </div>
      </Container>
    </section>
  );
}
