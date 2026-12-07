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
    'bg-[var(--bg-well)] text-[var(--ink-primary)] shadow-[inset_0_1px_0_rgba(255,255,255,0.05),inset_0_0_0_1px_var(--border-subtle)]',
  obsidian:
    'bg-[#15111c] text-[#f6f4f9] shadow-[var(--shadow-specular)]',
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
      className={`group relative overflow-hidden rounded-[var(--radius-md)] transition-all duration-250 ease-[cubic-bezier(0.23,1,0.32,1)] ${TONE_MAP[tone]} ${PAD_MAP[padding]} ${
        interactive
          ? 'hover:-translate-y-0.5 hover:shadow-[var(--shadow-elevated)]'
          : ''
      } ${className}`}
      {...rest}
    >
      {(spotlight || interactive) && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), var(--accent-primary-soft), transparent 72%)',
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );

  if (framed) {
    return <div className="frame-shell h-full">{inner}</div>;
  }

  return inner;
}
