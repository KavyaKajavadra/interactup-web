import { useId, useMemo, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  MessageCircle,
  Mic,
  MicOff,
  RotateCcw,
  Send,
  Shuffle,
  Square,
} from 'lucide-react';
import { OFFICIAL_LINKS } from '@/data/ecosystem';
import { SPEAKER_PROMPTS } from '@/data/initiatives';
import {
  analyzeTranscript,
  useSpeakerBooth,
  type BoothMode,
} from '@/hooks/useSpeakerBooth';
import type { SpeechSelfEvaluation, SpeechSessionResult } from '@/types';
import { Badge, Button, Card, StatTile } from '@/components/ui';

interface SpeakerBoothLabProps {
  onSessionComplete: (session: SpeechSessionResult) => void;
  onSaveSelfEvaluation: (sessionId: string, evaluation: SpeechSelfEvaluation) => void;
}

const SELF_CHECK_ITEMS = [
  { id: 'hook', label: 'Opened with a clear hook in the first 5 seconds' },
  { id: 'pace', label: 'Maintained steady breathing and deliberate pacing' },
  { id: 'fillers', label: 'Paused silently instead of using "um", "uh", or "like"' },
  { id: 'takeaway', label: 'Landed a concise takeaway before the 30s timer ended' },
];

export function SpeakerBoothLab({
  onSessionComplete,
  onSaveSelfEvaluation,
}: SpeakerBoothLabProps) {
  const booth = useSpeakerBooth(onSessionComplete);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [manualNotes, setManualNotes] = useState('');
  const [submittedEvaluation, setSubmittedEvaluation] = useState<SpeechSelfEvaluation | null>(null);
  const [evalDirty, setEvalDirty] = useState(false);
  const notesId = useId();

  const manualStats = useMemo(() => {
    if (!booth.lastResult) return null;
    return analyzeTranscript(manualNotes, booth.lastResult.durationSec);
  }, [booth.lastResult, manualNotes]);

  const elapsed = booth.targetDuration - booth.secondsLeft;
  const pacingCue =
    elapsed < 10
      ? '0–10s · State your stance & hook clearly'
      : elapsed < 22
        ? '10–22s · Give 1 concrete example or reason'
        : '22–30s · Summarize your final takeaway';

  function toggleSelfCheck(id: string) {
    setCheckedItems((prev) => ({ ...prev, [id]: !prev[id] }));
    setEvalDirty(true);
  }

  function handleNotesChange(value: string) {
    setManualNotes(value);
    setEvalDirty(true);
  }

  function handleStart(modeOverride?: BoothMode) {
    setCheckedItems({});
    setManualNotes('');
    setSubmittedEvaluation(null);
    setEvalDirty(false);
    void booth.startSession(modeOverride);
  }

  function handleReset() {
    setCheckedItems({});
    setManualNotes('');
    setSubmittedEvaluation(null);
    setEvalDirty(false);
    booth.resetBooth();
  }

  function handleSubmitEvaluation(e: FormEvent) {
    e.preventDefault();
    if (!booth.lastResult) return;

    const checkedIds = SELF_CHECK_ITEMS.filter((item) => checkedItems[item.id]).map(
      (item) => item.id,
    );
    const evaluation: SpeechSelfEvaluation = {
      checkedIds,
      score: checkedIds.length,
      total: SELF_CHECK_ITEMS.length,
      manualNotes: manualNotes.trim() || undefined,
      submittedAt: new Date().toISOString(),
    };
    onSaveSelfEvaluation(booth.lastResult.id, evaluation);
    setSubmittedEvaluation(evaluation);
    setEvalDirty(false);
  }

  const completedChecklistCount = Object.values(checkedItems).filter(Boolean).length;

  const whatsappShareUrl = useMemo(() => {
    const promptLine = `Topic: "${booth.prompt}"`;
    const result = booth.lastResult;
    let body = '';

    if (result) {
      const spokenText = result.transcript || manualNotes.trim();
      const metricsLine =
        !result.usedFallbackTimer && result.wordCount > 0
          ? `Delivery: ${result.wordCount} words · ${result.wpm} WPM · ${result.fillerCount} filler words (${result.durationSec}s)`
          : `Timed Practice (${result.durationSec}s) · Self-Check: ${completedChecklistCount}/${SELF_CHECK_ITEMS.length}`;

      body = [
        'My 30-Second Speaker Booth Pitch on InteractUp:',
        '',
        promptLine,
        metricsLine,
        ...(spokenText ? ['', `Pitch Summary: "${spokenText}"`] : []),
        '',
        'Join me in the InteractUp 30s Speaker Booth!',
      ].join('\n');
    } else {
      body = [
        'Practicing a 30-Second Impromptu Pitch on InteractUp Speaker Booth!',
        '',
        promptLine,
        '',
        'Take the 30s challenge with me at InteractUp.',
      ].join('\n');
    }

    return `https://api.whatsapp.com/send?text=${encodeURIComponent(body)}`;
  }, [booth.prompt, booth.lastResult, manualNotes, completedChecklistCount]);

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Impromptu Console */}
        <Card tone="obsidian" padding="lg" className="space-y-5 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge
                tone={booth.phase === 'recording' ? 'coral' : 'emerald'}
                pulse={booth.phase === 'recording'}
              >
                {booth.phase === 'recording'
                  ? booth.mode === 'mic'
                    ? 'Live Mic Active'
                    : 'Timed Practice Active'
                  : booth.mode === 'mic'
                    ? 'Microphone Ready'
                    : 'Timed Practice Mode'}
              </Badge>
              <span className="font-mono-num text-xs text-[var(--ink-muted)] dark:text-slate-400">
                Prompt {booth.promptIndex + 1} / {booth.totalPrompts}
              </span>
            </div>

            <div
              role="group"
              aria-label="Speaker Booth practice mode"
              className="inline-flex rounded-xl border border-[var(--border-subtle)] bg-white/85 p-1 dark:border-slate-800 dark:bg-slate-900/90"
            >
              <button
                type="button"
                disabled={booth.phase === 'recording' || !booth.micSupported}
                onClick={() => booth.switchMode('mic')}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer disabled:opacity-45 sm:min-h-[36px] ${
                  booth.mode === 'mic'
                    ? 'bg-[var(--accent-primary)] text-white'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                <Mic className="h-3.5 w-3.5" /> Mic Lab
              </button>
              <button
                type="button"
                disabled={booth.phase === 'recording'}
                onClick={() => booth.switchMode('fallback')}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer disabled:opacity-45 sm:min-h-[36px] ${
                  booth.mode === 'fallback'
                    ? 'bg-[var(--accent-primary)] text-white'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                <Clock className="h-3.5 w-3.5" /> Timed Practice
              </button>
            </div>
          </div>

          {/* Prompt Card */}
          <div className="space-y-2.5 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-white/90 p-4 dark:border-slate-800 dark:bg-slate-900/80">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono-num text-[11px] font-semibold tracking-wider text-[var(--accent-primary)] uppercase dark:text-indigo-300">
                Your Impromptu Prompt
              </span>
              <button
                type="button"
                onClick={booth.shufflePrompt}
                disabled={booth.phase === 'recording'}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-muted)] px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:brightness-95 cursor-pointer disabled:opacity-45 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-700 sm:min-h-[34px]"
              >
                <Shuffle className="h-3 w-3" /> Next Topic
              </button>
            </div>
            <p className="text-base font-semibold leading-relaxed text-[var(--ink-primary)] dark:text-white sm:text-lg">
              &ldquo;{booth.prompt}&rdquo;
            </p>
          </div>

          {/* Waveform Canvas + 30s Countdown */}
          <div className="relative overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-white/95 p-4 dark:border-slate-800 dark:bg-slate-950/90">
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-[var(--ink-secondary)] dark:text-slate-300">
                {booth.phase === 'recording'
                  ? pacingCue
                  : 'Speak clearly for 30 seconds when you hit Start'}
              </span>
              <span className="font-mono-num text-2xl font-extrabold text-[var(--accent-emerald)] dark:text-emerald-400">
                {booth.secondsLeft}s
              </span>
            </div>

            {booth.mode === 'mic' ? (
              <div className="space-y-2">
                <canvas
                  ref={booth.canvasRef}
                  width={560}
                  height={96}
                  aria-label="Live microphone audio waveform visualizer"
                  className="h-24 w-full rounded-lg bg-[var(--bg-muted)]/75 dark:bg-slate-900/70"
                />
                <div className="flex items-center gap-2 text-[11px] text-[var(--ink-muted)] dark:text-slate-400">
                  <span>Input Level</span>
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--bg-muted)] dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-emerald-500 transition-all duration-75 dark:bg-emerald-400"
                      style={{ width: `${booth.audioLevel}%` }}
                    />
                  </div>
                  <span className="font-mono-num w-8 text-right">{booth.audioLevel}%</span>
                </div>
              </div>
            ) : (
              <div className="grid gap-2 py-2 sm:grid-cols-3">
                {[
                  { range: '0–10s', title: '1. Hook', active: booth.phase === 'recording' && elapsed < 10 },
                  { range: '10–22s', title: '2. Evidence', active: booth.phase === 'recording' && elapsed >= 10 && elapsed < 22 },
                  { range: '22–30s', title: '3. Takeaway', active: booth.phase === 'recording' && elapsed >= 22 },
                ].map((cue) => (
                  <div
                    key={cue.range}
                    className={`rounded-lg border p-3 transition-colors ${
                      cue.active
                        ? 'border-emerald-600/50 bg-emerald-500/15 text-[var(--accent-emerald)] dark:border-emerald-500/60 dark:text-emerald-200'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-muted)]/70 text-[var(--ink-secondary)] dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400'
                    }`}
                  >
                    <p className="font-mono-num text-[11px] uppercase">{cue.range}</p>
                    <p className="mt-0.5 text-sm font-semibold">{cue.title}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Honest Capability / Fallback Notice */}
          {booth.statusNotice && (
            <div
              role="status"
              className="flex items-start gap-2.5 rounded-lg border border-amber-600/30 bg-amber-500/12 p-3 text-xs text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-amber)] dark:text-amber-400" />
              <span>{booth.statusNotice}</span>
            </div>
          )}

          {/* Live Transcript Preview while recording */}
          {booth.phase === 'recording' && booth.mode === 'mic' && booth.speechSupported && (
            <div className="rounded-lg border border-[var(--border-subtle)] bg-white/80 p-3 text-xs text-[var(--ink-secondary)] dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300">
              <span className="font-mono-num text-[10px] tracking-wider text-[var(--ink-muted)] uppercase dark:text-slate-400">
                Live Speech Capture
              </span>
              <p className="mt-1 min-h-8">
                {booth.transcript || booth.interimTranscript
                  ? `${booth.transcript} ${booth.interimTranscript}`.trim()
                  : 'Listening... start speaking to capture words and pace.'}
              </p>
            </div>
          )}

          {/* Action Bar */}
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            {booth.phase !== 'recording' ? (
              <Button
                variant="emerald"
                size="lg"
                leftIcon={
                  booth.mode === 'mic' ? (
                    <Mic className="h-4.5 w-4.5" />
                  ) : (
                    <Clock className="h-4.5 w-4.5" />
                  )
                }
                onClick={() => handleStart()}
                className="w-full sm:w-auto"
              >
                {booth.phase === 'completed'
                  ? 'Run Another 30s Drill'
                  : 'Start 30s Challenge'}
              </Button>
            ) : (
              <Button
                variant="outline"
                size="lg"
                leftIcon={<Square className="h-4 w-4 fill-current text-red-500 dark:text-red-400" />}
                onClick={booth.stopSessionEarly}
                className="w-full border-red-500/50 text-red-700 hover:bg-red-500/10 dark:text-red-200 dark:hover:bg-red-500/15 sm:w-auto"
              >
                Stop &amp; Finish Early
              </Button>
            )}

            {booth.phase === 'completed' && (
              <Button
                variant="outline"
                size="md"
                leftIcon={<RotateCcw className="h-4 w-4" />}
                onClick={handleReset}
                className="w-full sm:w-auto"
              >
                Reset
              </Button>
            )}

            <Button
              href={whatsappShareUrl}
              variant="outline"
              size="md"
              leftIcon={<MessageCircle className="h-4 w-4 text-[var(--accent-emerald)] dark:text-emerald-400" />}
              rightIcon={<ArrowUpRight className="h-3.5 w-3.5" />}
              className="w-full sm:w-auto"
            >
              Share on WhatsApp
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-muted)] dark:text-slate-400">
            <span>Opens WhatsApp with your prompt &amp; pitch pre-filled for any contact or group.</span>
            <a
              href={OFFICIAL_LINKS.speakBoothWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[var(--accent-primary)] hover:underline dark:text-indigo-300"
            >
              Join Speak Booth Group <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </Card>

        {/* Right: Diagnostic Scorecard / Self-Evaluation */}
        <Card padding="lg" className="flex flex-col justify-between space-y-5 lg:col-span-5">
          {!booth.lastResult ? (
            <div className="space-y-4">
              <Badge tone="indigo">Audio &amp; Speech Lab</Badge>
              <h3 className="text-xl font-bold">Real Diagnostics, Zero Fake Scores</h3>
              <p className="text-sm text-[var(--ink-secondary)]">
                In Mic Lab mode, InteractUp measures real audio waveform activity via the Web
                Audio API and computes actual words per minute (WPM) and filler words (
                <code className="text-xs">um, uh, like, actually, basically</code>) when your
                browser supports Web Speech transcription.
              </p>
              <div className="space-y-2 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-muted)] p-4">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ink-primary)]">
                  <MicOff className="h-3.5 w-3.5 text-[var(--accent-amber)]" />
                  No mic or permission declined?
                </p>
                <p className="text-xs text-[var(--ink-secondary)]">
                  The lab switches automatically to a 30-second Timed Practice timer paired with a
                  Self-Evaluation Checklist—never random placeholder metrics.
                </p>
              </div>
              <div className="border-t border-[var(--border-subtle)] pt-4">
                <p className="text-xs font-semibold text-[var(--ink-muted)] uppercase">
                  Sample Topics ({SPEAKER_PROMPTS.length} Ready)
                </p>
                <ul className="mt-2 space-y-1.5 text-xs text-[var(--ink-secondary)]">
                  {SPEAKER_PROMPTS.slice(0, 3).map((topic) => (
                    <li key={topic} className="truncate">
                      • {topic}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge tone={booth.lastResult.usedFallbackTimer ? 'amber' : 'emerald'}>
                  {booth.lastResult.usedFallbackTimer
                    ? 'Timed Practice Completed'
                    : 'Session Logged to Passport'}
                </Badge>
                <span className="font-mono-num text-xs text-[var(--ink-muted)]">
                  {booth.lastResult.durationSec}s elapsed
                </span>
              </div>

              {!booth.lastResult.usedFallbackTimer && booth.lastResult.wordCount > 0 ? (
                <>
                  <h3 className="text-xl font-bold">Measured Delivery Metrics</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <StatTile
                      value={`${booth.lastResult.wpm}`}
                      label="Speaking Pace (WPM)"
                      detail="Target: 120–160 WPM"
                    />
                    <StatTile
                      value={`${booth.lastResult.wordCount}`}
                      label="Words Spoken"
                      detail={`In ${booth.lastResult.durationSec} seconds`}
                    />
                    <StatTile
                      value={`${booth.lastResult.fillerCount}`}
                      label="Filler Words"
                      detail="um, uh, like, actually..."
                    />
                    <StatTile
                      value={`${booth.lastResult.durationSec}s`}
                      label="Recorded Duration"
                      detail="Saved in Passport"
                    />
                  </div>
                  <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-muted)] p-3.5 text-xs text-[var(--ink-secondary)]">
                    <p className="font-semibold text-[var(--ink-primary)]">Captured Transcript</p>
                    <p className="mt-1 leading-relaxed">{booth.lastResult.transcript}</p>
                  </div>
                </>
              ) : (
                <form onSubmit={handleSubmitEvaluation} className="space-y-4">
                  <div>
                    <h3 className="text-xl font-bold">Self-Evaluation Checklist</h3>
                    <p className="mt-1 text-xs text-[var(--ink-secondary)]">
                      {booth.lastResult.usedFallbackTimer
                        ? 'Completed in Timed Practice mode. Check your delivery criteria and submit below:'
                        : 'No speech transcript was detected by your browser. Review your drill and submit below:'}
                    </p>
                  </div>

                  <div className="space-y-2">
                    {SELF_CHECK_ITEMS.map((item) => {
                      const checked = Boolean(checkedItems[item.id]);
                      const checkboxId = `${notesId}-check-${item.id}`;
                      return (
                        <label
                          key={item.id}
                          htmlFor={checkboxId}
                          className={`flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-lg border p-3 text-xs font-medium transition-colors ${
                            checked
                              ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--ink-primary)]'
                              : 'border-[var(--border-subtle)] bg-[var(--bg-muted)] text-[var(--ink-primary)]'
                          }`}
                        >
                          <input
                            id={checkboxId}
                            type="checkbox"
                            name={`self-check-${item.id}`}
                            checked={checked}
                            onChange={() => toggleSelfCheck(item.id)}
                            className="h-4.5 w-4.5 shrink-0 rounded accent-[var(--accent-primary)]"
                          />
                          <span>{item.label}</span>
                        </label>
                      );
                    })}
                  </div>

                  <p className="font-mono-num text-xs font-semibold text-[var(--accent-primary)]">
                    Self-check score: {completedChecklistCount} / {SELF_CHECK_ITEMS.length} criteria met
                  </p>

                  <div className="space-y-1.5">
                    <label
                      htmlFor={notesId}
                      className="block text-xs font-medium text-[var(--ink-primary)]"
                    >
                      Optional: Paste or type what you said to check WPM &amp; fillers
                    </label>
                    <textarea
                      id={notesId}
                      name="manual-speech-notes"
                      rows={3}
                      value={manualNotes}
                      onChange={(e) => handleNotesChange(e.target.value)}
                      placeholder="Type your spoken response here if you'd like real word count / WPM calculation..."
                      className="w-full rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--bg-surface)] p-2.5 text-xs text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
                    />
                    {manualStats && manualStats.wordCount > 0 && (
                      <p className="flex items-center gap-2 font-mono-num text-xs text-[var(--accent-emerald)]">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {manualStats.wordCount} words · {manualStats.wpm} WPM ·{' '}
                        {manualStats.fillerCount} filler words
                      </p>
                    )}
                  </div>

                  <div className="space-y-3 pt-1">
                    <Button
                      type="submit"
                      variant="emerald"
                      size="md"
                      leftIcon={<Send className="h-4 w-4" />}
                      disabled={Boolean(submittedEvaluation && !evalDirty)}
                      className="w-full"
                    >
                      {submittedEvaluation
                        ? evalDirty
                          ? 'Update Self-Evaluation'
                          : 'Self-Evaluation Submitted'
                        : 'Submit Self-Evaluation'}
                    </Button>

                    {submittedEvaluation && (
                      <div
                        role="status"
                        className="flex items-start gap-2.5 rounded-lg border border-[var(--accent-emerald)]/35 bg-[var(--accent-emerald-soft)] p-3 text-xs text-[var(--ink-primary)]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-emerald)]" />
                        <div>
                          <p className="font-semibold text-[var(--accent-emerald)]">
                            Evaluation Saved ({submittedEvaluation.score}/{submittedEvaluation.total} criteria met)
                          </p>
                          <p className="mt-0.5 text-[var(--ink-secondary)]">
                            Recorded to your Growth Passport session history at{' '}
                            {new Date(submittedEvaluation.submittedAt).toLocaleTimeString([], {
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                            .
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </form>
              )}
            </div>
          )}

          <div className="border-t border-[var(--border-subtle)] pt-4 text-xs text-[var(--ink-muted)]">
            Every completed 30s drill automatically logs to your Growth Passport history below.
          </div>
        </Card>
      </div>
    </div>
  );
}
