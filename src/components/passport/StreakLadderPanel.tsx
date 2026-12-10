import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Award,
  CalendarClock,
  CheckCircle2,
  Flame,
  PauseCircle,
  RotateCcw,
  ShieldCheck,
  Trophy,
  X,
} from 'lucide-react';
import { STREAK_TIER_META, STREAK_TIERS } from '@/data/initiatives';
import {
  getLocalDateKey,
  type LogStreakWinInput,
  type LogStreakWinResult,
} from '@/hooks/usePassport';
import type { StreakTier, StreakWinEntry } from '@/types';
import { Badge, Button, Card, Input, Select } from '@/components/ui';

interface StreakLadderPanelProps {
  currentTier: StreakTier;
  streakCount: number;
  lastWinDate?: string;
  winHistory?: StreakWinEntry[];
  onLogWin: (input: LogStreakWinInput) => LogStreakWinResult;
  onLogLoss: () => string;
  onReset: () => void;
}

const SHOWCASE_CATEGORIES = [
  { value: 'Impromptu Debate', label: 'Impromptu Debate' },
  { value: 'JAM 2.0 Clash', label: 'JAM 2.0 Speaking Clash' },
  { value: 'Mock Press Panel', label: 'Mock Press Panel' },
  { value: 'Fluency Chapter Showcase', label: 'Mon/Wed Fluency Chapter' },
  { value: 'Casing Challenge', label: 'Soft Skills Casing Challenge' },
  { value: 'Startup Launchpad Pitch', label: 'Startup Launchpad Pitch' },
];

export function StreakLadderPanel({
  currentTier,
  streakCount,
  lastWinDate,
  winHistory = [],
  onLogWin,
  onLogLoss,
  onReset,
}: StreakLadderPanelProps) {
  const [feedMessage, setFeedMessage] = useState<string>(
    'Win impromptu debates, fluency batches, or active showcases to climb from Bronze 2 to Gold 1. Losses pause your streak without erasing your rank.',
  );
  const [feedTone, setFeedTone] = useState<'neutral' | 'success' | 'warning'>('neutral');
  const [isWinFormOpen, setIsWinFormOpen] = useState(false);
  const [category, setCategory] = useState(SHOWCASE_CATEGORIES[0].value);
  const [winDetails, setWinDetails] = useState('');
  const [proofLink, setProofLink] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const currentIdx = STREAK_TIERS.indexOf(currentTier);
  const todayKey = getLocalDateKey();
  const alreadyLoggedToday = lastWinDate === todayKey;

  function handleOpenWinForm() {
    setFormError(null);
    if (alreadyLoggedToday) {
      setFeedTone('warning');
      setFeedMessage(
        `Daily streak win already logged today (${todayKey}). Only 1 showcase win increments your streak per day—return tomorrow to extend it!`,
      );
      setIsWinFormOpen(false);
      return;
    }
    setIsWinFormOpen((prev) => !prev);
  }

  function handleWinSubmit(e: FormEvent) {
    e.preventDefault();
    setFormError(null);

    if (!confirmed) {
      setFormError('Please confirm that this win occurred in a verified InteractUp showcase.');
      return;
    }

    const res = onLogWin({
      category,
      details: winDetails,
      proofLink,
    });

    if (!res.ok) {
      setFormError(res.message);
      setFeedTone('warning');
      setFeedMessage(res.message);
      return;
    }

    setFeedTone('success');
    setFeedMessage(res.message);
    setWinDetails('');
    setProofLink('');
    setConfirmed(false);
    setIsWinFormOpen(false);
  }

  function handleLoss() {
    const msg = onLogLoss();
    setFeedTone('warning');
    setFeedMessage(msg);
    setIsWinFormOpen(false);
  }

  function handleReset() {
    onReset();
    setFeedTone('neutral');
    setFeedMessage('Streak Ladder reset to NEWCOMER (0 wins).');
    setIsWinFormOpen(false);
    setFormError(null);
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
            {alreadyLoggedToday && (
              <Badge tone="emerald">
                <CalendarClock className="h-3 w-3" /> Today&rsquo;s Win Logged
              </Badge>
            )}
          </div>
          <h2 className="text-2xl font-bold">Bronze 2 → Gold 1 Achievement Ladder</h2>
          <p className="max-w-2xl text-sm text-[var(--ink-secondary)]">
            Track your verified competition progress across live showcases. Losing a match pauses
            your active win streak at <strong className="text-[var(--ink-primary)]">0</strong>{' '}
            while keeping your highest earned tier safely locked.
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-3 self-start rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-4 py-3">
          <Flame
            className={`h-6 w-6 ${
              streakCount > 0 ? 'text-[var(--accent-amber)]' : 'text-[var(--ink-muted)]'
            }`}
          />
          <div>
            <p className="font-mono-num text-2xl font-extrabold leading-none text-[var(--ink-primary)]">
              {streakCount}
            </p>
            <p className="mt-1 text-xs font-medium text-[var(--ink-secondary)]">
              Active Win Streak
            </p>
          </div>
        </div>
      </div>

      {/* 7-Tier Visual Ladder */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 xl:grid-cols-7">
        {STREAK_TIERS.map((tier, idx) => {
          const meta = STREAK_TIER_META[tier];
          const isCurrent = tier === currentTier;
          const isAchieved = idx <= currentIdx;
          const isSeventh = idx === STREAK_TIERS.length - 1;
          return (
            <div
              key={tier}
              className={`relative flex min-w-0 flex-col justify-between gap-3 rounded-[var(--radius-md)] border p-3.5 transition-all ${
                isSeventh ? 'col-span-2 md:col-span-2 xl:col-span-1' : ''
              } ${
                isCurrent
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] shadow-xs'
                  : isAchieved
                    ? 'border-[var(--accent-emerald)]/45 bg-[var(--accent-emerald-soft)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-muted)]/60'
              }`}
            >
              <div className="flex items-center justify-between gap-1.5">
                <span className="font-mono-num text-[11px] font-semibold text-[var(--ink-muted)]">
                  {meta.minWinsHint}
                </span>
                {isCurrent ? (
                  <Trophy className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                ) : isAchieved ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent-emerald)]" />
                ) : (
                  <Award className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" />
                )}
              </div>
              <div className="min-w-0">
                <p className="font-mono-num text-sm font-extrabold tracking-tight text-[var(--ink-primary)]">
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

      {/* Status Feed & Action Controls */}
      <div className="grid gap-4 lg:grid-cols-12 lg:items-center">
        <div
          role="status"
          aria-live="polite"
          className={`flex items-start gap-2.5 rounded-[var(--radius-md)] border p-3.5 text-xs sm:text-sm lg:col-span-7 ${
            feedTone === 'warning'
              ? 'border-[var(--accent-amber)]/35 bg-[var(--accent-amber-soft)] text-[var(--ink-primary)]'
              : feedTone === 'success'
                ? 'border-[var(--accent-emerald)]/35 bg-[var(--accent-emerald-soft)] text-[var(--ink-primary)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-muted)] text-[var(--ink-primary)]'
          }`}
        >
          {feedTone === 'warning' ? (
            <AlertCircle className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[var(--accent-amber)]" />
          ) : (
            <ShieldCheck className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[var(--accent-emerald)]" />
          )}
          <span>{feedMessage}</span>
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center lg:col-span-5 lg:justify-end">
          <Button
            variant="emerald"
            size="md"
            leftIcon={<Trophy className="h-4 w-4" />}
            onClick={handleOpenWinForm}
            disabled={alreadyLoggedToday}
            title={
              alreadyLoggedToday
                ? 'Daily limit: 1 showcase win per calendar day'
                : 'Log a verified showcase win'
            }
            className="w-full sm:w-auto"
          >
            {alreadyLoggedToday ? 'Logged Today (Cooldown)' : 'Log Showcase Win'}
          </Button>
          <Button
            variant="outline"
            size="md"
            leftIcon={<PauseCircle className="h-4 w-4 text-[var(--accent-amber)]" />}
            onClick={handleLoss}
            className="w-full sm:w-auto"
          >
            Log Loss (Pause)
          </Button>
          <Button
            variant="ghost"
            size="sm"
            leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
            onClick={handleReset}
            className="w-full sm:w-auto"
          >
            Reset
          </Button>
        </div>
      </div>

      {/* Validated Showcase Win Form */}
      {isWinFormOpen && !alreadyLoggedToday && (
        <form
          onSubmit={handleWinSubmit}
          className="space-y-4 rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--bg-muted)]/60 p-4 sm:p-5"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-[var(--ink-primary)]">
                Verify Today&rsquo;s Showcase Win
              </h3>
              <p className="text-xs text-[var(--ink-secondary)]">
                One verified showcase win per calendar day counts toward your Streak Ladder rank.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsWinFormOpen(false)}
              aria-label="Close showcase win form"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[var(--ink-muted)] hover:bg-[var(--bg-surface)] hover:text-[var(--ink-primary)] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Select
              label="Showcase / Competition Format"
              name="streak-win-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              options={SHOWCASE_CATEGORIES}
            />
            <Input
              label="Session Proof / Mentor Note (Optional)"
              name="streak-win-proof"
              value={proofLink}
              onChange={(e) => setProofLink(e.target.value)}
              placeholder="e.g., Host: Mrs. Shukla / Batch #12 or LinkedIn URL"
            />
          </div>

          <Input
            label="Win Details & Speaking Topic (Required, min 12 chars)"
            name="streak-win-details"
            value={winDetails}
            onChange={(e) => setWinDetails(e.target.value)}
            placeholder="e.g., Won Sunday JAM 2.0 round defending AI literacy in Indian colleges"
            required
          />

          <label className="flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium text-[var(--ink-primary)]">
            <input
              type="checkbox"
              checked={confirmed}
              onChange={(e) => setConfirmed(e.target.checked)}
              className="h-4.5 w-4.5 shrink-0 rounded accent-[var(--accent-primary)]"
            />
            <span>
              I confirm this showcase win took place in a real InteractUp session today ({todayKey}).
            </span>
          </label>

          {formError && (
            <p
              role="alert"
              className="flex items-center gap-2 text-xs font-medium text-[var(--accent-coral)]"
            >
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{formError}</span>
            </p>
          )}

          <div className="flex flex-wrap items-center justify-end gap-2.5">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setIsWinFormOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="emerald"
              size="md"
              leftIcon={<CheckCircle2 className="h-4 w-4" />}
            >
              Submit Verified Win
            </Button>
          </div>
        </form>
      )}

      {/* Recent Verified Win Log */}
      {winHistory.length > 0 && (
        <div className="space-y-2.5 border-t border-[var(--border-subtle)] pt-4">
          <p className="font-mono-num text-[11px] font-semibold tracking-wider text-[var(--ink-muted)] uppercase">
            Recent Verified Wins ({winHistory.length})
          </p>
          <ul className="grid gap-2 sm:grid-cols-2">
            {winHistory.slice(0, 4).map((entry) => (
              <li
                key={entry.id}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-muted)]/60 p-3 text-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge tone="emerald">{entry.tierAwarded}</Badge>
                  <span className="font-mono-num text-[11px] text-[var(--ink-muted)]">
                    {entry.dateKey} · {entry.category}
                  </span>
                </div>
                <p className="mt-1.5 font-medium text-[var(--ink-primary)]">{entry.details}</p>
                {entry.proofLink && (
                  <p className="mt-0.5 truncate text-[11px] text-[var(--ink-secondary)]">
                    Ref: {entry.proofLink}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </Card>
  );
}
