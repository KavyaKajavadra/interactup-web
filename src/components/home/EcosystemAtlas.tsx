import { useMemo, useState } from 'react';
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
import type { AudienceId, EcosystemNode } from '@/types';
import { Badge, Button } from '@/components/ui';

type FilterScope = 'all' | AudienceId;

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

const AUDIENCE_Y = [65, 158, 252, 345];
const INITIATIVE_Y = [34, 86, 138, 190, 242, 294, 346, 396];

export function EcosystemAtlas() {
  const [selectedId, setSelectedId] = useState<string>('core-hub');
  const [audienceFilter, setAudienceFilter] = useState<FilterScope>('all');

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

  function isNodeHighlighted(node: EcosystemNode): boolean {
    if (audienceFilter !== 'all') {
      return node.kind === 'core' || node.audiences.includes(audienceFilter);
    }
    return (
      node.id === selectedNode.id ||
      selectedNode.connectedIds.includes(node.id)
    );
  }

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

  return (
    <div className="frame-shell">
      <div className="overflow-hidden rounded-[var(--radius-md)] bg-[#0D1222] text-[#F5F7FF] shadow-[var(--shadow-specular)]">
        {/* Atlas Header + Audience Lens */}
        <div className="flex flex-col gap-4 border-b border-white/[0.08] bg-[#080B16]/75 px-5 py-5 sm:px-7 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <Badge tone="emerald" pulse>
                Interactive Ecosystem Map
              </Badge>
              <span className="font-mono-num text-xs text-[#A3AAC0]">
                13 Nodes · 4 Pathways
              </span>
            </div>
            <h3 className="mt-2.5 text-xl font-semibold tracking-[-0.025em] text-[#F5F7FF] sm:text-2xl">
              Trace how audiences, initiatives, and platforms connect
            </h3>
          </div>

          <div
            role="group"
            aria-label="Filter ecosystem map by audience"
            className="inline-flex flex-wrap gap-1 rounded-full bg-[#080B16] p-1 shadow-[inset_0_0_0_1px_rgba(245,247,255,0.08)]"
          >
            {FILTER_OPTIONS.map((opt) => {
              const active = audienceFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectFilter(opt.id)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-[#456BFF] text-white shadow-[0_6px_16px_-6px_rgba(69,107,255,0.8)]'
                      : 'text-[#A3AAC0] hover:text-[#F5F7FF]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Graph Surface */}
        <div className="relative bg-atlas-grid p-5 sm:p-7">
          {/* Desktop SVG Connection Overlay */}
          <svg
            viewBox="0 0 1000 420"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
          >
            {audienceNodes.map((node, idx) => {
              const y1 = AUDIENCE_Y[idx] ?? 200;
              const y2 = 210;
              const active = isNodeHighlighted(node);
              return (
                <path
                  key={`edge-${node.id}`}
                  d={`M 305 ${y1} C 380 ${y1}, 370 ${y2}, 425 ${y2}`}
                  fill="none"
                  stroke={active ? '#456BFF' : 'rgba(245,247,255,0.08)'}
                  strokeWidth={active ? 2.2 : 1}
                  strokeDasharray={active ? '6 6' : undefined}
                  className="transition-all duration-300"
                />
              );
            })}

            {initiativeNodes.map((node, idx) => {
              const y1 = 210;
              const y2 = INITIATIVE_Y[idx] ?? 210;
              const active = isNodeHighlighted(node);
              return (
                <path
                  key={`edge-${node.id}`}
                  d={`M 575 ${y1} C 630 ${y1}, 620 ${y2}, 670 ${y2}`}
                  fill="none"
                  stroke={active ? '#32D6E9' : 'rgba(245,247,255,0.08)'}
                  strokeWidth={active ? 2 : 1}
                  strokeDasharray={active ? '6 6' : undefined}
                  className="transition-all duration-300"
                />
              );
            })}
          </svg>

          <div className="relative z-10 grid gap-6 lg:grid-cols-12 lg:items-center">
            {/* Column 1: 4 Audiences */}
            <div className="space-y-3 lg:col-span-4">
              <p className="font-mono-num text-[11px] font-medium tracking-wider text-[#A3AAC0] uppercase">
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
                      type="button"
                      onClick={() => setSelectedId(node.id)}
                      aria-pressed={isSelected}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-3 text-left transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#141D3B] shadow-[inset_0_1px_0_rgba(245,247,255,0.16),inset_0_0_0_1px_#456BFF]'
                          : highlighted
                            ? 'bg-[#10172E]/95 shadow-[inset_0_1px_0_rgba(245,247,255,0.07),inset_0_0_0_1px_rgba(69,107,255,0.2)] hover:bg-[#151F3E]'
                            : 'bg-[#080B16]/45 opacity-40 shadow-[inset_0_0_0_1px_rgba(245,247,255,0.04)] hover:opacity-85'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#456BFF]/15 text-[#32D6E9] shadow-[inset_0_0_0_1px_rgba(69,107,255,0.28)]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-[#F5F7FF]">
                            {node.label}
                          </p>
                          <p className="font-mono-num text-[11px] text-[#32D6E9]">
                            {node.metricBadge}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`h-2 w-2 shrink-0 rounded-full ${
                          isSelected
                            ? 'bg-[#456BFF]'
                            : highlighted
                              ? 'bg-[#32D6E9]'
                              : 'bg-white/15'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Column 2: Central InteractUp Engine */}
            <div className="flex flex-col items-center justify-center lg:col-span-3">
              <p className="mb-3 font-mono-num text-[11px] font-medium tracking-wider text-[#A3AAC0] uppercase">
                02 · Core Hub
              </p>
              <motion.button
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
                    ? 'bg-[#141D3B] shadow-[inset_0_1px_0_rgba(245,247,255,0.18),inset_0_0_0_1px_#8055FF,0_20px_50px_-15px_rgba(128,85,255,0.45)]'
                    : 'bg-[#10172E] shadow-[inset_0_1px_0_rgba(245,247,255,0.08),inset_0_0_0_1px_rgba(69,107,255,0.2)] hover:bg-[#141D3B]'
                }`}
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#456BFF]/25 to-[#8055FF]/25 text-[#32D6E9] shadow-[inset_0_0_0_1px_rgba(69,107,255,0.35)]">
                  <Compass className="h-6 w-6" />
                </span>
                <span className="mt-3 text-base font-semibold text-[#F5F7FF]">
                  {coreNode.label}
                </span>
                <span className="mt-1 text-xs text-[#A3AAC0]">
                  100% Free Student Core · Institutional Bridges
                </span>
                <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#32D6E9]/12 px-3 py-1 font-mono-num text-[11px] font-medium text-[#32D6E9] shadow-[inset_0_0_0_1px_rgba(50,214,233,0.3)]">
                  <Sparkles className="h-3 w-3" />
                  {coreNode.metricBadge}
                </span>
              </motion.button>
            </div>

            {/* Column 3: 8 Initiative & Ecosystem Nodes */}
            <div className="space-y-3 lg:col-span-5">
              <p className="font-mono-num text-[11px] font-medium tracking-wider text-[#A3AAC0] uppercase">
                03 · Verified Programs
              </p>
              <div className="grid gap-2 sm:grid-cols-2">
                {initiativeNodes.map((node) => {
                  const isSelected = selectedNode.id === node.id;
                  const highlighted = isNodeHighlighted(node);

                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedId(node.id)}
                      aria-pressed={isSelected}
                      className={`flex flex-col justify-between rounded-xl p-3 text-left transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#102438] shadow-[inset_0_1px_0_rgba(245,247,255,0.16),inset_0_0_0_1px_#32D6E9]'
                          : highlighted
                            ? 'bg-[#10172E]/95 shadow-[inset_0_1px_0_rgba(245,247,255,0.07),inset_0_0_0_1px_rgba(69,107,255,0.2)] hover:bg-[#151F3E]'
                            : 'bg-[#080B16]/45 opacity-35 shadow-[inset_0_0_0_1px_rgba(245,247,255,0.04)] hover:opacity-85'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-mono-num text-[10px] font-medium tracking-wider text-[#8055FF] uppercase">
                          {node.shortTag}
                        </span>
                        <Layers className="h-3.5 w-3.5 shrink-0 text-white/30" />
                      </div>
                      <p className="mt-1 text-[13px] font-medium text-[#F5F7FF] leading-snug">
                        {node.label}
                      </p>
                      <p className="mt-1.5 font-mono-num text-[11px] text-[#32D6E9]">
                        {node.metricBadge}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Live Selected Node Inspector */}
          <motion.div
            key={selectedNode.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            className="mt-6 rounded-xl bg-[#080B16]/85 p-5 shadow-[inset_0_1px_0_rgba(245,247,255,0.07),inset_0_0_0_1px_rgba(69,107,255,0.24)] sm:p-6"
          >
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#456BFF]/20 px-2.5 py-0.5 font-mono-num text-[11px] font-medium text-[#A3AAC0] uppercase tracking-wider">
                    {selectedNode.shortTag}
                  </span>
                  <span className="rounded-full bg-[#32D6E9]/14 px-2.5 py-0.5 font-mono-num text-[11px] font-medium text-[#32D6E9]">
                    {selectedNode.metricBadge}
                  </span>
                </div>
                <h4 className="text-lg font-semibold text-[#F5F7FF] sm:text-xl">
                  {selectedNode.label}
                </h4>
                <p className="text-sm text-[#A3AAC0]">{selectedNode.summary}</p>

                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="text-xs text-[#727B99] mr-1">Connected:</span>
                  {connectedNodes.slice(0, 5).map((conn) => (
                    <button
                      key={conn.id}
                      type="button"
                      onClick={() => setSelectedId(conn.id)}
                      className="rounded-full bg-[#131A31] px-2.5 py-0.5 text-xs text-[#A3AAC0] shadow-[inset_0_0_0_1px_rgba(245,247,255,0.06)] transition-colors hover:bg-[#456BFF]/25 hover:text-[#F5F7FF] cursor-pointer"
                    >
                      {conn.label}
                    </button>
                  ))}
                  {connectedNodes.length > 5 && (
                    <span className="font-mono-num text-xs text-[#727B99]">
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
