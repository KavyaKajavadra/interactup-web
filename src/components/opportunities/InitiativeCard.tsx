import { ArrowUpRight, Bookmark, Calendar, CheckCircle2, Eye } from 'lucide-react';
import { INITIATIVE_CATEGORY_LABELS } from '@/data/initiatives';
import type { Initiative } from '@/types';
import { Badge, Button, Card, type BadgeTone } from '@/components/ui';

interface InitiativeCardProps {
  initiative: Initiative;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onOpenBrief: (initiative: Initiative) => void;
}

const STATUS_BADGE: Record<
  Initiative['status'],
  { label: string; tone: BadgeTone; pulse?: boolean }
> = {
  'open-slots': { label: 'Open Mon/Wed Slots', tone: 'emerald', pulse: true },
  active: { label: 'Active Circle', tone: 'indigo' },
  'invite-only': { label: 'Invite-Only', tone: 'amber' },
};

const FORMAT_TONE: Record<Initiative['format'], BadgeTone> = {
  'Free Community': 'emerald',
  'Invite-Only': 'amber',
  Institutional: 'neutral',
};

export function InitiativeCard({
  initiative,
  isSaved,
  onToggleSave,
  onOpenBrief,
}: InitiativeCardProps) {
  const statusInfo = STATUS_BADGE[initiative.status];

  return (
    <Card interactive className="flex h-full flex-col justify-between gap-5">
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge tone={statusInfo.tone} pulse={statusInfo.pulse}>
              {statusInfo.label}
            </Badge>
            <Badge tone={FORMAT_TONE[initiative.format]}>{initiative.format}</Badge>
          </div>
          <button
            type="button"
            onClick={() => onToggleSave(initiative.id)}
            aria-label={
              isSaved
                ? `Remove ${initiative.title} from Growth Passport`
                : `Save ${initiative.title} to Growth Passport`
            }
            aria-pressed={isSaved}
            className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
              isSaved
                ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
            }`}
          >
            <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
          </button>
        </div>

        <div className="space-y-1.5">
          <span className="font-mono-num text-[11px] font-semibold tracking-wider text-[var(--ink-muted)] uppercase">
            {INITIATIVE_CATEGORY_LABELS[initiative.category]}
          </span>
          <h3 className="text-lg font-bold leading-snug text-[var(--ink-primary)]">
            {initiative.title}
          </h3>
          <p className="text-sm text-[var(--ink-secondary)]">{initiative.tagline}</p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-3 py-2 text-xs font-medium text-[var(--ink-secondary)]">
          <Calendar className="h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" />
          <span>{initiative.cadence}</span>
        </div>

        <ul className="space-y-1.5">
          {initiative.highlights.slice(0, 3).map((point) => (
            <li
              key={point}
              className="flex items-start gap-2 text-xs text-[var(--ink-secondary)] sm:text-sm"
            >
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-emerald)]" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-4">
        <Button
          variant="primary"
          size="sm"
          leftIcon={<Eye className="h-3.5 w-3.5" />}
          onClick={() => onOpenBrief(initiative)}
          className="flex-1"
        >
          View Brief & Apply
        </Button>
        <Button
          href={initiative.externalUrl}
          variant="outline"
          size="sm"
          rightIcon={<ArrowUpRight className="h-3.5 w-3.5" />}
          aria-label={`${initiative.ctaLabel} for ${initiative.title} (opens external link)`}
        >
          Open Link
        </Button>
      </div>
    </Card>
  );
}
