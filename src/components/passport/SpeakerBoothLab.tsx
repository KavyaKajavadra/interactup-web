import { useId, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  MessageCircle,
  Mic,
  MicOff,
  RotateCcw,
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
import type { SpeechSessionResult } from '@/types';
import { Badge, Button, Card, StatTile } from '@/components/ui';

interface SpeakerBoothLabProps {
  onSessionComplete: (session: SpeechSessionResult) => void;
}

const SELF_CHECK_ITEMS = [
  { id: 'hook', label: 'Opened with a clear hook in the first 5 seconds' },
  { id: 'pace', label: 'Maintained steady breathing and deliberate pacing' },
  { id: 'fillers', label: 'Paused silently instead of using "um", "uh", or "like"' },
  { id: 'takeaway', label: 'Landed a concise takeaway before the 30s timer ended' },
];

export function SpeakerBoothLab({ onSessionComplete }: SpeakerBoothLabProps) {
  const booth = useSpeakerBooth(onSessionComplete);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [manualNotes, setManualNotes] = useState('');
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
  }

  function handleStart(modeOverride?: BoothMode) {
    setCheckedItems({});
    setManualNotes('');
    void booth.startSession(modeOverride);
  }

  const completedChecklistCount = Object.values(checkedItems).filter(Boolean).length;

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Impromptu Console */}
        <Card tone="obsidian" padding="lg" className="space-y-5 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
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
              <span className="font-mono-num text-xs text-slate-400">
                Prompt {booth.promptIndex + 1} / {booth.totalPrompts}
              </span>
            </div>

            <div
              role="group"
              aria-label="Speaker Booth practice mode"
              className="inline-flex rounded-lg border border-slate-800 bg-slate-900/90 p-1"
            >
              <button
                type="button"
                disabled={booth.phase === 'recording' || !booth.micSupported}
                onClick={() => booth.switchMode('mic')}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer disabled:opacity-45 ${
                  booth.mode === 'mic'
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Mic className="h-3.5 w-3.5" /> Mic Lab
              </button>
              <button
                type="button"
                disabled={booth.phase === 'recording'}
                onClick={() => booth.switchMode('fallback')}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer disabled:opacity-45 ${
                  booth.mode === 'fallback'
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Clock className="h-3.5 w-3.5" /> Timed Practice
              </button>
            </div>
          </div>

          {/* Prompt Card */}
          <div className="rounded-[var(--radius-md)] border border-slate-800 bg-slate-900/80 p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono-num text-[11px] font-semibold tracking-wider text-indigo-300 uppercase">
                Your Impromptu Prompt
              </span>
              <button
                type="button"
                onClick={booth.shufflePrompt}
                disabled={booth.phase === 'recording'}
                className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-800/80 px-2.5 py-1 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 cursor-pointer disabled:opacity-45"
              >
                <Shuffle className="h-3 w-3" /> Next Topic
              </button>
            </div>
            <p className="text-base font-semibold leading-relaxed text-white sm:text-lg">
              &ldquo;{booth.prompt}&rdquo;
            </p>
          </div>

          {/* Waveform Canvas + 30s Countdown */}
          <div className="relative overflow-hidden rounded-[var(--radius-md)] border border-slate-800 bg-slate-950/90 p-4">
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-slate-300">
                {booth.phase === 'recording'
                  ? pacingCue
                  : 'Speak clearly for 30 seconds when you hit Start'}
              </span>
              <span className="font-mono-num text-2xl font-extrabold text-emerald-400">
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
                  className="h-24 w-full rounded-lg bg-slate-900/70"
                />
                <div className="flex items-center gap-2 text-[11px] text-slate-400">
                  <span>Input Level</span>
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-emerald-400 transition-all duration-75"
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
                        ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-200'
                        : 'border-slate-800 bg-slate-900/60 text-slate-400'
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
              className="flex items-start gap-2.5 rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-200"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
              <span>{booth.statusNotice}</span>
            </div>
          )}

          {/* Live Transcript Preview while recording */}
          {booth.phase === 'recording' && booth.mode === 'mic' && booth.speechSupported && (
            <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3 text-xs text-slate-300">
              <span className="font-mono-num text-[10px] tracking-wider text-slate-400 uppercase">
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
          <div className="flex flex-wrap items-center gap-3">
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
              >
                {booth.phase === 'completed'
                  ? 'Run Another 30s Drill'
                  : 'Start 30s Challenge'}
              </Button>
            ) : (
              <Button
                variant="outline"
                size="lg"
                leftIcon={<Square className="h-4 w-4 fill-current text-red-400" />}
                onClick={booth.stopSessionEarly}
                className="border-red-500/50 text-red-200 hover:bg-red-500/15"
              >
                Stop & Finish Early
              </Button>
            )}

            {booth.phase === 'completed' && (
              <Button
                variant="ghost"
                size="md"
                leftIcon={<RotateCcw className="h-4 w-4" />}
                onClick={booth.resetBooth}
                className="text-slate-300 hover:bg-slate-800 hover:text-white"
              >
                Reset
              </Button>
            )}

            <Button
              href={OFFICIAL_LINKS.speakBoothWhatsApp}
              variant="outline"
              size="md"
              leftIcon={<MessageCircle className="h-4 w-4 text-emerald-400" />}
              rightIcon={<ArrowUpRight className="h-3.5 w-3.5" />}
              className="border-slate-700 text-slate-200 hover:bg-slate-800"
            >
              Share on WhatsApp Booth
            </Button>
          </div>
        </Card>

        {/* Right: Honest Diagnostic Scorecard / Self-Evaluation */}
        <Card padding="lg" className="flex flex-col justify-between space-y-5 lg:col-span-5">
          {!booth.lastResult ? (
            <div className="space-y-4">
              <Badge tone="indigo">Honest Audio & Speech Lab</Badge>
              <h3 className="text-xl font-bold">Real Diagnostics, Zero Fake Scores</h3>
              <p className="text-sm text-[var(--ink-secondary)]">
                In Mic Lab mode, InteractUp measures real audio waveform activity via the Web
                Audio API and computes actual words per minute (WPM) and filler words (
                <code className="text-xs">um, uh, like, actually, basically</code>) when your
                browser supports Web Speech transcription.
              </p>
              <div className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-muted)] p-4 space-y-2">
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
              <div className="flex items-center justify-between gap-2">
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
                <>
                  <div>
                    <h3 className="text-xl font-bold">Self-Evaluation Checklist</h3>
                    <p className="mt-1 text-xs text-[var(--ink-secondary)]">
                      {booth.lastResult.usedFallbackTimer
                        ? 'Completed in Timed Practice mode. Review your delivery honestly below:'
                        : 'No speech transcript was detected by your browser. Review your drill honestly below:'}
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
                          className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-muted)] p-2.5 text-xs font-medium text-[var(--ink-primary)]"
                        >
                          <input
                            id={checkboxId}
                            type="checkbox"
                            name={`self-check-${item.id}`}
                            checked={checked}
                            onChange={() => toggleSelfCheck(item.id)}
                            className="mt-0.5 h-4 w-4 rounded accent-[var(--accent-primary)]"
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
                      Optional: Paste or type what you said to check WPM & fillers
                    </label>
                    <textarea
                      id={notesId}
                      name="manual-speech-notes"
                      rows={3}
                      value={manualNotes}
                      onChange={(e) => setManualNotes(e.target.value)}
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
                </>
              )}
            </div>
          )}

          <div className="border-t border-[var(--border-subtle)] pt-4 text-xs text-[var(--ink-muted)]">
            Every completed 30s drill automatically saves to your Growth Passport history below.
          </div>
        </Card>
      </div>
    </div>
  );
}
