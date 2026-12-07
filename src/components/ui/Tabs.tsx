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
      className={`inline-flex flex-wrap items-center gap-1 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-muted)] p-1 ${className}`}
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
            className={`relative inline-flex items-center gap-2 rounded-[var(--radius-sm)] px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer sm:text-sm ${
              isActive
                ? 'text-[var(--ink-primary)]'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={`tab-pill-${layoutGroupId}`}
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                className="absolute inset-0 rounded-[var(--radius-sm)] bg-[var(--bg-surface)] shadow-sm border border-[var(--border-subtle)]"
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
