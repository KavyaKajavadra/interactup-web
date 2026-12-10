import { useId } from 'react';
import { motion } from 'framer-motion';

export interface TabOption<T extends string> {
  id: T;
  label: string;
  badge?: string;
}

interface TabsProps<T extends string> {
  items: TabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  className?: string;
}

export function Tabs<T extends string>({
  items,
  value,
  onChange,
  ariaLabel,
  className = '',
}: TabsProps<T>) {
  const layoutGroupId = useId();

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`inline-flex max-w-full flex-wrap items-center gap-1.5 rounded-2xl bg-[var(--bg-well)] p-1.5 shadow-[inset_0_0_0_1px_var(--border-subtle)] md:rounded-full md:gap-1 md:p-1 ${className}`}
    >
      {items.map((item) => {
        const isActive = item.id === value;
        return (
          <button
            key={item.id}
            role="tab"
            type="button"
            aria-selected={isActive}
            onClick={() => onChange(item.id)}
            className={`relative inline-flex min-h-[40px] items-center gap-2 rounded-xl px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer sm:min-h-[36px] md:rounded-full sm:text-[13px] ${
              isActive
                ? 'text-[var(--ink-primary)]'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={`tab-pill-${layoutGroupId}`}
                transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
                className="absolute inset-0 rounded-xl bg-[var(--bg-surface)] dark:bg-[var(--bg-muted)] shadow-[inset_0_1px_0_rgba(255,255,255,0.6),inset_0_0_0_1px_var(--border-strong)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1),inset_0_0_0_1px_var(--border-strong)] md:rounded-full"
                aria-hidden="true"
              />
            )}
            <span className="relative z-10">{item.label}</span>
            {item.badge && (
              <span className="relative z-10 rounded-full bg-[var(--accent-primary-soft)] px-2 py-0.5 font-mono-num text-[11px] font-medium text-[var(--accent-primary)]">
                {item.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
