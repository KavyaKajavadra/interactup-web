import { useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Compass,
  GraduationCap,
  Handshake,
  Layers,
  Sparkles,
  Users,
} from 'lucide-react';
import { ECOSYSTEM_NODES } from '@/data/ecosystem';
import { useTheme } from '@/hooks/useTheme';
import type { AudienceId, EcosystemNode } from '@/types';
import { Badge, Button } from '@/components/ui';

type FilterScope = 'all' | AudienceId;

interface MeasuredEdge {
  id: string;
  d: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  active: boolean;
  tone: 'indigo' | 'cyan';
}

const FILTER_OPTIONS: { id: FilterScope; label: string }[] = [
  { id: 'all', label: 'Full Atlas' },
  { id: 'students', label: 'Students' },
  { id: 'colleges', label: 'Colleges' },
  { id: 'brands', label: 'Companies' },
  { id: 'communities', label: 'Communities' },
];

const AUDIENCE_ICONS: Record<string, typeof Users> = {
  'aud-students': GraduationCap,
  'aud-colleges': Building2,
  'aud-brands': Handshake,
  'aud-communities': Users,
};

export function EcosystemAtlas() {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const [selectedId, setSelectedId] = useState<string>('core-hub');
  const [audienceFilter, setAudienceFilter] = useState<FilterScope>('all');
  const [edges, setEdges] = useState<MeasuredEdge[]>([]);
  const [graphSize, setGraphSize] = useState<{ width: number; height: number }>({
    width: 1000,
    height: 460,
  });

  const graphSurfaceRef = useRef<HTMLDivElement>(null);
  const audienceRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const coreRef = useRef<HTMLButtonElement | null>(null);
  const initiativeRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const audienceNodes = useMemo(
    () => ECOSYSTEM_NODES.filter((n) => n.kind === 'audience'),
    [],
  );
  const coreNode = useMemo(
    () => ECOSYSTEM_NODES.find((n) => n.kind === 'core')!,
    [],
  );
  const initiativeNodes = useMemo(
    () => ECOSYSTEM_NODES.filter((n) => n.kind === 'initiative'),
    [],
  );

  const selectedNode: EcosystemNode = useMemo(
    () => ECOSYSTEM_NODES.find((n) => n.id === selectedId) ?? coreNode,
    [selectedId, coreNode],
  );

  const isNodeHighlighted = useCallback(
    (node: EcosystemNode): boolean => {
      if (audienceFilter !== 'all') {
        return node.kind === 'core' || node.audiences.includes(audienceFilter);
      }
      return (
        node.id === selectedNode.id ||
        selectedNode.connectedIds.includes(node.id)
      );
    },
    [audienceFilter, selectedNode],
  );

  const computeEdges = useCallback(() => {
    const container = graphSurfaceRef.current;
    const coreEl = coreRef.current;
    if (!container || !coreEl) return;

    const cRect = container.getBoundingClientRect();
    const coreRect = coreEl.getBoundingClientRect();
    if (cRect.width === 0 || cRect.height === 0) return;

    setGraphSize({ width: cRect.width, height: cRect.height });

    const isDesktop = window.innerWidth >= 1024;
    const nextEdges: MeasuredEdge[] = [];

    if (isDesktop) {
      const coreLeftX = coreRect.left - cRect.left;
      const coreRightX = coreRect.right - cRect.left;
      const coreCenterY = coreRect.top - cRect.top + coreRect.height / 2;

      audienceNodes.forEach((node) => {
        const el = audienceRefs.current[node.id];
        if (!el) return;
        const r = el.getBoundingClientRect();
        const x1 = r.right - cRect.left;
        const y1 = r.top - cRect.top + r.height / 2;
        const x2 = coreLeftX;
        const y2 = coreCenterY;
        const dx = Math.max(24, (x2 - x1) * 0.52);
        nextEdges.push({
          id: `edge-${node.id}`,
          d: `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`,
          x1,
          y1,
          x2,
          y2,
          active: isNodeHighlighted(node),
          tone: 'indigo',
        });
      });

      initiativeNodes.forEach((node) => {
        const el = initiativeRefs.current[node.id];
        if (!el) return;
        const r = el.getBoundingClientRect();
        const x1 = coreRightX;
        const y1 = coreCenterY;
        const x2 = r.left - cRect.left;
        const y2 = r.top - cRect.top + r.height / 2;
        const dx = Math.max(24, (x2 - x1) * 0.5);
        nextEdges.push({
          id: `edge-${node.id}`,
          d: `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`,
          x1,
          y1,
          x2,
          y2,
          active: isNodeHighlighted(node),
          tone: 'cyan',
        });
      });
    } else {
      setEdges([]);
      return;
    }

    setEdges(nextEdges);
  }, [audienceNodes, initiativeNodes, isNodeHighlighted]);

  useLayoutEffect(() => {
    computeEdges();
    const container = graphSurfaceRef.current;
    if (!container) return;

    const ro = new ResizeObserver(() => {
      computeEdges();
    });
    ro.observe(container);
    window.addEventListener('resize', computeEdges);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', computeEdges);
    };
  }, [computeEdges]);

  function handleSelectFilter(scope: FilterScope) {
    setAudienceFilter(scope);
    if (scope === 'all') {
      setSelectedId('core-hub');
      return;
    }
    const matchingAudienceNode = audienceNodes.find((n) =>
      n.audiences.includes(scope),
    );
    if (matchingAudienceNode) {
      setSelectedId(matchingAudienceNode.id);
    }
  }

  const connectedNodes = useMemo(
    () =>
      ECOSYSTEM_NODES.filter((n) =>
        selectedNode.connectedIds.includes(n.id),
      ),
    [selectedNode],
  );

  const activeAudienceCount = audienceNodes.filter(isNodeHighlighted).length;
  const activeInitiativeCount = initiativeNodes.filter(isNodeHighlighted).length;

  return (
    <div className="frame-shell">
      <div className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-white text-[var(--ink-primary)] shadow-[var(--shadow-specular)] dark:border-transparent dark:bg-[#0D1222] dark:text-[#F5F7FF]">
        {/* Atlas Header + Audience Lens */}
        <div className="flex flex-col gap-4 border-b border-[var(--border-subtle)] bg-[var(--bg-muted)]/60 px-4 py-5 dark:border-white/[0.08] dark:bg-[#080B16]/75 sm:px-7 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge tone="emerald" pulse>
                Interactive Ecosystem Map
              </Badge>
              <span className="font-mono-num text-xs text-[var(--ink-secondary)] dark:text-[#A3AAC0]">
                13 Nodes · 4 Pathways
              </span>
            </div>
            <h3 className="mt-2.5 text-xl font-semibold tracking-[-0.025em] text-[var(--ink-primary)] dark:text-[#F5F7FF] sm:text-2xl">
              Trace how audiences, initiatives, and platforms connect
            </h3>
          </div>

          <div
            role="group"
            aria-label="Filter ecosystem map by audience"
            className="inline-flex max-w-full flex-wrap gap-1.5 rounded-2xl bg-[var(--bg-surface)] p-1.5 shadow-[inset_0_0_0_1px_var(--border-subtle)] dark:bg-[#080B16] dark:shadow-[inset_0_0_0_1px_rgba(245,247,255,0.08)] sm:rounded-full sm:gap-1 sm:p-1"
          >
            {FILTER_OPTIONS.map((opt) => {
              const active = audienceFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectFilter(opt.id)}
                  className={`min-h-[40px] rounded-xl px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer sm:min-h-[34px] sm:rounded-full ${
                    active
                      ? 'bg-[#456BFF] text-white shadow-[0_6px_16px_-6px_rgba(69,107,255,0.8)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] dark:text-[#A3AAC0] dark:hover:text-[#F5F7FF]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Graph Surface */}
        <div className="relative bg-atlas-grid p-4 sm:p-7">
          <div ref={graphSurfaceRef} className="relative">
            {/* Desktop Precision Measured SVG Connection Overlay */}
            <svg
              width={graphSize.width}
              height={graphSize.height}
              viewBox={`0 0 ${graphSize.width} ${graphSize.height}`}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
            >
              {edges.map((edge) => {
                const activeStroke =
                  edge.tone === 'indigo'
                    ? isLight
                      ? '#3659F5'
                      : '#5B7FFF'
                    : isLight
                      ? '#0E7490'
                      : '#32D6E9';
                const idleStroke = isLight
                  ? 'rgba(15, 23, 42, 0.14)'
                  : 'rgba(245, 247, 255, 0.14)';

                return (
                  <g key={edge.id}>
                    <path
                      d={edge.d}
                      fill="none"
                      stroke={edge.active ? activeStroke : idleStroke}
                      strokeWidth={edge.active ? 2.4 : 1.25}
                      strokeDasharray={edge.active ? '6 5' : undefined}
                      className="transition-colors duration-300"
                    />
                    {edge.active && (
                      <>
                        <circle cx={edge.x1} cy={edge.y1} r="3.5" fill={activeStroke} />
                        <circle cx={edge.x2} cy={edge.y2} r="3.5" fill={activeStroke} />
                      </>
                    )}
                  </g>
                );
              })}
            </svg>

            <div className="relative z-10 grid gap-5 lg:grid-cols-12 lg:items-center lg:gap-8">
              {/* Column 1: 4 Audiences */}
              <div className="space-y-3 lg:col-span-4">
                <p className="font-mono-num text-[11px] font-medium tracking-wider text-[var(--ink-muted)] uppercase dark:text-[#A3AAC0]">
                  01 · Stakeholder Entry
                </p>
                <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                  {audienceNodes.map((node) => {
                    const Icon = AUDIENCE_ICONS[node.id] ?? Users;
                    const isSelected = selectedNode.id === node.id;
                    const highlighted = isNodeHighlighted(node);

                    return (
                      <button
                        key={node.id}
                        ref={(el) => {
                          audienceRefs.current[node.id] = el;
                        }}
                        type="button"
                        onClick={() => setSelectedId(node.id)}
                        aria-pressed={isSelected}
                        className={`flex min-h-[56px] w-full items-center justify-between gap-3 rounded-xl px-3.5 py-3 text-left transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#EEF2FF] shadow-[inset_0_0_0_1.5px_#3659F5] dark:bg-[#141D3B] dark:shadow-[inset_0_1px_0_rgba(245,247,255,0.16),inset_0_0_0_1px_#456BFF]'
                            : highlighted
                              ? 'bg-[var(--bg-surface)] shadow-[inset_0_0_0_1px_var(--border-strong)] hover:bg-[var(--bg-muted)]/60 dark:bg-[#10172E]/95 dark:shadow-[inset_0_1px_0_rgba(245,247,255,0.07),inset_0_0_0_1px_rgba(69,107,255,0.2)] dark:hover:bg-[#151F3E]'
                              : 'bg-[var(--bg-muted)]/55 opacity-60 shadow-[inset_0_0_0_1px_var(--border-subtle)] hover:opacity-95 dark:bg-[#080B16]/45 dark:opacity-45 dark:shadow-[inset_0_0_0_1px_rgba(245,247,255,0.04)] dark:hover:opacity-85'
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] shadow-[inset_0_0_0_1px_var(--border-strong)] dark:bg-[#456BFF]/15 dark:text-[#32D6E9] dark:shadow-[inset_0_0_0_1px_rgba(69,107,255,0.28)]">
                            <Icon className="h-4 w-4" />
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-[var(--ink-primary)] dark:text-[#F5F7FF]">
                              {node.label}
                            </p>
                            <p className="font-mono-num text-[11px] text-[var(--accent-cyan)]">
                              {node.metricBadge}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`h-2 w-2 shrink-0 rounded-full ${
                            isSelected
                              ? 'bg-[var(--accent-primary)]'
                              : highlighted
                                ? 'bg-[var(--accent-cyan)]'
                                : 'bg-[var(--ink-muted)]/35 dark:bg-white/15'
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Mobile / Tablet Connector Bridge: Audiences -> Core Hub */}
              <div
                aria-hidden="true"
                className="flex flex-col items-center justify-center py-0.5 lg:hidden"
              >
                <svg width="160" height="32" viewBox="0 0 160 32" fill="none">
                  <path
                    d="M 24 2 C 24 18, 80 12, 80 28"
                    stroke={isLight ? '#3659F5' : '#456BFF'}
                    strokeWidth="1.8"
                    strokeDasharray="4 4"
                  />
                  <path
                    d="M 60 2 C 60 16, 80 14, 80 28"
                    stroke={isLight ? '#3659F5' : '#456BFF'}
                    strokeWidth="1.8"
                    strokeDasharray="4 4"
                  />
                  <path
                    d="M 100 2 C 100 16, 80 14, 80 28"
                    stroke={isLight ? '#3659F5' : '#456BFF'}
                    strokeWidth="1.8"
                    strokeDasharray="4 4"
                  />
                  <path
                    d="M 136 2 C 136 18, 80 12, 80 28"
                    stroke={isLight ? '#3659F5' : '#456BFF'}
                    strokeWidth="1.8"
                    strokeDasharray="4 4"
                  />
                  <circle cx="80" cy="28" r="3.5" fill={isLight ? '#3659F5' : '#32D6E9'} />
                </svg>
                <span className="font-mono-num text-[10px] text-[var(--ink-muted)] dark:text-[#A3AAC0]">
                  {activeAudienceCount} active pathway{activeAudienceCount === 1 ? '' : 's'} connected
                </span>
              </div>

              {/* Column 2: Central InteractUp Engine */}
              <div className="flex flex-col items-center justify-center lg:col-span-3">
                <p className="mb-3 font-mono-num text-[11px] font-medium tracking-wider text-[var(--ink-muted)] uppercase dark:text-[#A3AAC0]">
                  02 · Core Hub
                </p>
                <motion.button
                  ref={coreRef}
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setAudienceFilter('all');
                    setSelectedId(coreNode.id);
                  }}
                  aria-pressed={selectedNode.id === coreNode.id}
                  className={`relative flex w-full max-w-xs flex-col items-center rounded-2xl p-6 text-center transition-all cursor-pointer ${
                    selectedNode.id === coreNode.id
                      ? 'bg-[#EEF2FF] shadow-[inset_0_0_0_1.5px_#6D3DF2,0_16px_40px_-16px_rgba(109,61,242,0.35)] dark:bg-[#141D3B] dark:shadow-[inset_0_1px_0_rgba(245,247,255,0.18),inset_0_0_0_1px_#8055FF,0_20px_50px_-15px_rgba(128,85,255,0.45)]'
                      : 'bg-[var(--bg-surface)] shadow-[inset_0_0_0_1px_var(--border-strong)] hover:bg-[var(--bg-muted)]/60 dark:bg-[#10172E] dark:shadow-[inset_0_1px_0_rgba(245,247,255,0.08),inset_0_0_0_1px_rgba(69,107,255,0.2)] dark:hover:bg-[#141D3B]'
                  }`}
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#456BFF]/20 to-[#8055FF]/20 text-[var(--accent-primary)] shadow-[inset_0_0_0_1px_var(--border-strong)] dark:text-[#32D6E9]">
                    <Compass className="h-6 w-6" />
                  </span>
                  <span className="mt-3 text-base font-semibold text-[var(--ink-primary)] dark:text-[#F5F7FF]">
                    {coreNode.label}
                  </span>
                  <span className="mt-1 text-xs text-[var(--ink-secondary)] dark:text-[#A3AAC0]">
                    100% Free Student Core · Institutional Bridges
                  </span>
                  <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-cyan-soft)] px-3 py-1 font-mono-num text-[11px] font-medium text-[var(--accent-cyan)] shadow-[inset_0_0_0_1px_var(--border-strong)] dark:bg-[#32D6E9]/12 dark:text-[#32D6E9] dark:shadow-[inset_0_0_0_1px_rgba(50,214,233,0.3)]">
                    <Sparkles className="h-3 w-3" />
                    {coreNode.metricBadge}
                  </span>
                </motion.button>
              </div>

              {/* Mobile / Tablet Connector Bridge: Core Hub -> Verified Programs */}
              <div
                aria-hidden="true"
                className="flex flex-col items-center justify-center py-0.5 lg:hidden"
              >
                <svg width="160" height="32" viewBox="0 0 160 32" fill="none">
                  <circle cx="80" cy="4" r="3.5" fill={isLight ? '#0E7490' : '#32D6E9'} />
                  <path
                    d="M 80 4 C 80 18, 24 14, 24 30"
                    stroke={isLight ? '#0E7490' : '#32D6E9'}
                    strokeWidth="1.8"
                    strokeDasharray="4 4"
                  />
                  <path
                    d="M 80 4 C 80 18, 60 16, 60 30"
                    stroke={isLight ? '#0E7490' : '#32D6E9'}
                    strokeWidth="1.8"
                    strokeDasharray="4 4"
                  />
                  <path
                    d="M 80 4 C 80 18, 100 16, 100 30"
                    stroke={isLight ? '#0E7490' : '#32D6E9'}
                    strokeWidth="1.8"
                    strokeDasharray="4 4"
                  />
                  <path
                    d="M 80 4 C 80 18, 136 14, 136 30"
                    stroke={isLight ? '#0E7490' : '#32D6E9'}
                    strokeWidth="1.8"
                    strokeDasharray="4 4"
                  />
                </svg>
                <span className="font-mono-num text-[10px] text-[var(--ink-muted)] dark:text-[#A3AAC0]">
                  {activeInitiativeCount} linked program{activeInitiativeCount === 1 ? '' : 's'}
                </span>
              </div>

              {/* Column 3: 8 Initiative & Ecosystem Nodes */}
              <div className="space-y-3 lg:col-span-5">
                <p className="font-mono-num text-[11px] font-medium tracking-wider text-[var(--ink-muted)] uppercase dark:text-[#A3AAC0]">
                  03 · Verified Programs
                </p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {initiativeNodes.map((node) => {
                    const isSelected = selectedNode.id === node.id;
                    const highlighted = isNodeHighlighted(node);

                    return (
                      <button
                        key={node.id}
                        ref={(el) => {
                          initiativeRefs.current[node.id] = el;
                        }}
                        type="button"
                        onClick={() => setSelectedId(node.id)}
                        aria-pressed={isSelected}
                        className={`flex min-h-[82px] flex-col justify-between rounded-xl p-3 text-left transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#ECFEFF] shadow-[inset_0_0_0_1.5px_#0E7490] dark:bg-[#102438] dark:shadow-[inset_0_1px_0_rgba(245,247,255,0.16),inset_0_0_0_1px_#32D6E9]'
                            : highlighted
                              ? 'bg-[var(--bg-surface)] shadow-[inset_0_0_0_1px_var(--border-strong)] hover:bg-[var(--bg-muted)]/60 dark:bg-[#10172E]/95 dark:shadow-[inset_0_1px_0_rgba(245,247,255,0.07),inset_0_0_0_1px_rgba(69,107,255,0.2)] dark:hover:bg-[#151F3E]'
                              : 'bg-[var(--bg-muted)]/55 opacity-55 shadow-[inset_0_0_0_1px_var(--border-subtle)] hover:opacity-95 dark:bg-[#080B16]/45 dark:opacity-40 dark:shadow-[inset_0_0_0_1px_rgba(245,247,255,0.04)] dark:hover:opacity-85'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-mono-num text-[10px] font-medium tracking-wider text-[var(--accent-violet)] uppercase">
                            {node.shortTag}
                          </span>
                          <Layers className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)]/55 dark:text-white/30" />
                        </div>
                        <p className="mt-1 text-[13px] font-medium leading-snug text-[var(--ink-primary)] dark:text-[#F5F7FF]">
                          {node.label}
                        </p>
                        <p className="mt-1.5 font-mono-num text-[11px] text-[var(--accent-cyan)]">
                          {node.metricBadge}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Live Selected Node Inspector */}
          <motion.div
            key={selectedNode.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            className="mt-6 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)]/95 p-5 shadow-[var(--shadow-card)] dark:border-transparent dark:bg-[#080B16]/85 dark:shadow-[inset_0_1px_0_rgba(245,247,255,0.07),inset_0_0_0_1px_rgba(69,107,255,0.24)] sm:p-6"
          >
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[var(--accent-primary-soft)] px-2.5 py-0.5 font-mono-num text-[11px] font-medium tracking-wider text-[var(--accent-primary)] uppercase">
                    {selectedNode.shortTag}
                  </span>
                  <span className="rounded-full bg-[var(--accent-cyan-soft)] px-2.5 py-0.5 font-mono-num text-[11px] font-medium text-[var(--accent-cyan)]">
                    {selectedNode.metricBadge}
                  </span>
                </div>
                <h4 className="text-lg font-semibold text-[var(--ink-primary)] dark:text-[#F5F7FF] sm:text-xl">
                  {selectedNode.label}
                </h4>
                <p className="text-sm text-[var(--ink-secondary)] dark:text-[#A3AAC0]">
                  {selectedNode.summary}
                </p>

                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="mr-1 text-xs text-[var(--ink-muted)]">Connected:</span>
                  {connectedNodes.slice(0, 5).map((conn) => (
                    <button
                      key={conn.id}
                      type="button"
                      onClick={() => setSelectedId(conn.id)}
                      className="min-h-[32px] rounded-full bg-[var(--bg-muted)] px-2.5 py-0.5 text-xs text-[var(--ink-secondary)] shadow-[inset_0_0_0_1px_var(--border-subtle)] transition-colors hover:bg-[var(--accent-primary-soft)] hover:text-[var(--ink-primary)] cursor-pointer dark:bg-[#131A31] dark:text-[#A3AAC0] dark:hover:bg-[#456BFF]/25 dark:hover:text-[#F5F7FF]"
                    >
                      {conn.label}
                    </button>
                  ))}
                  {connectedNodes.length > 5 && (
                    <span className="font-mono-num text-xs text-[var(--ink-muted)]">
                      +{connectedNodes.length - 5} more
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <Button
                  to={selectedNode.targetRoute}
                  variant="primary"
                  size="md"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                >
                  Open {selectedNode.targetRoute}
                </Button>
                {selectedNode.externalUrl && (
                  <Button
                    href={selectedNode.externalUrl}
                    variant="secondary"
                    size="md"
                    rightIcon={<ArrowUpRight className="h-4 w-4" />}
                  >
                    Official Form
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
