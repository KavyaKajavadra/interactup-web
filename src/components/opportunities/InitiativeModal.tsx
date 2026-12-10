import { ArrowRight, ArrowUpRight, Bookmark, Calendar, CheckCircle2, Users } from 'lucide-react';
import { INITIATIVE_CATEGORY_LABELS } from '@/data/initiatives';
import type { AudienceId, Initiative } from '@/types';
import { Badge, Button, Modal } from '@/components/ui';

interface InitiativeModalProps {
  initiative: Initiative | null;
  isSaved: boolean;
  onClose: () => void;
  onToggleSave: (id: string) => void;
}

const AUDIENCE_LABEL: Record<AudienceId, string> = {
  students: 'Students & Young Pros',
  colleges: 'Colleges & Institutions',
  brands: 'Brands & Partners',
  communities: 'Communities & Founders',
};

export function InitiativeModal({
  initiative,
  isSaved,
  onClose,
  onToggleSave,
}: InitiativeModalProps) {
  if (!initiative) return null;

  return (
    <Modal
      isOpen={Boolean(initiative)}
      onClose={onClose}
      title={initiative.title}
      description={initiative.tagline}
      maxWidthClass="max-w-2xl"
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="indigo">
            {INITIATIVE_CATEGORY_LABELS[initiative.category]}
          </Badge>
          <Badge tone={initiative.format === 'Free Community' ? 'emerald' : 'amber'}>
            {initiative.format}
          </Badge>
          <Badge tone="neutral">
            <Calendar className="h-3 w-3" />
            {initiative.cadence}
          </Badge>
        </div>

        <p className="text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
          {initiative.description}
        </p>

        <div className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-muted)] p-4 space-y-3">
          <h4 className="text-xs font-semibold tracking-wider text-[var(--ink-muted)] uppercase">
            Key Program Details
          </h4>
          <ul className="space-y-2">
            {initiative.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2 text-sm text-[var(--ink-primary)]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-emerald)]" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-muted)]">
              <Users className="h-3.5 w-3.5" /> Best for:
            </span>
            {initiative.targetAudiences.map((aud) => (
              <Badge key={aud} tone="neutral">
                {AUDIENCE_LABEL[aud]}
              </Badge>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
          <Button
            variant={isSaved ? 'secondary' : 'outline'}
            size="md"
            leftIcon={<Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current text-[var(--accent-primary)]' : ''}`} />}
            onClick={() => onToggleSave(initiative.id)}
          >
            {isSaved ? 'Saved in Passport' : 'Save to Passport'}
          </Button>

          <div className="flex flex-wrap items-center gap-2">
            {initiative.recommendedRoute !== '/opportunities' && (
              <Button
                to={initiative.recommendedRoute}
                variant="ghost"
                size="md"
                rightIcon={<ArrowRight className="h-4 w-4" />}
                onClick={onClose}
              >
                Open Related Hub
              </Button>
            )}
            <Button
              href={initiative.externalUrl}
              variant="primary"
              size="md"
              rightIcon={<ArrowUpRight className="h-4 w-4" />}
            >
              {initiative.ctaLabel}
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
