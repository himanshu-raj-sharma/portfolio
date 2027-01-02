'use client';

import { ArrowUpRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Section, SectionHeading } from '@/components/ui/Section';
import { GlassCard } from '@/components/ui/GlassCard';
import { Reveal } from '@/components/ui/Reveal';
import { services } from '@content/services';
import { prefillContactType } from '@/lib/contact-prefill';
import { scrollToSection } from '@/lib/utils';

const TILE_GRADIENTS = [
  'bg-[linear-gradient(135deg,#8b5cf6,#d946ef)]',
  'bg-[linear-gradient(135deg,#2563eb,#06b6d4)]',
  'bg-[linear-gradient(135deg,#f59e0b,#f43f5e)]',
] as const;

export function Services() {
  return (
    <Section id="services" density="tight">
      <Container size="lg">
        <SectionHeading
          caption="Services"
          title={
            <>
              Three service areas
              <br />
              <span className="text-text-secondary">Engineering only</span>
            </>
          }
          description="Fixed scope with a written estimate before kickoff. Weekly demos during the build. Select a service to pre-fill the contact form."
        />

        <div className="mt-block-y grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.id} delay={i * 60}>
                <GlassCard
                  variant="interactive"
                  spotlight
                  className="group flex h-full flex-col p-7"
                  data-cursor="Open"
                >
                  <div className="flex items-start justify-between">
                    <span
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-xl text-white shadow-lg shadow-black/25 ${TILE_GRADIENTS[i % TILE_GRADIENTS.length]}`}
                    >
                      <Icon size={20} strokeWidth={1.5} />
                    </span>
                  </div>

                  <h3 className="display-sm mt-6 text-2xl text-text-primary">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary md:text-base">
                    {s.description}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {s.deliverables.map((d) => (
                      <li
                        key={d}
                        className="rounded-full border border-line bg-[color-mix(in_oklch,var(--glass-bg)_120%,transparent)] px-2.5 py-1 text-[11px] text-text-secondary"
                      >
                        {d}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#contact"
                    onClick={(e) => {
                      // Prefill the form in place — no page reload, no query
                      // string left behind in the URL.
                      e.preventDefault();
                      prefillContactType(s.id);
                      scrollToSection('contact');
                    }}
                    className="link-arrow mt-7 self-start text-sm text-text-primary"
                  >
                    Start a project <ArrowUpRight size={14} />
                  </a>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}