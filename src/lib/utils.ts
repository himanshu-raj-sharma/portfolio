import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** Tailwind-aware class merger. */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * Format a Date as "Mon YYYY" — for education / experience timelines.
 *
 * Uses an en dash with surrounding spaces, matching the typographic style
 * used across the site.
 */
export function formatRange(start: string, end: string | 'Present'): string {
  return `${start} – ${end}`;
}

/**
 * Clamp a number into the `[min, max]` range.
 *
 * Used to keep scroll-linked parallax offsets inside a sane band so a card
 * never drifts far enough to collide with the surrounding layout.
 */
export const clamp = (n: number, min: number, max: number): number =>
  Math.max(min, Math.min(max, n));

/** Tiny id for form keys. */
export const makeId = (prefix = 'id'): string =>
  `${prefix}-${Math.random().toString(36).slice(2, 9)}`;

/** Sleep helper used in tests and throttled effects. */
export const sleep = (ms: number): Promise<void> => new Promise((res) => setTimeout(res, ms));

/** Scroll to a section by id, offset for the fixed navbar. Native smooth scroll. */
export function scrollToSection(id: string, offset = -96): void {
  if (typeof document === 'undefined') return;
  const target = document.getElementById(id);
  if (!target) return;
  const top = target.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({ top, behavior: 'smooth' });
}
