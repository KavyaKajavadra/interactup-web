import type { ReactNode } from 'react';

export type BadgeTone = 'indigo' | 'emerald' | 'amber' | 'coral' | 'neutral';

interface BadgeProps {
  tone?: BadgeTone;
  pulse?: boolean;
  className?: string;
  children: ReactNode;
}

const TONE_CLASSES: Record<BadgeTone, string> = {
  indigo:
    'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] border-[var(--accent-primary)]/25',
  emerald:
    'bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald)] border-[var(--accent-emerald)]/25',
  amber:
    'bg-[var(--accent-amber-soft)] text-[var(--accent-amber)] border-[var(--accent-amber)]/25',
  coral:
    'bg-[var(--accent-coral-soft)] text-[var(--accent-coral)] border-[var(--accent-coral)]/25',
  neutral:
    'bg-[var(--bg-muted)] text-[var(--ink-secondary)] border-[var(--border-subtle)]',
};

export function Badge({
  tone = 'neutral',
  pulse = false,
  className = '',
  children,
}: BadgeProps) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium tracking-wide whitespace-nowrap max-w-full ${TONE_CLASSES[tone]} ${className}`}
    >
      {pulse && (
        <span className="relative flex h-2 w-2" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-current" />
        </span>
      )}
      {children}
    </span>
  );
}
