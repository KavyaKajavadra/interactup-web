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
  { id: 'all', label: 'Full Ecosystem' },
  { id: 'students', label: 'Students' },
  { id: 'colleges', label: 'Colleges' },
  { id: 'brands', label: 'Brands' },
  { id: 'communities', label: 'Communities' },
];

const AUDIENCE_ICONS: Record<string, typeof Users> = {
  'aud-students': GraduationCap,
  'aud-colleges': Building2,
  'aud-brands': Handshake,
  'aud-communities': Users,
};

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
    <div className="overflow-hidden rounded-[var(--radius-lg)] border border-slate-800 bg-[#090d16] text-slate-50 shadow-[var(--shadow-elevated)]">
      {/* Atlas Header + Audience Lens */}
      <div className="flex flex-col gap-4 border-b border-slate-800/90 bg-slate-950/60 px-5 py-5 sm:px-7 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Badge tone="emerald" pulse>
              Interactive Ecosystem Map
            </Badge>
            <span className="font-mono-num text-xs text-slate-400">
              13 Connected Nodes
            </span>
          </div>
          <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl">
            How InteractUp Connects Audiences to Initiatives
          </h3>
          <p className="mt-1 text-sm text-slate-400">
            Filter by stakeholder or select any node to inspect pathways, metrics, and direct entry routes.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter ecosystem map by audience"
          className="flex flex-wrap gap-1.5"
        >
          {FILTER_OPTIONS.map((opt) => {
            const active = audienceFilter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleSelectFilter(opt.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'border border-slate-800 bg-slate-900/80 text-slate-300 hover:border-slate-700 hover:text-white'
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
        {/* Ambient radial highlights */}
        <div
          className="pointer-events-none absolute -top-24 left-1/3 h-64 w-64 rounded-full bg-indigo-600/15 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 right-1/4 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative grid gap-6 lg:grid-cols-12 lg:items-center">
          {/* Column 1: 4 Audiences */}
          <div className="space-y-3 lg:col-span-4">
            <p className="font-mono-num text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
              01 · Stakeholder Entry Points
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
                    className={`group flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-3 text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'border-indigo-400 bg-indigo-950/60 ring-2 ring-indigo-500/40'
                        : highlighted
                          ? 'border-slate-700 bg-slate-900/90 hover:border-indigo-500/60'
                          : 'border-slate-800/70 bg-slate-950/60 opacity-45 hover:opacity-85'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                          isSelected
                            ? 'border-indigo-400/40 bg-indigo-500/20 text-indigo-300'
                            : 'border-slate-800 bg-slate-900 text-slate-300'
                        }`}
                      >
                        <Icon className="h-4.5 w-4.5" />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-white">
                          {node.label}
                        </p>
                        <p className="font-mono-num text-[11px] text-emerald-400">
                          {node.metricBadge}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`h-2 w-2 shrink-0 rounded-full ${
                        isSelected
                          ? 'bg-indigo-400'
                          : highlighted
                            ? 'bg-emerald-400/80'
                            : 'bg-slate-700'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Column 2: Central InteractUp Hub */}
          <div className="flex flex-col items-center justify-center lg:col-span-3">
            <p className="mb-3 font-mono-num text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
              02 · Core Engine
            </p>
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => {
                setAudienceFilter('all');
                setSelectedId(coreNode.id);
              }}
              aria-pressed={selectedNode.id === coreNode.id}
              className={`relative flex w-full max-w-xs flex-col items-center rounded-2xl border p-6 text-center transition-all cursor-pointer ${
                selectedNode.id === coreNode.id
                  ? 'border-indigo-400 bg-gradient-to-b from-indigo-950/90 to-slate-900 ring-2 ring-indigo-500/40'
                  : 'border-slate-700 bg-slate-900/90 hover:border-indigo-500/60'
              }`}
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600/20 border border-indigo-400/40 text-indigo-300">
                <Compass className="h-6 w-6" />
              </span>
              <span className="mt-3 text-base font-bold text-white">
                {coreNode.label}
              </span>
              <span className="mt-1 text-xs text-slate-300">
                100% Free Student Core · Institutional & Brand Bridges
              </span>
              <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono-num text-xs font-semibold text-emerald-300">
                <Sparkles className="h-3.5 w-3.5" />
                {coreNode.metricBadge}
              </span>
            </motion.button>
          </div>

          {/* Column 3: 8 Initiative & Ecosystem Nodes */}
          <div className="space-y-3 lg:col-span-5">
            <p className="font-mono-num text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
              03 · Verified Programs & Hubs
            </p>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {initiativeNodes.map((node) => {
                const isSelected = selectedNode.id === node.id;
                const highlighted = isNodeHighlighted(node);

                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedId(node.id)}
                    aria-pressed={isSelected}
                    className={`flex flex-col justify-between rounded-xl border p-3 text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'border-emerald-400 bg-emerald-950/50 ring-2 ring-emerald-500/35'
                        : highlighted
                          ? 'border-slate-700 bg-slate-900/90 hover:border-emerald-500/50'
                          : 'border-slate-800/70 bg-slate-950/60 opacity-40 hover:opacity-85'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[10px] font-semibold tracking-wider text-indigo-300 uppercase">
                        {node.shortTag}
                      </span>
                      <Layers className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                    </div>
                    <p className="mt-1.5 text-sm font-semibold text-white leading-snug">
                      {node.label}
                    </p>
                    <p className="mt-2 font-mono-num text-[11px] text-slate-400">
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
          transition={{ duration: 0.2 }}
          className="mt-6 rounded-xl border border-slate-800 bg-slate-950/85 p-5 sm:p-6"
        >
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-indigo-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-300 uppercase tracking-wider">
                  {selectedNode.shortTag}
                </span>
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono-num text-[11px] font-semibold text-emerald-300">
                  {selectedNode.metricBadge}
                </span>
              </div>
              <h4 className="text-lg font-bold text-white sm:text-xl">
                {selectedNode.label}
              </h4>
              <p className="text-sm text-slate-300">{selectedNode.summary}</p>

              {/* Connected Node Jump Pills */}
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className="text-xs text-slate-400 mr-1">Connected to:</span>
                {connectedNodes.slice(0, 5).map((conn) => (
                  <button
                    key={conn.id}
                    type="button"
                    onClick={() => setSelectedId(conn.id)}
                    className="rounded-md border border-slate-800 bg-slate-900 px-2 py-0.5 text-xs text-slate-300 transition-colors hover:border-indigo-500/50 hover:text-white cursor-pointer"
                  >
                    {conn.label}
                  </button>
                ))}
                {connectedNodes.length > 5 && (
                  <span className="text-xs text-slate-500">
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
                  variant="outline"
                  size="md"
                  rightIcon={<ArrowUpRight className="h-4 w-4" />}
                  className="border-slate-700 text-slate-200 hover:bg-slate-800"
                >
                  Official Form
                </Button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
