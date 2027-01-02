import Image from 'next/image';
import { cn } from '@/lib/utils';

const GRADIENTS: Record<string, string> = {
  niyuvia: 'linear-gradient(135deg, #7c3aed 0%, #2563eb 55%, #06b6d4 100%)',
  'acfm-net': 'linear-gradient(135deg, #0891b2 0%, #059669 60%, #84cc16 100%)',
  'punyakart-foundation': 'linear-gradient(135deg, #f59e0b 0%, #f43f5e 100%)',
};

const FALLBACKS = [
  'linear-gradient(135deg, #7c3aed 0%, #2563eb 55%, #06b6d4 100%)',
  'linear-gradient(135deg, #0891b2 0%, #059669 60%, #84cc16 100%)',
  'linear-gradient(135deg, #f59e0b 0%, #f43f5e 100%)',
];

function gradientFor(slug: string): string {
  const known = GRADIENTS[slug];
  if (known) return known;
  let hash = 0;
  for (let i = 0; i < slug.length; i++) hash = (hash * 31 + slug.charCodeAt(i)) >>> 0;
  return FALLBACKS[hash % FALLBACKS.length] ?? 'linear-gradient(135deg, #7c3aed, #2563eb)';
}

function monogramFor(title: string): string {
  const words = title.trim().split(/\s+/).filter(Boolean);
  const first = words[0] ?? '';
  const second = words[1] ?? '';
  if (words.length >= 2) return ((first[0] ?? '') + (second[0] ?? '')).toUpperCase();
  // Single token (e.g. "Niyuvia", "ACFM-Net"): first two letters.
  return first.slice(0, 2).toUpperCase();
}

type ProjectCoverProps = {
  slug: string;
  title: string;
  category: string;
  year: string;
  cover?: string;
  large?: boolean;
  className?: string;
};

/**
 * ProjectCover — renders the project's cover image when `cover` is set in
 * content, otherwise a designed gradient panel (per-project gradient,
 * monogram, orbit rings). Drop a real screenshot at the `cover` path in
 * `public/` and it takes over everywhere with no component changes.
 */
export function ProjectCover({ slug, title, category, year, cover, large = false, className }: ProjectCoverProps) {
  return (
    <div
      className={cn(
        'group/cover relative overflow-hidden rounded-xl border border-line',
        large ? 'aspect-[21/9]' : 'aspect-[16/10]',
        className,
      )}
    >
      {cover ? (
        <Image
          src={cover}
          alt={`${title} — project cover`}
          fill
          priority={large}
          sizes={large ? '(max-width: 768px) 100vw, 896px' : '(max-width: 768px) 100vw, 50vw'}
          className="object-cover transition-transform duration-300 group-hover/cover:scale-[1.03]"
        />
      ) : (
        <div className="absolute inset-0" style={{ background: gradientFor(slug) }} aria-hidden>
          <div className="absolute -right-10 -top-14 h-44 w-44 rounded-full border border-white/25 transition-transform duration-300 group-hover/cover:scale-110" />
          <div className="absolute -bottom-16 -left-8 h-40 w-40 rounded-full border border-white/20 transition-transform duration-300 group-hover/cover:scale-110" />
          <div className="absolute right-16 top-8 h-2 w-2 rounded-[2px] bg-white/70" />
          <div className="absolute bottom-10 left-14 h-1.5 w-1.5 rounded-[2px] bg-white/60" />
          <div className="absolute inset-0 grid place-items-center">
            <span className={cn('display text-white/95', large ? 'text-8xl' : 'text-6xl')}>
              {monogramFor(title)}
            </span>
          </div>
          <span className="mono-caption absolute bottom-3 left-4 text-white/85">
            {category.replace('-', ' / ')} · {year}
          </span>
          <span className="mono-caption absolute bottom-3 right-4 text-white/85">{title}</span>
        </div>
      )}
    </div>
  );
}
