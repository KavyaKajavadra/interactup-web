import { Award, Bookmark, Compass, Flame, Mic } from 'lucide-react';
import { OFFICIAL_LINKS } from '@/data/ecosystem';
import { usePassport } from '@/hooks/usePassport';
import { Badge, Button, SectionHeader, StatTile } from '@/components/ui';
import { SpeakerBoothLab } from '@/components/passport/SpeakerBoothLab';
import { StreakLadderPanel } from '@/components/passport/StreakLadderPanel';
import { LinkedInPostBuilder } from '@/components/passport/LinkedInPostBuilder';
import { PassportSummarySection } from '@/components/passport/PassportSummarySection';

export function PassportPage() {
  const {
    passport,
    toggleSaveInitiative,
    recordBoothSession,
    updateBoothSessionEvaluation,
    recordStreakWin,
    recordStreakLoss,
    resetLadderOnly,
    clearBoothHistory,
  } = usePassport();

  return (
    <div className="pb-20">
      {/* ====================================================================
          1. HERO & LIVE PASSPORT SNAPSHOT
      ==================================================================== */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="emerald" pulse>
                  Growth Passport &amp; 30s Speaker Lab
                </Badge>
                <Badge tone="indigo">Verified Skill Portfolio</Badge>
              </div>
              <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
                Turn 30-second practice into verifiable confidence.
              </h1>
              <p className="text-sm text-[var(--ink-secondary)] sm:text-base">
                Rehearse impromptu delivery with real Web Audio waveform &amp; speech diagnostics,
                climb the Bronze 2 → Gold 1 Certificate Streak Ladder without losing your rank on
                defeat, and export proof-of-work posts for LinkedIn.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Button
                to="/opportunities"
                variant="outline"
                size="md"
                leftIcon={<Compass className="h-4 w-4 text-[var(--accent-primary)]" />}
              >
                Explore Circles
              </Button>
              <Button
                href={OFFICIAL_LINKS.fluencyCoachingForm}
                variant="primary"
                size="md"
              >
                Book Mon/Wed Fluency Slot
              </Button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <StatTile
              value={passport.currentTier}
              label="Current Streak Rank"
              detail="Preserved even on losses"
              icon={<Award className="h-4.5 w-4.5" />}
            />
            <StatTile
              value={String(passport.streakCount)}
              label="Active Win Streak"
              detail="Consecutive showcase wins"
              icon={<Flame className="h-4.5 w-4.5" />}
            />
            <StatTile
              value={String(passport.boothSessions.length)}
              label="30s Drills Completed"
              detail="Mic Lab & Timed Practice"
              icon={<Mic className="h-4.5 w-4.5" />}
            />
            <StatTile
              value={String(passport.savedInitiativeIds.length)}
              label="Bookmarked Circles"
              detail="Saved from Opportunity Hub"
              icon={<Bookmark className="h-4.5 w-4.5" />}
            />
          </div>
        </div>
      </section>

      {/* ====================================================================
          2. 30-SECOND SPEAKER BOOTH LAB
      ==================================================================== */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8 lg:pt-14">
        <SectionHeader
          eyebrow="Impromptu Speech Studio"
          eyebrowTone="emerald"
          title="The 30-Second Speaker Booth"
          description="Pick a prompt, speak for 30 seconds with live waveform diagnostics, or switch to Timed Practice + Self-Evaluation anytime."
          className="mb-8"
        />
        <SpeakerBoothLab
          onSessionComplete={recordBoothSession}
          onSaveSelfEvaluation={updateBoothSessionEvaluation}
        />
      </section>

      {/* ====================================================================
          3. CERTIFICATE STREAK LADDER
      ==================================================================== */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8 lg:pt-16">
        <StreakLadderPanel
          currentTier={passport.currentTier}
          streakCount={passport.streakCount}
          lastWinDate={passport.lastWinDate}
          winHistory={passport.winHistory}
          onLogWin={recordStreakWin}
          onLogLoss={recordStreakLoss}
          onReset={resetLadderOnly}
        />
      </section>

      {/* ====================================================================
          4. LINKEDIN PROOF-OF-WORK POST BUILDER
      ==================================================================== */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8 lg:pt-16">
        <SectionHeader
          eyebrow="Personal Branding"
          eyebrowTone="indigo"
          title="LinkedIn Proof-of-Work Post Builder"
          description="Transform your fluency milestones, streak promotions, and casing solutions into ready-to-publish LinkedIn posts."
          className="mb-8"
        />
        <LinkedInPostBuilder currentTier={passport.currentTier} />
      </section>

      {/* ====================================================================
          5. SAVED CIRCLES & SPEAKER SESSION HISTORY
      ==================================================================== */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8 lg:pt-16">
        <PassportSummarySection
          passport={passport}
          onRemoveSaved={toggleSaveInitiative}
          onClearHistory={clearBoothHistory}
        />
      </section>
    </div>
  );
}
