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
  as?: 'h1' | 'h2';
  className?: string;
}

export function SectionHeader({
  eyebrow,
  eyebrowTone = 'indigo',
  title,
  description,
  action,
  align = 'left',
  as = 'h2',
  className = '',
}: SectionHeaderProps) {
  const isCentered = align === 'center';
  const HeadingTag = as;
  const headingClass =
    as === 'h1'
      ? 'text-3xl font-extrabold tracking-[-0.03em] leading-[1.08] sm:text-4xl lg:text-5xl'
      : 'text-3xl font-semibold tracking-[-0.03em] leading-[1.08] sm:text-4xl lg:text-[2.65rem]';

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
        <HeadingTag className={headingClass}>
          <BlurText
            text={title}
            animateBy="words"
            direction="bottom"
            blur={4}
            distance={20}
            delay={18}
            stepDuration={0.18}
            threshold={0.01}
            rootMargin="120px 0px"
            trigger={as === 'h1' ? 'load' : 'view'}
            className={isCentered ? 'justify-center' : ''}
          />
        </HeadingTag>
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
