import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  children?: ReactNode;
  tone?: 'default' | 'accent';
};

export function Badge({ className, children, tone = 'default', ...rest }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border border-line bg-bg-elevated px-3 py-1 text-xs font-normal text-text-secondary',
        tone === 'accent' && 'text-text-primary',
        className,
      )}
      {...rest}
    >
      {children}
    </span>
  );
}