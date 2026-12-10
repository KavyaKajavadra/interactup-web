import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  CheckCircle2,
  Compass,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import {
  CIRCLE_QUIZ_STEPS,
  getCircleRecommendations,
} from '@/data/initiatives';
import type { CircleFinderSelection, Initiative } from '@/types';
import { Badge, Button, Card } from '@/components/ui';

interface CircleFinderQuizProps {
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onOpenBrief: (initiative: Initiative) => void;
}

const EMPTY_SELECTION: CircleFinderSelection = {
  profile: '',
  priority: '',
  commitment: '',
};

export function CircleFinderQuiz({
  savedIds,
  onToggleSave,
  onOpenBrief,
}: CircleFinderQuizProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [selection, setSelection] = useState<CircleFinderSelection>(EMPTY_SELECTION);
  const [showResults, setShowResults] = useState(false);

  const currentStep = CIRCLE_QUIZ_STEPS[stepIndex];
  const currentValue = currentStep ? selection[currentStep.id] : '';

  const recommendations = useMemo(() => {
    if (!showResults) return [];
    return getCircleRecommendations(selection);
  }, [showResults, selection]);

  const progressPct = showResults
    ? 100
    : Math.round(((stepIndex + (currentValue ? 1 : 0)) / CIRCLE_QUIZ_STEPS.length) * 100);

  function handleSelectOption(optionId: string) {
    if (!currentStep) return;
    const next = { ...selection, [currentStep.id]: optionId };
    setSelection(next);
  }

  function handleNext() {
    if (!currentValue) return;
    if (stepIndex < CIRCLE_QUIZ_STEPS.length - 1) {
      setStepIndex((prev) => prev + 1);
    } else {
      setShowResults(true);
    }
  }

  function handleBack() {
    if (showResults) {
      setShowResults(false);
      setStepIndex(CIRCLE_QUIZ_STEPS.length - 1);
      return;
    }
    if (stepIndex > 0) {
      setStepIndex((prev) => prev - 1);
    }
  }

  function handleRestart() {
    setSelection(EMPTY_SELECTION);
    setStepIndex(0);
    setShowResults(false);
  }

  const selectedLabels = CIRCLE_QUIZ_STEPS.map((step) => {
    const picked = step.options.find((o) => o.id === selection[step.id]);
    return picked?.label;
  }).filter(Boolean);

  return (
    <Card padding="lg" className="border-[var(--border-strong)]">
      <div className="space-y-6">
        {/* Header & Progress */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Badge tone="indigo">3-Step Circle Finder</Badge>
              <span className="font-mono-num text-xs text-[var(--ink-muted)]">
                {showResults
                  ? '3 / 3 Completed'
                  : `Step ${stepIndex + 1} of ${CIRCLE_QUIZ_STEPS.length}`}
              </span>
            </div>
            <h2 className="text-xl font-bold sm:text-2xl">
              Find Your Perfect InteractUp Circle
            </h2>
            <p className="text-sm text-[var(--ink-secondary)]">
              Answer 3 quick questions to match with the right cohorts, coaching batches, and peer circles.
            </p>
          </div>

          {(stepIndex > 0 || showResults || currentValue) && (
            <Button
              variant="ghost"
              size="sm"
              leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
              onClick={handleRestart}
            >
              Restart Quiz
            </Button>
          )}
        </div>

        {/* Accessible Progress Bar */}
        <div
          role="progressbar"
          aria-label="Circle Finder quiz progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progressPct}
          className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-muted)]"
        >
          <div
            className="h-full rounded-full bg-[var(--accent-primary)] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Step View vs Results View */}
        {!showResults && currentStep ? (
          <motion.div
            key={currentStep.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18 }}
            className="space-y-4"
          >
            <h3 className="text-base font-bold text-[var(--ink-primary)] sm:text-lg">
              {currentStep.question}
            </h3>

            <div
              role="radiogroup"
              aria-label={currentStep.question}
              className="grid gap-2.5 sm:grid-cols-2"
            >
              {currentStep.options.map((option) => {
                const isSelected = currentValue === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => handleSelectOption(option.id)}
                    className={`flex items-center justify-between gap-3 rounded-[var(--radius-md)] border p-3.5 text-left text-sm font-medium transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--ink-primary)] shadow-xs'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    <span>{option.label}</span>
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                        isSelected
                          ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white'
                          : 'border-[var(--border-strong)]'
                      }`}
                      aria-hidden="true"
                    >
                      {isSelected && <CheckCircle2 className="h-3.5 w-3.5" />}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
              <Button
                variant="outline"
                size="sm"
                leftIcon={<ArrowLeft className="h-4 w-4" />}
                onClick={handleBack}
                disabled={stepIndex === 0}
              >
                Previous
              </Button>
              <Button
                variant="primary"
                size="md"
                rightIcon={<ArrowRight className="h-4 w-4" />}
                onClick={handleNext}
                disabled={!currentValue}
              >
                {stepIndex === CIRCLE_QUIZ_STEPS.length - 1
                  ? 'Reveal My Matches'
                  : 'Next Question'}
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="space-y-5"
          >
            <div className="flex flex-wrap items-center gap-2 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-muted)] p-3.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ink-primary)]">
                <Sparkles className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                Your Selections:
              </span>
              {selectedLabels.map((label) => (
                <Badge key={label} tone="neutral">
                  {label}
                </Badge>
              ))}
            </div>

            <div className="grid gap-4 lg:grid-cols-3">
              {recommendations.map(({ initiative, rationale }, index) => {
                const isSaved = savedIds.includes(initiative.id);
                return (
                  <Card
                    key={initiative.id}
                    tone="muted"
                    className="flex h-full flex-col justify-between gap-4 border-[var(--border-strong)]"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <Badge tone={index === 0 ? 'emerald' : 'indigo'}>
                          {index === 0 ? 'Top Match #1' : `Match #${index + 1}`}
                        </Badge>
                        <Badge tone="neutral">{initiative.format}</Badge>
                      </div>

                      <div>
                        <h3 className="text-base font-bold text-[var(--ink-primary)]">
                          {initiative.title}
                        </h3>
                        <p className="mt-1 text-xs text-[var(--ink-secondary)]">
                          {initiative.tagline}
                        </p>
                      </div>

                      <p className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5 text-xs text-[var(--ink-primary)]">
                        <strong className="text-[var(--accent-primary)]">Why it fits:</strong>{' '}
                        {rationale}
                      </p>
                    </div>

                    <div className="space-y-2 border-t border-[var(--border-subtle)] pt-3">
                      <div className="flex items-center gap-2">
                        <Button
                          href={initiative.externalUrl}
                          variant="primary"
                          size="sm"
                          rightIcon={<ArrowUpRight className="h-3.5 w-3.5" />}
                          className="flex-1"
                        >
                          Quick Register
                        </Button>
                        <button
                          type="button"
                          onClick={() => onToggleSave(initiative.id)}
                          aria-label={
                            isSaved
                              ? `Remove ${initiative.title} from Passport`
                              : `Save ${initiative.title} to Passport`
                          }
                          aria-pressed={isSaved}
                          className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                            isSaved
                              ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                              : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                          }`}
                        >
                          <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenBrief(initiative)}
                        className="w-full text-center text-xs font-medium text-[var(--ink-secondary)] underline-offset-2 hover:text-[var(--accent-primary)] hover:underline cursor-pointer"
                      >
                        Read full program brief
                      </button>
                    </div>
                  </Card>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
              <Button
                variant="outline"
                size="sm"
                leftIcon={<ArrowLeft className="h-4 w-4" />}
                onClick={handleBack}
              >
                Adjust Answers
              </Button>
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  to="/passport"
                  variant="secondary"
                  size="sm"
                  leftIcon={<Compass className="h-4 w-4" />}
                >
                  Open Growth Passport ({savedIds.length} Saved)
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  leftIcon={<RotateCcw className="h-4 w-4" />}
                  onClick={handleRestart}
                >
                  Start Over
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </Card>
  );
}
