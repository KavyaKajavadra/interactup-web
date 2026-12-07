import type { ReactNode } from 'react';

interface StatTileProps {
  value: string;
  label: string;
  detail?: string;
  icon?: ReactNode;
  variant?: 'default' | 'dark';
  className?: string;
}

export function StatTile({
  value,
  label,
  detail,
  icon,
  variant = 'default',
  className = '',
}: StatTileProps) {
  const surface =
    variant === 'dark'
      ? 'bg-slate-900/70 border-slate-800 text-slate-50'
      : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--ink-primary)]';

  const subText = variant === 'dark' ? 'text-slate-400' : 'text-[var(--ink-muted)]';

  return (
    <div
      className={`rounded-[var(--radius-md)] border p-4 sm:p-5 transition-colors ${surface} ${className}`}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="font-mono-num text-2xl font-bold tracking-tight sm:text-3xl">
          {value}
        </span>
        {icon && (
          <span className="rounded-lg bg-[var(--accent-primary-soft)] p-2 text-[var(--accent-primary)]">
            {icon}
          </span>
        )}
      </div>
      <p className="mt-1.5 text-sm font-semibold">{label}</p>
      {detail && <p className={`mt-0.5 text-xs ${subText}`}>{detail}</p>}
    </div>
  );
}
