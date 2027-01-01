import { Award, BadgeCheck } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Section, SectionHeading } from '@/components/ui/Section';
import { GlassCard } from '@/components/ui/GlassCard';
import { Reveal } from '@/components/ui/Reveal';
import {
  certificationGroups,
  professionalQualification,
} from '@content/certifications';

export function Certifications() {
  return (
    <Section id="certifications" density="tight">
      <Container size="lg">
        <SectionHeading
          number="07"
          caption="Credentials"
          title={
            <>
              Certified,
              <br />
              <span className="bg-[linear-gradient(120deg,var(--accent-2),var(--accent-1))] bg-clip-text text-transparent">
                not just claimed.
              </span>
            </>
          }
          description="Provider programmes and a government teaching eligibility test — the stack behind the stack."
        />

        <div className="mt-block-y grid grid-cols-1 gap-5 md:grid-cols-2">
          {certificationGroups.map((group, i) => (
            <Reveal key={group.issuer} delay={i * 60}>
              <GlassCard variant="interactive" className="h-full p-6" spotlight>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="display-sm text-xl text-text-primary">{group.issuer}</h3>
                    <p className="mono-caption mt-1">{group.caption}</p>
                  </div>
                  <span className="glass inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-2xl">
                    <Award size={18} strokeWidth={1.6} />
                  </span>
                </div>
                <ul className="mt-5 space-y-2.5">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-text-secondary">
                      <span className="mt-2 inline-block h-1 w-3 flex-shrink-0 rounded-full bg-[var(--accent-2)]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </Reveal>
          ))}

          <Reveal delay={certificationGroups.length * 60}>
            <GlassCard variant="elevated" className="h-full p-6" spotlight>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="display-sm text-xl text-text-primary">
                    Professional Qualification
                  </h3>
                  <p className="mono-caption mt-1">Teaching eligibility · {professionalQualification.year}</p>
                </div>
                <span className="glass inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-2xl">
                  <BadgeCheck size={18} strokeWidth={1.6} />
                </span>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-text-secondary">
                {professionalQualification.label}
              </p>
              <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-[color-mix(in_oklch,var(--accent-1)_45%,transparent)] bg-[color-mix(in_oklch,var(--accent-1)_12%,transparent)] px-3 py-1 text-xs text-text-primary">
                <BadgeCheck size={12} /> {professionalQualification.status}
              </p>
            </GlassCard>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
