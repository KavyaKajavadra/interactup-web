import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface MaskedHeadingProps {
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  delay?: number;
  children: ReactNode;
}

/**
 * ReactBits-inspired overflow-clipped masked reveal with exponential ease-out.
 */
export function MaskedHeading({
  as = 'h2',
  className = '',
  delay = 0,
  children,
}: MaskedHeadingProps) {
  const Tag = motion[as];

  return (
    <div className="overflow-hidden">
      <Tag
        initial={{ y: '100%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{
          duration: 0.55,
          delay,
          ease: [0.23, 1, 0.32, 1],
        }}
        className={className}
      >
        {children}
      </Tag>
    </div>
  );
}
