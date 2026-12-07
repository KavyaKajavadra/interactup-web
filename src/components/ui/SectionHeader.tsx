import type { ReactNode } from 'react';
import { Badge, type BadgeTone } from './Badge';
import { MaskedHeading } from './MaskedHeading';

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
          ? 'items-center text-center mx-auto max-w-2xl'
          : 'md:flex-row md:items-end md:justify-between'
      } ${className}`}
    >
      <div className={isCentered ? 'space-y-3' : 'max-w-2xl space-y-3'}>
        {eyebrow && <Badge tone={eyebrowTone}>{eyebrow}</Badge>}
        <MaskedHeading
          as="h2"
          className="text-2xl font-medium tracking-[-0.036em] leading-[1.08] sm:text-3xl lg:text-[2.5rem]"
        >
          {title}
        </MaskedHeading>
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
