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
      ? 'bg-[rgba(8,6,12,0.45)] text-[#f6f4f9] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),inset_0_0_0_1px_rgba(255,255,255,0.04)]'
      : 'bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-[var(--shadow-card)]';

  const subText =
    variant === 'dark' ? 'text-[rgba(246,244,249,0.5)]' : 'text-[var(--ink-muted)]';

  return (
    <div
      className={`rounded-[var(--radius-md)] p-4 sm:p-5 transition-colors ${surface} ${className}`}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="font-mono-num text-2xl font-medium tracking-tight sm:text-3xl">
          {value}
        </span>
        {icon && (
          <span className="rounded-lg bg-[var(--accent-primary-soft)] p-2 text-[var(--accent-primary)]">
            {icon}
          </span>
        )}
      </div>
      <p className="mt-1.5 text-sm font-medium">{label}</p>
      {detail && <p className={`mt-0.5 text-xs ${subText}`}>{detail}</p>}
    </div>
  );
}
