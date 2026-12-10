import type { ReactNode } from 'react';
import BlurText from '@/components/reactbits/BlurText';
import { Badge, type BadgeTone } from './Badge';

interface SectionHeaderProps {
  eyebrow?: string;
  eyebrowTone?: BadgeTone;
  title: string;
  description?: string;
  action?: ReactNode;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeader({
  eyebrow,
  eyebrowTone = 'indigo',
  title,
  description,
  action,
  align = 'left',
  className = '',
}: SectionHeaderProps) {
  const isCentered = align === 'center';

  return (
    <div
      className={`flex flex-col gap-4 ${
        isCentered
          ? 'items-center text-center mx-auto max-w-3xl'
          : 'md:flex-row md:items-end md:justify-between'
      } ${className}`}
    >
      <div className={isCentered ? 'space-y-3 flex flex-col items-center' : 'max-w-2xl space-y-3'}>
        {eyebrow && <Badge tone={eyebrowTone}>{eyebrow}</Badge>}
        <h2 className="text-3xl font-semibold tracking-[-0.03em] leading-[1.08] sm:text-4xl lg:text-[2.65rem]">
          <BlurText
            text={title}
            animateBy="words"
            direction="bottom"
            delay={45}
            stepDuration={0.28}
            trigger="view"
            className={isCentered ? 'justify-center' : ''}
          />
        </h2>
        {description && (
          <p className="text-sm text-[var(--ink-secondary)] sm:text-base">
            {description}
          </p>
        )}
      </div>
      {action && !isCentered && <div className="shrink-0">{action}</div>}
    </div>
  );
}
