import { ArrowRight, ArrowUpRight, Bookmark, CheckCircle2, Mic, Printer, Trash2 } from 'lucide-react';
import { INITIATIVES } from '@/data/initiatives';
import type { PassportState } from '@/types';
import { Badge, Button, Card } from '@/components/ui';

interface PassportSummarySectionProps {
  passport: PassportState;
  onRemoveSaved: (id: string) => void;
  onClearHistory: () => void;
}

export function PassportSummarySection({
  passport,
  onRemoveSaved,
  onClearHistory,
}: PassportSummarySectionProps) {
  const savedInitiatives = INITIATIVES.filter((item) =>
    passport.savedInitiativeIds.includes(item.id),
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold">Your Saved Circles &amp; Speaker History</h2>
          <p className="text-sm text-[var(--ink-secondary)]">
            Review your shortlisted circles, unlocked milestones, and 30-second speaking logs—print
            or export as PDF anytime.
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          leftIcon={<Printer className="h-4 w-4" />}
          onClick={() => window.print()}
        >
          Print Passport Summary
        </Button>
      </div>

      {/* Unlocked Milestones */}
      <Card tone="muted" padding="md">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold tracking-wider text-[var(--ink-muted)] uppercase">
            Unlocked Milestones:
          </span>
          {passport.completedMilestones.length > 0 ? (
            passport.completedMilestones.map((m) => (
              <Badge key={m} tone="emerald">
                <CheckCircle2 className="h-3 w-3" /> {m}
              </Badge>
            ))
          ) : (
            <span className="text-xs text-[var(--ink-secondary)]">
              Complete a 30s Speaker drill, bookmark a circle, or log a Streak Ladder win to unlock milestones.
            </span>
          )}
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Saved Initiatives */}
        <Card padding="lg" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 text-lg font-bold">
              <Bookmark className="h-4.5 w-4.5 text-[var(--accent-primary)]" />
              Saved Initiatives ({savedInitiatives.length})
            </h3>
            <Button
              to="/opportunities"
              variant="ghost"
              size="sm"
              rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
            >
              Browse Hub
            </Button>
          </div>

          {savedInitiatives.length > 0 ? (
            <ul className="space-y-2.5">
              {savedInitiatives.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-muted)] p-3"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-[var(--ink-primary)]">
                      {item.title}
                    </p>
                    <p className="truncate text-xs text-[var(--ink-secondary)]">
                      {item.cadence}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <Button
                      href={item.externalUrl}
                      variant="outline"
                      size="sm"
                      rightIcon={<ArrowUpRight className="h-3 w-3" />}
                    >
                      Apply
                    </Button>
                    <button
                      type="button"
                      onClick={() => onRemoveSaved(item.id)}
                      aria-label={`Remove ${item.title} from saved circles`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--ink-muted)] hover:border-red-500/40 hover:text-[var(--accent-coral)] cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="rounded-lg border border-dashed border-[var(--border-strong)] p-6 text-center">
              <p className="text-sm text-[var(--ink-secondary)]">
                No circles bookmarked yet. Use the Opportunity Hub or Circle Finder to save tracks
                you want to join.
              </p>
              <Button to="/opportunities" variant="primary" size="sm" className="mt-3">
                Explore Opportunities
              </Button>
            </div>
          )}
        </Card>

        {/* Recent 30s Speaker Lab History */}
        <Card padding="lg" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 text-lg font-bold">
              <Mic className="h-4.5 w-4.5 text-[var(--accent-emerald)]" />
              30s Speaker Lab History ({passport.boothSessions.length})
            </h3>
            {passport.boothSessions.length > 0 && (
              <button
                type="button"
                onClick={onClearHistory}
                className="inline-flex min-h-[40px] items-center rounded-lg px-2.5 text-xs font-medium text-[var(--ink-muted)] hover:bg-[var(--bg-muted)] hover:text-[var(--accent-coral)] cursor-pointer"
              >
                Clear History
              </button>
            )}
          </div>

          {passport.boothSessions.length > 0 ? (
            <ul className="space-y-2.5">
              {passport.boothSessions.slice(0, 5).map((session) => (
                <li
                  key={session.id}
                  className="space-y-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-muted)] p-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Badge tone={session.usedFallbackTimer ? 'amber' : 'emerald'}>
                        {session.usedFallbackTimer ? 'Timed Practice' : `${session.wpm} WPM`}
                      </Badge>
                      {session.selfEvaluation && (
                        <Badge tone="indigo">
                          Self-Check: {session.selfEvaluation.score}/{session.selfEvaluation.total}
                        </Badge>
                      )}
                    </div>
                    <span className="font-mono-num text-[11px] text-[var(--ink-muted)]">
                      {new Date(session.completedAt).toLocaleDateString()} · {session.durationSec}s
                    </span>
                  </div>
                  <p className="line-clamp-2 text-xs font-medium text-[var(--ink-primary)]">
                    {session.promptTopic}
                  </p>
                  {!session.usedFallbackTimer && session.wordCount > 0 && (
                    <p className="font-mono-num text-[11px] text-[var(--ink-secondary)]">
                      {session.wordCount} words · {session.fillerCount} filler words
                    </p>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <div className="rounded-lg border border-dashed border-[var(--border-strong)] p-6 text-center">
              <p className="text-sm text-[var(--ink-secondary)]">
                Complete a 30-second challenge above to record your first speaking session here.
              </p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
