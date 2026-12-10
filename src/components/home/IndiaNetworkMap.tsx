import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Radio } from 'lucide-react';
import { Badge, Button } from '@/components/ui';
import SpotlightCard from '@/components/reactbits/SpotlightCard';
import { useTheme } from '@/hooks/useTheme';
import type { RoutePath } from '@/types';

interface IndiaNode {
  id: string;
  city: string;
  region: string;
  x: number; // SVG 0..600
  y: number; // SVG 0..660
  status: 'verified' | 'demo';
  tag: string;
  summary: string;
  targetRoute: RoutePath;
  ctaLabel: string;
}

const INDIA_NODES: IndiaNode[] = [
  {
    id: 'delhi',
    city: 'New Delhi',
    region: 'North Hub',
    x: 222,
    y: 185,
    status: 'verified',
    tag: 'Verified Immersion Hub',
    summary:
      'Host city for InteractUp’s University Immersion Program (New Delhi Edition) featuring 10 Mind Games, workshops, and cultural exposure.',
    targetRoute: '/campus',
    ctaLabel: 'Explore Delhi Immersion',
  },
  {
    id: 'bengaluru',
    city: 'Bengaluru',
    region: 'South Hub',
    x: 215,
    y: 495,
    status: 'verified',
    tag: 'Verified City Chapter',
    summary:
      'Featured in official InteractUp Announcements for Connect Circle City Chapter meetups and builder networking.',
    targetRoute: '/events',
    ctaLabel: 'View Chapter Events',
  },
  {
    id: 'mumbai',
    city: 'Mumbai',
    region: 'West Corridor',
    x: 145,
    y: 378,
    status: 'demo',
    tag: 'Illustrative Demo Node',
    summary:
      'Illustrative regional node demonstrating how InteractUp connects coastal campuses, finance & consulting circles, and corporate speakers.',
    targetRoute: '/opportunities',
    ctaLabel: 'Browse Opportunities',
  },
  {
    id: 'jaipur',
    city: 'Jaipur',
    region: 'Northwest',
    x: 188,
    y: 235,
    status: 'demo',
    tag: 'Illustrative Demo Node',
    summary:
      'Illustrative campus network node representing student debate clubs and fluency circles across northern institutions.',
    targetRoute: '/campus',
    ctaLabel: 'Campus Collaborations',
  },
  {
    id: 'hyderabad',
    city: 'Hyderabad',
    region: 'Deccan Tech',
    x: 248,
    y: 420,
    status: 'demo',
    tag: 'Illustrative Demo Node',
    summary:
      'Illustrative network node representing student innovators, MVP builders, and hackathon teams in the Deccan region.',
    targetRoute: '/partners',
    ctaLabel: 'Startup Launchpad',
  },
  {
    id: 'kolkata',
    city: 'Kolkata',
    region: 'East Hub',
    x: 392,
    y: 300,
    status: 'demo',
    tag: 'Illustrative Demo Node',
    summary:
      'Illustrative network node highlighting eastern collegiate fluency chapters, creative collectives, and debate showcases.',
    targetRoute: '/impact',
    ctaLabel: 'National Impact',
  },
  {
    id: 'chennai',
    city: 'Chennai',
    region: 'Southeast',
    x: 268,
    y: 510,
    status: 'demo',
    tag: 'Illustrative Demo Node',
    summary:
      'Illustrative regional node showcasing engineering and MBA/Non-MBA peer communities across southern campuses.',
    targetRoute: '/opportunities',
    ctaLabel: 'Find Your Circle',
  },
];

const CONNECTIONS: [string, string][] = [
  ['delhi', 'jaipur'],
  ['delhi', 'mumbai'],
  ['delhi', 'kolkata'],
  ['delhi', 'hyderabad'],
  ['mumbai', 'hyderabad'],
  ['hyderabad', 'bengaluru'],
  ['bengaluru', 'chennai'],
  ['kolkata', 'hyderabad'],
];

/**
 * Clean stylized silhouette path of India in 600x660 SVG space.
 */
const INDIA_OUTLINE_PATH =
  'M 218 48 L 254 64 L 278 96 L 266 130 L 296 164 L 332 192 L 382 204 L 424 198 L 468 182 L 502 198 L 490 234 L 456 248 L 444 276 L 418 286 L 408 318 L 368 352 L 332 396 L 292 442 L 284 494 L 260 548 L 236 592 L 216 610 L 196 582 L 178 524 L 154 468 L 138 408 L 128 346 L 94 334 L 74 300 L 106 276 L 92 252 L 134 226 L 152 178 L 178 142 L 174 96 L 194 64 Z';

export function IndiaNetworkMap() {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const [activeId, setActiveId] = useState<string>('delhi');
  const activeNode = INDIA_NODES.find((n) => n.id === activeId) ?? INDIA_NODES[0];
  const nodeById = Object.fromEntries(INDIA_NODES.map((n) => [n.id, n]));

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
      {/* Interactive SVG Map Canvas */}
      <div className="lg:col-span-7">
        <div className="relative overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[#EEF2FF] p-4 shadow-[var(--shadow-specular)] dark:bg-[#0D1222] sm:p-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_45%_45%,rgba(69,107,255,0.12),transparent_65%)] dark:bg-[radial-gradient(circle_at_45%_45%,rgba(69,107,255,0.16),transparent_65%)]"
          />

          <div className="relative flex flex-wrap items-center justify-between gap-2 pb-2">
            <span className="inline-flex items-center gap-2 font-mono-num text-[11px] font-medium tracking-wider text-[var(--accent-cyan)] uppercase">
              <Radio className="h-3.5 w-3.5 animate-pulse" />
              National Youth Network Map
            </span>
            <span className="font-mono-num text-[11px] text-[var(--ink-secondary)] dark:text-[#A3AAC0]">
              Click or hover any city node
            </span>
          </div>

          <svg
            viewBox="0 0 600 640"
            role="img"
            aria-label="Interactive India map showing verified hubs in New Delhi and Bengaluru alongside illustrative regional network nodes"
            className="relative z-10 mx-auto h-auto w-full max-w-[490px]"
          >
            <defs>
              <linearGradient id="india-fill" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop
                  offset="0%"
                  stopColor={isLight ? '#FFFFFF' : '#131B36'}
                  stopOpacity="0.96"
                />
                <stop
                  offset="100%"
                  stopColor={isLight ? '#E0E7FF' : '#090D1C'}
                  stopOpacity="0.96"
                />
              </linearGradient>
              <linearGradient id="edge-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#456BFF" />
                <stop offset="50%" stopColor="#8055FF" />
                <stop offset="100%" stopColor="#32D6E9" />
              </linearGradient>
            </defs>

            {/* Subtle Radar Concentric Rings */}
            <circle
              cx="235"
              cy="330"
              r="140"
              fill="none"
              stroke={isLight ? 'rgba(54,89,245,0.15)' : 'rgba(69,107,255,0.1)'}
              strokeDasharray="4 6"
            />
            <circle
              cx="235"
              cy="330"
              r="230"
              fill="none"
              stroke={isLight ? 'rgba(109,61,242,0.12)' : 'rgba(128,85,255,0.09)'}
              strokeDasharray="4 8"
            />

            {/* India Silhouette */}
            <path
              d={INDIA_OUTLINE_PATH}
              fill="url(#india-fill)"
              stroke={isLight ? 'rgba(54, 89, 245, 0.5)' : 'rgba(69, 107, 255, 0.45)'}
              strokeWidth="2"
              strokeLinejoin="round"
            />

            {/* Animated Connection Arcs */}
            {CONNECTIONS.map(([fromId, toId]) => {
              const from = nodeById[fromId];
              const to = nodeById[toId];
              if (!from || !to) return null;
              const isHighlighted = activeId === fromId || activeId === toId;
              const midX = (from.x + to.x) / 2 + 18;
              const midY = (from.y + to.y) / 2 - 22;

              return (
                <path
                  key={`${fromId}-${toId}`}
                  d={`M ${from.x} ${from.y} Q ${midX} ${midY} ${to.x} ${to.y}`}
                  fill="none"
                  stroke={
                    isHighlighted
                      ? 'url(#edge-grad)'
                      : isLight
                        ? 'rgba(51, 62, 94, 0.22)'
                        : 'rgba(163, 170, 192, 0.2)'
                  }
                  strokeWidth={isHighlighted ? 2.4 : 1.1}
                  strokeDasharray={isHighlighted ? '6 5' : undefined}
                  className="transition-all duration-300"
                />
              );
            })}

            {/* City Nodes */}
            {INDIA_NODES.map((node) => {
              const isSelected = node.id === activeId;
              const isVerified = node.status === 'verified';
              const pinColor = isVerified
                ? isLight
                  ? '#0E7490'
                  : '#32D6E9'
                : isLight
                  ? '#6D3DF2'
                  : '#8055FF';

              return (
                <g
                  key={node.id}
                  transform={`translate(${node.x}, ${node.y})`}
                  onClick={() => setActiveId(node.id)}
                  onMouseEnter={() => setActiveId(node.id)}
                  role="button"
                  tabIndex={0}
                  aria-label={`${node.city} — ${node.tag}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveId(node.id);
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  {isSelected && (
                    <circle
                      r="20"
                      fill={pinColor}
                      fillOpacity="0.16"
                      stroke={pinColor}
                      strokeOpacity="0.5"
                      strokeWidth="1.2"
                    />
                  )}
                  <circle
                    r={isSelected ? 8 : 6}
                    fill={pinColor}
                    stroke={isLight ? '#FFFFFF' : '#080B16'}
                    strokeWidth="2.2"
                  />
                  <text
                    x="12"
                    y="4"
                    fill={
                      isSelected
                        ? isLight
                          ? '#0B1021'
                          : '#F5F7FF'
                        : isLight
                          ? '#333E5E'
                          : '#A3AAC0'
                    }
                    fontSize="12"
                    fontWeight={isSelected ? '600' : '500'}
                    fontFamily="Space Grotesk, sans-serif"
                  >
                    {node.city}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Map Legend */}
          <div className="relative z-10 mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-3 text-xs text-[var(--ink-secondary)] dark:border-white/[0.07] dark:text-[#A3AAC0]">
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent-cyan)]" />
                Verified InteractUp Hub / Chapter
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent-violet)]" />
                Illustrative Demo Network Node
              </span>
            </div>
            <span className="font-mono-num text-[11px]">45+ Chapters Nationally</span>
          </div>
        </div>
      </div>

      {/* Right Interactive Location Inspector */}
      <div className="space-y-4 lg:col-span-5">
        <SpotlightCard
          theme={theme}
          spotlightColor="#456BFF"
          borderGlow={0.9}
          className="rounded-3xl border border-[var(--border-strong)] bg-white p-6 dark:bg-[#0D1222] sm:p-7"
        >
          <motion.div
            key={activeNode.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
            className="space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Badge tone={activeNode.status === 'verified' ? 'emerald' : 'indigo'}>
                {activeNode.tag}
              </Badge>
              <span className="font-mono-num text-xs text-[var(--ink-muted)] dark:text-[#A3AAC0]">
                {activeNode.region}
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <MapPin
                className={`h-5 w-5 shrink-0 ${
                  activeNode.status === 'verified'
                    ? 'text-[var(--accent-cyan)]'
                    : 'text-[var(--accent-violet)]'
                }`}
              />
              <h3 className="text-2xl font-semibold text-[var(--ink-primary)] dark:text-[#F5F7FF]">
                {activeNode.city}
              </h3>
            </div>

            <p className="text-sm leading-relaxed text-[var(--ink-secondary)] dark:text-[#A3AAC0]">
              {activeNode.summary}
            </p>

            <div className="pt-2">
              <Button
                to={activeNode.targetRoute}
                variant="primary"
                size="md"
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                {activeNode.ctaLabel}
              </Button>
            </div>
          </motion.div>
        </SpotlightCard>

        {/* Quick Select Node Pills */}
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
          <p className="mb-3 font-mono-num text-[11px] font-medium tracking-wider text-[var(--ink-muted)] uppercase">
            Select Hub or Illustrative Node
          </p>
          <div className="flex flex-wrap gap-2">
            {INDIA_NODES.map((node) => {
              const selected = node.id === activeId;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setActiveId(node.id)}
                  className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer sm:min-h-[34px] ${
                    selected
                      ? 'bg-[#456BFF] text-white shadow-[0_6px_18px_-6px_rgba(69,107,255,0.75)]'
                      : 'bg-[var(--bg-muted)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      node.status === 'verified'
                        ? selected
                          ? 'bg-white'
                          : 'bg-[var(--accent-cyan)]'
                        : selected
                          ? 'bg-white'
                          : 'bg-[var(--accent-violet)]'
                    }`}
                  />
                  {node.city}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
