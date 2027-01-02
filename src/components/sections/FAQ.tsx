'use client';

import { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Section, SectionHeading } from '@/components/ui/Section';
import { GlassCard } from '@/components/ui/GlassCard';
import { Reveal } from '@/components/ui/Reveal';
import { faqs } from '@content/faq';
import { cn } from '@/lib/utils';

export function FAQ() {
  const [active, setActive] = useState<number | null>(0);
  const baseId = useId();

  return (
    <Section id="faq" aria-labelledby="faq-heading" density="tight">
      <Container size="lg">
        <SectionHeading
          caption="FAQ"
          titleId="faq-heading"
          title={
            <>
              Questions
              <br />
              <span className="text-text-secondary">Pricing, stack, timelines</span>
            </>
          }
        />

        <div className="mt-block-y max-w-3xl">
          {faqs.map((f, i) => {
            const open = active === i;
            const headingId = `${baseId}-q-${i}`;
            const panelId = `${baseId}-p-${i}`;
            return (
              <Reveal key={f.question} delay={i * 50}>
                <GlassCard className="mb-3 p-0">
                  <h3 id={headingId} className="m-0">
                    <button
                      type="button"
                      onClick={() => setActive(open ? null : i)}
                      className="flex w-full items-center justify-between gap-6 px-5 py-5 text-left"
                      aria-expanded={open}
                      aria-controls={panelId}
                    >
                      <span className="text-base font-medium text-text-primary md:text-lg">
                        {f.question}
                      </span>
                      <span
                        className={cn(
                          'inline-flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border border-line transition-transform duration-200',
                          open && 'rotate-180',
                        )}
                        aria-hidden
                      >
                        <ChevronDown size={14} />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={headingId}
                    className={cn(
                      'grid transition-[grid-template-rows,opacity] duration-200 ease-primary',
                      open
                        ? 'opacity-100 [grid-template-rows:1fr]'
                        : 'opacity-0 [grid-template-rows:0fr]',
                    )}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 pb-5 text-sm leading-relaxed text-text-secondary md:text-base">
                        {f.answer}
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
