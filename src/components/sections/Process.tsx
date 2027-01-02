import { Container } from '@/components/ui/Container';
import { Section, SectionHeading } from '@/components/ui/Section';
import { GlassCard } from '@/components/ui/GlassCard';
import { Reveal } from '@/components/ui/Reveal';
import { processSteps } from '@content/process';

export function Process() {
  return (
    <Section id="process">
      <Container size="lg">
        <SectionHeading
          caption="Process"
          title={
            <>
              How a project runs
              <br />
              <span className="text-text-secondary">Three stages</span>
            </>
          }
          description="Written scope and price before kickoff. A working demo every week."
        />

        <div className="mt-block-y grid grid-cols-1 gap-5 md:grid-cols-3">
          {processSteps.map((s, i) => (
            <Reveal key={s.title} delay={i * 80}>
              <GlassCard variant="interactive" className="h-full p-6" spotlight>
                <h3 className="display-sm text-xl text-text-primary">{s.title}</h3>
                <p className="body-text mt-3 text-sm text-text-secondary">{s.body}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}