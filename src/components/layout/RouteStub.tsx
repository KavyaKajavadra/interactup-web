import { ArrowLeft, Code2, FileCode2, GitBranch, CheckSquare } from 'lucide-react';
import { Badge, Button, Card } from '@/components/ui';
import type { OwnerId, RoutePath } from '@/types';

interface RouteStubProps {
  route: RoutePath;
  title: string;
  owner: OwnerId;
  ownerRole: string;
  branchName: string;
  pageFile: string;
  dataContractFile: string;
  summary: string;
  deliverables: string[];
  sharedImports: string[];
}

const OWNER_TONE = {
  kavya: 'indigo',
  neel: 'emerald',
  yash: 'amber',
} as const;

export function RouteStub({
  route,
  title,
  owner,
  ownerRole,
  branchName,
  pageFile,
  dataContractFile,
  summary,
  deliverables,
  sharedImports,
}: RouteStubProps) {
  const ownerDisplay = owner.charAt(0).toUpperCase() + owner.slice(1);

  return (
    <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Button
          to="/"
          variant="ghost"
          size="sm"
          leftIcon={<ArrowLeft className="h-4 w-4" />}
        >
          Back to Ecosystem Home
        </Button>
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone={OWNER_TONE[owner]}>
            Owner: {ownerDisplay} ({ownerRole})
          </Badge>
          <Badge tone="neutral">Route: {route}</Badge>
        </div>
      </div>

      <Card padding="lg" className="space-y-6">
        <div className="space-y-2">
          <span className="font-mono-num text-xs font-semibold tracking-wider text-[var(--accent-primary)] uppercase">
            Phase 1 Architecture Stub · Ready for Phase 2 Implementation
          </span>
          <h1 className="text-2xl font-extrabold sm:text-3xl">{title}</h1>
          <p className="text-sm text-[var(--ink-secondary)] sm:text-base">
            {summary}
          </p>
        </div>

        <div className="grid gap-4 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-muted)] p-4 sm:grid-cols-3">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ink-muted)]">
              <FileCode2 className="h-3.5 w-3.5" /> Page Module
            </span>
            <p className="font-mono-num text-xs font-medium break-all">{pageFile}</p>
          </div>
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ink-muted)]">
              <Code2 className="h-3.5 w-3.5" /> Data Contract
            </span>
            <p className="font-mono-num text-xs font-medium break-all">{dataContractFile}</p>
          </div>
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ink-muted)]">
              <GitBranch className="h-3.5 w-3.5" /> Feature Branch
            </span>
            <p className="font-mono-num text-xs font-medium break-all">{branchName}</p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-3">
            <h2 className="text-base font-bold">Planned Deliverables</h2>
            <ul className="space-y-2">
              {deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm text-[var(--ink-secondary)]"
                >
                  <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-base font-bold">Shared Contracts & UI Available</h2>
            <ul className="space-y-2">
              {sharedImports.map((imp) => (
                <li
                  key={imp}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 font-mono-num text-xs text-[var(--ink-primary)]"
                >
                  {imp}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Card>
    </section>
  );
}
