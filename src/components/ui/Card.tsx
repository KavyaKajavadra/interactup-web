import { useRef, type HTMLAttributes, type MouseEvent, type ReactNode } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  tone?: 'default' | 'muted' | 'obsidian';
  interactive?: boolean;
  spotlight?: boolean;
  framed?: boolean;
  padding?: 'sm' | 'md' | 'lg' | 'none';
  children: ReactNode;
}

const TONE_MAP = {
  default:
    'bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-[var(--shadow-card)]',
  muted:
    'bg-[var(--bg-muted)]/75 dark:bg-[var(--bg-well)] text-[var(--ink-primary)] border border-[var(--border-subtle)] shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] dark:shadow-[inset_0_1px_0_rgba(245,247,255,0.06)]',
  obsidian:
    'bg-[#EEF2FF] text-[var(--ink-primary)] border border-[var(--border-strong)] shadow-[var(--shadow-specular)] dark:border-transparent dark:bg-[#0D1222] dark:text-[#F5F7FF]',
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
  spotlight = false,
  framed = false,
  padding = 'md',
  className = '',
  children,
  onMouseMove,
  ...rest
}: CardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if ((spotlight || interactive) && cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      cardRef.current.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      cardRef.current.style.setProperty('--my', `${e.clientY - rect.top}px`);
    }
    onMouseMove?.(e);
  }

  const inner = (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`group relative isolate overflow-hidden rounded-[var(--radius-md)] transition-all duration-250 ease-[cubic-bezier(0.23,1,0.32,1)] ${TONE_MAP[tone]} ${PAD_MAP[padding]} ${
        interactive
          ? 'hover:-translate-y-0.5 hover:shadow-[var(--shadow-elevated)]'
          : ''
      } ${className}`}
      {...rest}
    >
      {(spotlight || interactive) && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), rgba(69, 107, 255, 0.14), transparent 72%)',
          }}
        />
      )}
      {children}
    </div>
  );

  if (framed) {
    return <div className="frame-shell h-full">{inner}</div>;
  }

  return inner;
}
