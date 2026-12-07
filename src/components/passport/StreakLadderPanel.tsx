import { useState } from 'react';
import { Award, CheckCircle2, Flame, PauseCircle, RotateCcw, ShieldCheck, Trophy } from 'lucide-react';
import { STREAK_TIER_META, STREAK_TIERS } from '@/data/initiatives';
import type { StreakTier } from '@/types';
import { Badge, Button, Card } from '@/components/ui';

interface StreakLadderPanelProps {
  currentTier: StreakTier;
  streakCount: number;
  onLogWin: () => string;
  onLogLoss: () => string;
  onReset: () => void;
}

export function StreakLadderPanel({
  currentTier,
  streakCount,
  onLogWin,
  onLogLoss,
  onReset,
}: StreakLadderPanelProps) {
  const [feedMessage, setFeedMessage] = useState<string>(
    'Win impromptu debates, fluency batches, or active showcases to climb from Bronze 2 to Gold 1. Losses pause your streak without erasing your rank.',
  );

  const currentIdx = STREAK_TIERS.indexOf(currentTier);

  function handleWin() {
    const msg = onLogWin();
    setFeedMessage(msg);
  }

  function handleLoss() {
    const msg = onLogLoss();
    setFeedMessage(msg);
  }

  function handleReset() {
    onReset();
    setFeedMessage('Streak Ladder reset to NEWCOMER (0 wins).');
  }

  return (
    <Card padding="lg" className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="indigo">Certificate Streak System</Badge>
            <Badge tone={STREAK_TIER_META[currentTier].accent}>
              Current Rank: {currentTier}
            </Badge>
          </div>
          <h2 className="text-2xl font-bold">Bronze 2 → Gold 1 Achievement Ladder</h2>
          <p className="max-w-2xl text-sm text-[var(--ink-secondary)]">
            Track your real competition progress locally. Losing a match pauses your active win
            streak at <strong className="text-[var(--ink-primary)]">0</strong> while keeping your
            highest earned tier safely locked.
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-4 py-3">
          <Flame
            className={`h-6 w-6 ${
              streakCount > 0 ? 'text-[var(--accent-amber)]' : 'text-[var(--ink-muted)]'
            }`}
          />
          <div>
            <p className="font-mono-num text-2xl font-extrabold leading-none">
              {streakCount}
            </p>
            <p className="mt-1 text-xs font-medium text-[var(--ink-secondary)]">
              Active Win Streak
            </p>
          </div>
        </div>
      </div>

      {/* 7-Tier Visual Ladder */}
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-7">
        {STREAK_TIERS.map((tier, idx) => {
          const meta = STREAK_TIER_META[tier];
          const isCurrent = tier === currentTier;
          const isAchieved = idx <= currentIdx;
          return (
            <div
              key={tier}
              className={`relative flex flex-col justify-between rounded-[var(--radius-md)] border p-3.5 transition-all ${
                isCurrent
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] shadow-xs'
                  : isAchieved
                    ? 'border-emerald-500/40 bg-[var(--accent-emerald-soft)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-muted)] opacity-75'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="font-mono-num text-[11px] font-semibold text-[var(--ink-muted)]">
                  {meta.minWinsHint}
                </span>
                {isCurrent ? (
                  <Trophy className="h-4 w-4 text-[var(--accent-primary)]" />
                ) : isAchieved ? (
                  <CheckCircle2 className="h-4 w-4 text-[var(--accent-emerald)]" />
                ) : (
                  <Award className="h-4 w-4 text-[var(--ink-muted)]" />
                )}
              </div>
              <div className="mt-3">
                <p className="font-mono-num text-sm font-extrabold text-[var(--ink-primary)]">
                  {tier}
                </p>
                <p className="mt-1 text-[11px] leading-snug text-[var(--ink-secondary)]">
                  {meta.subtitle}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Status Feed & Rules */}
      <div className="grid gap-4 lg:grid-cols-12 lg:items-center">
        <div
          role="status"
          aria-live="polite"
          className="flex items-start gap-2.5 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-muted)] p-3.5 text-xs text-[var(--ink-primary)] lg:col-span-7 sm:text-sm"
        >
          <ShieldCheck className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[var(--accent-emerald)]" />
          <span>{feedMessage}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 lg:col-span-5 lg:justify-end">
          <Button
            variant="emerald"
            size="md"
            leftIcon={<Trophy className="h-4 w-4" />}
            onClick={handleWin}
          >
            Log Showcase Win
          </Button>
          <Button
            variant="outline"
            size="md"
            leftIcon={<PauseCircle className="h-4 w-4 text-[var(--accent-amber)]" />}
            onClick={handleLoss}
          >
            Log Loss (Pause)
          </Button>
          <Button
            variant="ghost"
            size="sm"
            leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
            onClick={handleReset}
          >
            Reset
          </Button>
        </div>
      </div>
    </Card>
  );
}
