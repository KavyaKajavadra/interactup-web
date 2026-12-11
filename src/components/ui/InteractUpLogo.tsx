import React from 'react';

export interface InteractUpLogoProps {
  /**
   * - `full`: Stacked official mark matching the InteractUp emblem with wordmark overlay.
   * - `compact`: Horizontal navbar/header lockup pairing the crisp emblem with the podium-I InteractUP wordmark.
   * - `mark`: Emblem only (7-tooth gear, lightbulb silhouette, and overlapping 3-dot speech bubbles).
   */
  variant?: 'full' | 'compact' | 'mark';
  /** Optional subtitle shown underneath the compact horizontal wordmark. */
  subtitle?: string;
  /** Accessible title for screen readers (hidden when decorative). */
  label?: string;
  className?: string;
  /** Override surface fill inside speech bubbles (defaults to `var(--bg-surface)`). */
  surfaceFill?: string;
}

const GEAR_BULB_PATH =
  'M 64.75 134.89 ' +
  'L 54.03 144.54 L 44.93 134.44 L 55.65 124.79 ' +
  'A 54 54 0 0 1 46.4 100.8 ' +
  'L 32 100.8 L 32 87.2 L 46.4 87.2 ' +
  'A 54 54 0 0 1 57.31 60.93 ' +
  'L 47.11 50.73 L 56.73 41.11 L 66.93 51.31 ' +
  'A 54 54 0 0 1 93.2 40.4 ' +
  'L 93.2 26 L 106.8 26 L 106.8 40.4 ' +
  'A 54 54 0 0 1 133.07 51.31 ' +
  'L 143.27 41.11 L 152.89 50.73 L 142.69 60.93 ' +
  'A 54 54 0 0 1 153.6 87.2 ' +
  'L 168 87.2 L 168 100.8 L 153.6 100.8 ' +
  'A 54 54 0 0 1 144.35 124.79 ' +
  'L 155.07 134.44 L 145.97 144.54 L 135.25 134.89 ' +
  'C 127 142.5 122 152 120 164 ' +
  'Q 120 171 112 171 ' +
  'C 112 183 88 183 88 171 ' +
  'Q 80 171 80 164 ' +
  'C 78 152 73 142.5 64.75 134.89 Z';

const INNER_BULB_PATH =
  'M 82 158 C 79 144, 60 124, 60 94 A 40 40 0 1 1 140 94 C 140 124, 121 144, 118 158';

const BACK_BUBBLE_PATH =
  'M 127.3 118.2 A 27 21.5 0 1 1 135.1 112.3 Q 137 118.5 141.5 123.5 Q 133 121.5 127.3 118.2 Z';

const FRONT_BUBBLE_PATH =
  'M 65.2 99.2 A 29 23 0 1 1 73.5 105.2 Q 67 110 58 111.5 Q 63.5 105.5 65.2 99.2 Z';

function EmblemLayers({
  surfaceFill = 'var(--bg-surface)',
  bubbleOffsetY = 0,
}: {
  surfaceFill?: string;
  bubbleOffsetY?: number;
}) {
  return (
    <>
      {/* Subtle 7-tooth gear & lightbulb silhouette — adapts automatically via --ink-primary opacity */}
      <g
        fill="none"
        stroke="var(--ink-primary)"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.16"
      >
        <path d={GEAR_BULB_PATH} strokeWidth="6" />
        <path d={INNER_BULB_PATH} strokeWidth="4.5" />
        <path d="M 83 163 H 117" strokeWidth="4" />
        <circle cx="100" cy="96" r="10.5" strokeWidth="4.5" />
        <path d="M 94.5 105 V 150 M 105.5 105 V 150" strokeWidth="4.2" />
      </g>

      {/* Overlapping foreground speech bubbles */}
      <g transform={bubbleOffsetY !== 0 ? `translate(0, ${bubbleOffsetY})` : undefined}>
        <path
          d={BACK_BUBBLE_PATH}
          fill={surfaceFill}
          stroke="var(--ink-primary)"
          strokeWidth="3.8"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <path
          d={FRONT_BUBBLE_PATH}
          fill={surfaceFill}
          stroke="var(--ink-primary)"
          strokeWidth="4"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <circle cx="77" cy="86" r="3.4" fill="var(--ink-primary)" />
        <circle cx="89" cy="86" r="3.4" fill="var(--ink-primary)" />
        <circle cx="101" cy="86" r="3.4" fill="var(--ink-primary)" />
      </g>
    </>
  );
}

function PodiumMicLetterI({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 50"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      {/* Tilted microphone head & gooseneck stem */}
      <circle cx="7.5" cy="5.5" r="2.7" fill="var(--ink-primary)" />
      <path
        d="M 9.2 7.2 L 13.8 13.2"
        stroke="var(--ink-primary)"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      {/* Trapezoidal lectern top */}
      <path d="M 2 14 H 26 L 21.5 22.5 H 6.5 Z" fill="var(--ink-primary)" />
      {/* Pillar & stepped pedestal base */}
      <rect x="11" y="24.5" width="6" height="19" fill="var(--ink-primary)" />
      <rect x="6" y="42.5" width="16" height="3" rx="0.5" fill="var(--ink-primary)" />
      <rect x="3.5" y="45.5" width="21" height="3.5" rx="0.5" fill="var(--ink-primary)" />
    </svg>
  );
}

/**
 * Theme-adaptive official InteractUp brand mark & lockup.
 * Uses semantic CSS variables so Light Mode (#0b1021 on #ffffff) and
 * Dark Mode (#f5f7ff on #0d1222/#080b16) stay crisp with transparent framing.
 */
export const InteractUpLogo: React.FC<InteractUpLogoProps> = ({
  variant = 'compact',
  subtitle,
  label = 'InteractUp',
  className = '',
  surfaceFill = 'var(--bg-surface)',
}) => {
  if (variant === 'mark') {
    return (
      <svg
        viewBox="16 14 168 176"
        className={className || 'h-9 w-9 shrink-0'}
        role="img"
        aria-label={label}
      >
        <EmblemLayers surfaceFill={surfaceFill} bubbleOffsetY={4} />
      </svg>
    );
  }

  if (variant === 'full') {
    return (
      <svg
        viewBox="14 14 176 176"
        className={className || 'h-32 w-32 shrink-0'}
        role="img"
        aria-label={label}
      >
        <EmblemLayers surfaceFill={surfaceFill} bubbleOffsetY={-4} />

        {/* Podium-with-microphone "I" + italic serif "nteractUP" stacked across lower third */}
        <g transform="translate(21, 108) scale(0.95)">
          <circle cx="7.5" cy="5.5" r="2.6" fill="var(--ink-primary)" />
          <path
            d="M 9.2 7.2 L 13.8 13.2"
            stroke="var(--ink-primary)"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path d="M 2 14 H 26 L 21.5 22.5 H 6.5 Z" fill="var(--ink-primary)" />
          <rect x="11" y="24.5" width="6" height="19" fill="var(--ink-primary)" />
          <rect x="6" y="42.5" width="16" height="3" rx="0.5" fill="var(--ink-primary)" />
          <rect x="3.5" y="45.5" width="21" height="3.5" rx="0.5" fill="var(--ink-primary)" />
        </g>

        <text
          x="45"
          y="153"
          fill="var(--ink-primary)"
          stroke={surfaceFill}
          strokeWidth="3.5"
          paintOrder="stroke fill"
          strokeLinejoin="round"
          style={{
            fontFamily: '"Georgia", "Times New Roman", var(--font-serif-accent), serif',
            fontStyle: 'italic',
            fontWeight: 700,
            fontSize: '30px',
            letterSpacing: '-0.025em',
          }}
        >
          nteractUP
        </text>
      </svg>
    );
  }

  // `compact` horizontal lockup optimized for Navbar & Footer
  return (
    <span className={`inline-flex shrink-0 items-center gap-2 ${className}`}>
      <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-surface)] shadow-[inset_0_0_0_1px_var(--border-subtle),0_6px_16px_-6px_var(--accent-glow)]">
        <svg viewBox="18 16 164 172" className="h-6.5 w-6.5" aria-hidden="true">
          <EmblemLayers surfaceFill={surfaceFill} bubbleOffsetY={4} />
        </svg>
      </span>
      <span className="flex shrink-0 flex-col leading-none">
        <span className="inline-flex items-end pr-1 text-[var(--ink-primary)]" aria-label={label}>
          <PodiumMicLetterI className="h-[19px] w-auto shrink-0 -mr-0.5 translate-y-[1px]" />
          <span
            className="whitespace-nowrap pr-0.5 text-[15.5px] font-bold italic leading-none tracking-[-0.015em]"
            style={{
              fontFamily: '"Georgia", "Times New Roman", var(--font-serif-accent), serif',
            }}
          >
            nteractUP
          </span>
        </span>
        {subtitle && (
          <span className="mt-0.5 whitespace-nowrap font-mono-num text-[9px] font-medium tracking-[0.08em] text-[var(--accent-cyan)] uppercase">
            {subtitle}
          </span>
        )}
      </span>
    </span>
  );
};
