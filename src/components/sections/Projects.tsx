'use client';

import { useMemo, useState } from 'react';
import { ArrowUpRight, Filter } from 'lucide-react';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Section, SectionHeading } from '@/components/ui/Section';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { ProjectCover } from '@/components/ui/ProjectCover';
import { projects, projectCategories } from '@content/projects';
import type { ProjectCategory } from '@content/projects';
import { cn } from '@/lib/utils';

export function Projects() {
  const [filter, setFilter] = useState<ProjectCategory | 'all'>('all');
  const filtered = useMemo(
    () => (filter === 'all' ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  );
  return (
    <Section id="projects" density="tight">
      <Container size="lg">
        <SectionHeading
          caption="Selected work"
          title={
            <>
              A few things
              <br />
              <span className="text-text-secondary">I&apos;ve shipped.</span>
            </>
          }
          description="Filter by category. Case studies have detailed write-ups."
        />

        <div
          className="mt-stack-y flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter projects by category"
        >
          <span className="mono-caption mr-2">
            <Filter size={11} className="mr-1 inline-block" /> Filter
          </span>
          {projectCategories.map((c) => {
            const isActive = filter === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setFilter(c.id)}
                aria-pressed={isActive}
                className={cn(
                  'inline-flex h-11 items-center rounded-full border px-4 text-xs transition-colors duration-150',
                  isActive
                    ? 'border-[color-mix(in_oklch,var(--accent-1)_60%,transparent)] bg-[color-mix(in_oklch,var(--accent-1)_14%,transparent)] text-text-primary'
                    : 'border-line text-text-secondary hover:text-text-primary',
                )}
                data-cursor="Filter"
              >
                {c.label}
              </button>
            );
          })}
        </div>

        <ul key={filter} className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((p, i) => (
            <li key={p.slug} className="animate-fade-up" style={{ animationDelay: `${i * 60}ms` }}>
              <ProjectCard
                index={i}
                slug={p.slug}
                title={p.title}
                subtitle={p.subtitle}
                year={p.year}
                category={p.category}
                summary={p.summary}
                stack={p.stack}
                links={p.links}
                cover={p.cover}
              />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

function ProjectCard({
  index,
  slug,
  title,
  subtitle,
  year,
  category,
  summary,
  stack,
  links,
  cover,
}: {
  index: number;
  slug: string;
  title: string;
  subtitle: string;
  year: string;
  category: ProjectCategory;
  summary: string;
  stack: string[];
  links: { label: string; href: string }[];
  cover?: string;
}) {
  const offset = index % 3 === 1;
  return (
    <GlassCard
      variant="interactive"
      spotlight
      className={cn(
        'group relative flex h-full flex-col overflow-hidden p-7',
        // Resting stagger offset lives in a CSS var so `.glass-interactive`'s
        // hover lift composes with it instead of overriding it.
        offset && 'md:[--card-offset:2.5rem]',
      )}
      data-cursor="View"
    >
      <Link href={`/projects/${slug}`} aria-label={`Read case study: ${title}`} className="mb-6 block">
        <ProjectCover slug={slug} title={title} category={category} year={year} cover={cover} />
      </Link>
      <div className="flex items-center justify-between">
        <Badge tone="accent">{category.replace('-', ' / ')}</Badge>
        <span className="mono-caption">{year}</span>
      </div>
      <h3 className="display-sm mt-6 text-2xl text-text-primary md:text-3xl">{title}</h3>
      <p className="mt-2 text-sm text-text-secondary md:text-base">{subtitle}</p>
      <p className="mt-5 text-[15px] leading-relaxed text-text-secondary">{summary}</p>
      <ul className="mt-5 flex flex-wrap gap-2">
        {stack.map((tech) => (
          <li
            key={tech}
            className="mono-caption rounded-full border border-line bg-[color-mix(in_oklch,var(--glass-bg)_120%,transparent)] px-2.5 py-1 text-[10px]"
          >
            {tech}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex items-center justify-between pt-8">
        <Link href={`/projects/${slug}`} className="link-arrow text-sm text-text-primary">
          Read case study <ArrowUpRight size={14} />
        </Link>
        {links.length > 0 && (
          <span className="flex items-center gap-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="link-arrow text-xs text-text-secondary"
                aria-label={`${title}: ${link.label}`}
              >
                {link.label} <ArrowUpRight size={12} />
              </a>
            ))}
          </span>
        )}
      </div>
    </GlassCard>
  );
}
