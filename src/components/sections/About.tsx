import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { Section, SectionHeading } from '@/components/ui/Section';
import { GlassCard } from '@/components/ui/GlassCard';
import { Reveal } from '@/components/ui/Reveal';
import { aboutParagraphs, aboutStats } from '@content/about';

export function About() {
  return (
    <Section id="about">
      <Container size="lg">
        <SectionHeading
          caption="About"
          title={
            <>
              Backend engineer
              <br />
              <span className="text-text-secondary">Shipping AI products</span>
            </>
          }
          description="Introduction, current product, and working method"
        />

        <div className="mt-block-y grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <Reveal>
              <p className="display-sm text-2xl leading-relaxed text-text-primary md:text-3xl">
                {aboutParagraphs.lead}
              </p>
            </Reveal>
            <Reveal delay={120}>
              <p className="body-text mt-6 text-base text-text-secondary md:text-lg">
                {aboutParagraphs.body}
              </p>
            </Reveal>
          </div>

          <div className="md:col-span-5">
            <Reveal>
              <GlassCard variant="elevated" spotlight className="p-6">
                <div className="mono-caption">Portrait</div>
                <div className="relative mt-4 aspect-[4/5] w-full overflow-hidden rounded-2xl border border-line">
                  <Image
                    src="/portrait.jpg"
                    alt="Himanshu Raj"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 40vw"
                  />
                </div>
              </GlassCard>
            </Reveal>
          </div>
        </div>

        <div className="mt-stack-y grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
          {aboutStats.map((s) => (
            <Reveal key={s.label}>
              <GlassCard variant="interactive" className="p-5" data-cursor="Read">
                <p className="mono-caption">{s.label}</p>
                <p className="display-sm mt-3 text-3xl text-text-primary md:text-4xl">{s.value}</p>
                <p className="mt-2 text-xs text-text-muted">{s.note}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
