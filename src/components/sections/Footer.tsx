'use client';

import Link from 'next/link';
import { Fragment, useRef } from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { GlassCard } from '@/components/ui/GlassCard';
import { siteConfig, navLinks, footerNameLines } from '@content/site';
import { useFitText } from '@/lib/use-fit-text';
import { cn } from '@/lib/utils';

export function Footer() {
  const year = new Date().getFullYear();
  const mastheadRef = useRef<HTMLDivElement>(null);
  const mastheadSize = useFitText(mastheadRef);

  return (
    <footer className="relative mt-32 pb-10 pt-20">
      <Container size="lg">
        <GlassCard
          variant="elevated"
          spotlight
          className="relative overflow-hidden p-10 md:p-16"
        >
          {/* Giant name masthead.

              The type is sized by `useFitText`, which measures the real
              advance width of the name and solves for the font size that
              makes the widest line span the card exactly. The previous
              `vw` sizing was blind to both the length of the name and the
              width of the capped card, so the name wrapped onto extra
              lines and spilled out of the glass card.

              `19cqw` is the CSS fallback: 1 / 5.26em, the width of the
              longest line ("Raj Sharma") in Fraunces 600 at -0.04em
              tracking. The runtime measurement corrects it if the name or
              the display face ever changes. */}
          <div ref={mastheadRef} className="relative [container-type:inline-size]">
            <h2
              className="display relative z-10 select-none text-center leading-[0.85] tracking-tightest text-[19cqw]"
              style={mastheadSize ? { fontSize: `${mastheadSize}px` } : undefined}
            >
              {footerNameLines.map((line, index) => (
                <Fragment key={line}>
                  <span
                    data-fit-line
                    className={cn(
                      'block whitespace-nowrap',
                      // The first word is the visible colour-shifting block;
                      // the rest is dimmed so the oversized name stays
                      // readable on smaller screens. `text-text-muted` is used
                      // without an alpha modifier on purpose: Tailwind cannot
                      // inject an alpha into a `var()`-based colour, so
                      // `text-text-muted/70` silently renders as the
                      // inherited primary colour.
                      index === 0 ? 'spotlight text-text-primary' : 'text-text-muted',
                    )}
                  >
                    {line}
                  </span>
                  {/* Keeps the heading readable as one name — the lines are
                      block boxes, so the space collapses out of the layout
                      but still separates the words for assistive tech. */}
                  {index < footerNameLines.length - 1 ? ' ' : null}
                </Fragment>
              ))}
            </h2>
          </div>

          <div className="relative z-10 mt-12 grid grid-cols-2 gap-10 md:grid-cols-4">
            <div>
              <p className="mono-caption">Pages</p>
              <ul className="mt-3 space-y-2 text-sm">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      className="text-text-secondary hover:text-text-primary"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
                <li>
                  <Link
                    href="/projects"
                    className="text-text-secondary hover:text-text-primary"
                  >
                    All work
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <p className="mono-caption">Elsewhere</p>
              <ul className="mt-3 space-y-2 text-sm">
                {siteConfig.social.github && (
                  <li>
                    <a
                      href={siteConfig.social.github}
                      target="_blank"
                      rel="noreferrer"
                      className="text-text-secondary hover:text-text-primary"
                    >
                      GitHub
                    </a>
                  </li>
                )}
                {siteConfig.social.linkedin && (
                  <li>
                    <a
                      href={siteConfig.social.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="text-text-secondary hover:text-text-primary"
                    >
                      LinkedIn
                    </a>
                  </li>
                )}
                <li>
                  <a href="#contact" className="text-text-secondary hover:text-text-primary">
                    Contact form
                  </a>
                </li>
              </ul>
            </div>
            <div className="col-span-2 md:col-span-2">
              <p className="mono-caption">Get the resume</p>
              <p className="mt-3 max-w-sm text-sm text-text-secondary">
                A short PDF with the same info as this site, formatted for inboxes and ATS.
              </p>
              <a
                href={siteConfig.resumeUrl}
                className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-text-primary underline-offset-4 hover:underline"
              >
                Download resume →
              </a>
            </div>
          </div>

          <div className="relative z-10 mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-xs text-text-muted">
            <p>
              © {year} {siteConfig.name}. Built in {siteConfig.location.split(',')[0]} — ships
              from anywhere.
            </p>
            <div className="flex items-center gap-3">
              {siteConfig.social.github && (
                <a
                  href={siteConfig.social.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line"
                >
                  <Github size={13} />
                </a>
              )}
              {siteConfig.social.linkedin && (
                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line"
                >
                  <Linkedin size={13} />
                </a>
              )}
              <a
                href={`mailto:${siteConfig.email}`}
                aria-label="Email"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line"
              >
                <Mail size={13} />
              </a>
              <a
                href="#main"
                aria-label="Back to top"
                className="ml-2 inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-text-secondary hover:text-text-primary"
              >
                Top <ArrowUp size={12} />
              </a>
            </div>
          </div>
        </GlassCard>
      </Container>
    </footer>
  );
}