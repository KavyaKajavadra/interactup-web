import type { HTMLAttributes, ReactNode } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  tone?: 'default' | 'muted' | 'obsidian';
  interactive?: boolean;
  padding?: 'sm' | 'md' | 'lg' | 'none';
  children: ReactNode;
}

const TONE_MAP = {
  default:
    'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--ink-primary)] shadow-[var(--shadow-card)]',
  muted:
    'bg-[var(--bg-muted)] border-[var(--border-subtle)] text-[var(--ink-primary)]',
  obsidian:
    'bg-[#090d16] border-[#1e293b] text-slate-50 shadow-[var(--shadow-elevated)]',
};

const PAD_MAP = {
  none: '',
  sm: 'p-4',
  md: 'p-5 sm:p-6',
  lg: 'p-6 sm:p-8',
};

export function Card({
  tone = 'default',
  interactive = false,
  padding = 'md',
  className = '',
  children,
  ...rest
}: CardProps) {
  return (
    <div
      className={`rounded-[var(--radius-md)] border transition-all duration-200 ${TONE_MAP[tone]} ${PAD_MAP[padding]} ${
        interactive
          ? 'hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-elevated)]'
          : ''
      } ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
