import { ArrowRight, Download, Github, Linkedin } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { GlassLinkButton } from '@/components/ui/GlassButton';
import { Badge } from '@/components/ui/Badge';
import { siteConfig } from '@content/site';

function SplitHeadline({ text }: { text: string }) {
  const words = text.split(' ');
  return (
    <h1 className="display text-hero text-text-primary">
      <span className="-mb-2 block overflow-hidden pb-2">
        {words.map((word, i) => (
          <span
            key={`${word}-${i}`}
            className={
              i === words.length - 1
                ? 'accent-gradient inline-block animate-fade-up'
                : 'inline-block animate-fade-up'
            }
            style={{ animationDelay: `${50 + i * 60}ms` }}
          >
            {word}
            {i < words.length - 1 ? <span className="inline-block">&nbsp;</span> : null}
          </span>
        ))}
      </span>
    </h1>
  );
}

const STEP_COLORS = ['#8b5cf6', '#6366f1', '#22d3ee', '#fb7185'] as const;

const PIPELINE = [
  { label: 'Resume ingestion', note: 'Arq queue, Redis' },
  { label: 'Schema-validated extraction', note: 'PII redacted first' },
  { label: 'pgvector matching', note: 'Scored per requirement' },
  { label: 'Evidence for recruiter', note: 'Human decides' },
] as const;

const EVIDENCE_ROWS = [
  { label: 'Role requirements', width: '86%', color: '#8b5cf6' },
  { label: 'Skills evidence', width: '64%', color: '#6366f1' },
  { label: 'Resume signals', width: '92%', color: '#22d3ee' },
] as const;

/**
 * HeroVisual — CSS-only 3D product moment: a tilted frosted-glass matching
 * card over a rotating orbit ring with floating feature chips. Transforms
 * only (no JS animation loop), and the global reduced-motion CSS block
 * freezes it for reduced-motion users.
 */
function HeroVisual() {
  return (
    <div className="relative h-72 [perspective:1100px]" aria-hidden>
      <span className="visually-hidden">
        Preview of the Niyuvia matching view. Each requirement shows evidence bars. A human makes
        the final decision.
      </span>
      {/* Glow */}
      <div className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.45),transparent_70%)] blur-2xl" />
      {/* Orbit ring */}
      <div className="absolute inset-0 grid place-items-center">
        <div className="h-64 w-64 animate-spin-slow rounded-full border border-dashed border-[color-mix(in_oklch,var(--accent-1)_45%,transparent)]" />
      </div>
      <div className="absolute left-1/2 top-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[color-mix(in_oklch,var(--accent-2)_30%,transparent)] [transform:translate(-50%,-50%)_rotateX(68deg)]" />
      {/* Tilted glass card */}
      <div className="absolute inset-x-2 top-12 [transform:rotateY(-18deg)_rotateX(7deg)]">
        <div className="glass animate-float rounded-2xl p-5">
          <p className="mono-caption" style={{ color: 'var(--accent-2)' }}>
            Match evidence
          </p>
          <ul className="mt-4 space-y-4">
            {EVIDENCE_ROWS.map((row) => (
              <li key={row.label}>
                <span className="mb-1.5 flex items-center justify-between text-xs text-text-secondary">
                  <span>{row.label}</span>
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: row.color }} />
                </span>
                <span className="block h-1.5 overflow-hidden rounded-full bg-[color-mix(in_oklch,var(--text-primary)_12%,transparent)]">
                  <span
                    className="block h-full rounded-full"
                    style={{ width: row.width, background: row.color }}
                  />
                </span>
              </li>
            ))}
          </ul>
          <p className="mono-caption mt-5">Human decides</p>
        </div>
      </div>
      {/* Floating chips */}
      <span className="glass !absolute right-0 top-0 z-10 flex animate-float-slow items-center gap-2 rounded-full px-3 py-2 text-xs font-medium text-text-primary">
        <span className="h-1.5 w-1.5 rounded-full" style={{ background: '#22d3ee' }} />
        pgvector matching
      </span>
      <span className="glass !absolute bottom-0 left-0 z-10 flex animate-float items-center gap-2 rounded-full px-3 py-2 text-xs font-medium text-text-primary [animation-delay:-2s]">
        <span className="h-1.5 w-1.5 rounded-full" style={{ background: '#fb7185' }} />
        PII redacted
      </span>
      <span className="glass !absolute bottom-14 right-0 z-10 flex animate-float-slow items-center gap-2 rounded-full px-3 py-2 text-xs font-medium text-text-primary [animation-delay:-5s]">
        <span className="h-1.5 w-1.5 rounded-full" style={{ background: '#8b5cf6' }} />
        Schema-validated
      </span>
    </div>
  );
}

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden pb-24 pt-8 md:pb-32 md:pt-16"
    >
      <Container size="lg" className="relative z-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-9">
            <div className="mb-6 flex animate-fade-up items-center gap-3">
              <Badge>
                <span className="mr-1 inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent-1)]" />
                {siteConfig.availability.label}
              </Badge>
              <span className="mono-caption hidden md:inline">{siteConfig.location}</span>
            </div>

            <div id="hero-title">
              <p className="mono-caption mb-4">{siteConfig.role}</p>
              <SplitHeadline text={siteConfig.name} />
            </div>

            <p
              className="lead mt-8 max-w-2xl animate-fade-up text-lg md:text-xl"
              style={{ animationDelay: '200ms' }}
            >
              {siteConfig.tagline}
            </p>

            <div
              className="mt-10 flex animate-fade-up flex-wrap items-center gap-3"
              style={{ animationDelay: '350ms' }}
            >
              <GlassLinkButton as="a" href="#contact" size="lg" variant="primary">
                Hire me <ArrowRight size={16} strokeWidth={1.5} />
              </GlassLinkButton>
              <GlassLinkButton as="a" href="#projects" size="lg" variant="secondary">
                View work
              </GlassLinkButton>
            </div>

            <div
              className="mt-8 flex animate-fade-up flex-wrap items-center gap-4"
              style={{ animationDelay: '500ms' }}
            >
              <a href={siteConfig.resumeUrl} className="link-arrow text-sm text-text-secondary">
                <Download size={16} strokeWidth={1.5} /> Resume
              </a>
              <span aria-hidden className="h-4 w-px bg-line" />
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-bg-elevated text-text-secondary transition-colors duration-150 hover:text-text-primary"
              >
                <Github size={16} strokeWidth={1.5} />
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-bg-elevated text-text-secondary transition-colors duration-150 hover:text-text-primary"
              >
                <Linkedin size={16} strokeWidth={1.5} />
              </a>
            </div>
          </div>

          <div className="hidden md:col-span-3 md:block">
            <div
              className="sticky top-24 flex animate-fade-up flex-col gap-4"
              style={{ animationDelay: '350ms' }}
            >
              <HeroVisual />
              <aside className="glass rounded-xl p-6">
                <p className="mono-caption">Currently</p>
                <p className="mt-2 text-sm leading-relaxed text-text-primary">
                  Building <span className="font-medium">Niyuvia</span>. A multi-tenant AI applicant
                  tracking SaaS. Schema-validated LLM extraction, pgvector semantic matching.
                </p>
                <hr className="my-5 border-line" />
                <p className="mono-caption">Open to</p>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  AI engineering and full-time roles, select freelance builds, long-term product
                  partnerships.
                </p>
              </aside>
            </div>
          </div>
        </div>

        <div
          className="mt-16 animate-fade-up border-t border-line pt-6"
          style={{ animationDelay: '650ms' }}
        >
          <p className="mono-caption mb-4">How Niyuvia processes a resume</p>
          <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PIPELINE.map((step, i) => (
              <li key={step.label} className="flex items-start gap-3">
                <span
                  aria-hidden
                  className="mt-1.5 h-2.5 w-2.5 flex-shrink-0 rounded-[3px]"
                  style={{ background: STEP_COLORS[i] }}
                />
                <span>
                  <span className="block text-sm font-medium text-text-primary">{step.label}</span>
                  <span className="mono-caption mt-0.5 block">{step.note}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
