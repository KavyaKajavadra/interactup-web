import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  Compass,
  Copy,
  GraduationCap,
  IndianRupee,
  MapPin,
  Sparkles,
  Users,
} from 'lucide-react';
import { OFFICIAL_LINKS } from '@/data/ecosystem';
import {
  IMMERSION_COVERAGE,
  IMMERSION_OUTCOMES,
  IMMERSION_PEDAGOGY,
  ITINERARY_STUB,
  MIND_GAMES_STUB,
  SIGHTSEEING_STUB,
} from '@/data/supporting';
import type { MindGameTrack, ProposalBriefForm } from '@/types';
import {
  Badge,
  Button,
  Card,
  Input,
  Modal,
  SectionHeader,
  Tabs,
  type BadgeTone,
  type TabOption,
} from '@/components/ui';

type MindGameFilter = 'all' | MindGameTrack;

const TRACK_TONES: Record<MindGameTrack, BadgeTone> = {
  'Strategy & Logic': 'indigo',
  'Technical & Market': 'amber',
  'Leadership & Ethics': 'emerald',
};

const PER_STUDENT_PER_DAY_INR = 3000;

function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function CampusPage() {
  const [mindGameFilter, setMindGameFilter] = useState<MindGameFilter>('all');
  const [showAllDestinations, setShowAllDestinations] = useState(false);
  const [selectedDayIndex, setSelectedDayIndex] = useState('0');
  const [cohortSize, setCohortSize] = useState(20);
  const [durationDays, setDurationDays] = useState(2);

  const [isProposalOpen, setIsProposalOpen] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [form, setForm] = useState<ProposalBriefForm>({
    institutionName: '',
    coordinatorName: '',
    officialEmail: '',
    phoneOrWhatsApp: '',
    cohortSize: 20,
    preferredMonth: '',
  });

  const mindGameTabs: TabOption<MindGameFilter>[] = useMemo(() => {
    const strategyCount = MIND_GAMES_STUB.filter(
      (g) => g.track === 'Strategy & Logic'
    ).length;
    const techCount = MIND_GAMES_STUB.filter(
      (g) => g.track === 'Technical & Market'
    ).length;
    const leadershipCount = MIND_GAMES_STUB.filter(
      (g) => g.track === 'Leadership & Ethics'
    ).length;

    return [
      { id: 'all', label: 'All (10)', badge: '10' },
      { id: 'Strategy & Logic', label: 'Strategy & Logic', badge: String(strategyCount) },
      { id: 'Technical & Market', label: 'Technical & Market', badge: String(techCount) },
      { id: 'Leadership & Ethics', label: 'Leadership & Ethics', badge: String(leadershipCount) },
    ];
  }, []);

  const filteredMindGames = useMemo(() => {
    if (mindGameFilter === 'all') return MIND_GAMES_STUB;
    return MIND_GAMES_STUB.filter((g) => g.track === mindGameFilter);
  }, [mindGameFilter]);

  const visibleDestinations = useMemo(() => {
    if (showAllDestinations) return SIGHTSEEING_STUB;
    return SIGHTSEEING_STUB.filter((d) => !d.isExtended);
  }, [showAllDestinations]);

  const extendedCount = useMemo(
    () => SIGHTSEEING_STUB.filter((d) => d.isExtended).length,
    []
  );

  const dayTabs: TabOption<string>[] = useMemo(
    () =>
      ITINERARY_STUB.map((day, idx) => ({
        id: String(idx),
        label: day.label,
      })),
    []
  );

  const activeDay = ITINERARY_STUB[Number(selectedDayIndex)] ?? ITINERARY_STUB[0];
  const estimatedBudget = cohortSize * durationDays * PER_STUDENT_PER_DAY_INR;

  const proposalBriefText = useMemo(() => {
    const inst = form.institutionName.trim() || '[University / College Name]';
    const coord = form.coordinatorName.trim() || '[Faculty / Coordinator]';
    const email = form.officialEmail.trim() || '[Official Email]';
    const phone = form.phoneOrWhatsApp.trim() || '[Phone / WhatsApp]';
    const month = form.preferredMonth.trim() || '[Preferred Month]';
    const size = form.cohortSize || cohortSize;
    const est = formatInr(size * durationDays * PER_STUDENT_PER_DAY_INR);

    return [
      'Hello InteractUp Institutional Desk,',
      'We would like to request a tailored New Delhi University Immersion Proposal:',
      `• Institution: ${inst}`,
      `• Faculty / Coordinator: ${coord}`,
      `• Official Email: ${email}`,
      `• Phone / WhatsApp: ${phone}`,
      `• Estimated Cohort Size: ${size} students`,
      `• Duration: ${durationDays} days`,
      `• Preferred Month: ${month}`,
      `• Reference Budget Estimate: ${est}`,
    ].join('\n');
  }, [form, cohortSize, durationDays]);

  const whatsappProposalUrl = `${OFFICIAL_LINKS.partnershipWhatsApp}?text=${encodeURIComponent(
    proposalBriefText
  )}`;

  function openProposalModal() {
    setForm((prev) => ({ ...prev, cohortSize }));
    setCopiedBrief(false);
    setIsProposalOpen(true);
  }

  async function handleCopyBrief() {
    try {
      await navigator.clipboard.writeText(proposalBriefText);
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2500);
    } catch {
      // Clipboard API unavailable; WhatsApp link remains directly usable
    }
  }

  return (
    <div className="pb-20">
      {/* Hero */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <SectionHeader
            as="h1"
            eyebrow="Campus Connect • New Delhi Edition"
            eyebrowTone="amber"
            title="University Immersion Program"
            description="Experiential 2–7+ day New Delhi institutional immersion combining 10 Mind Games simulations, soft-skills workshops, Delhi heritage exposure, and transparent cohort budgeting."
            action={
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="primary" size="lg" onClick={openProposalModal}>
                  Request Proposal
                </Button>
                <Button
                  href={OFFICIAL_LINKS.partnershipWhatsApp}
                  variant="outline"
                  size="lg"
                  rightIcon={<ArrowUpRight className="h-4 w-4" />}
                >
                  Partner With Us
                </Button>
              </div>
            }
          />

          {/* Pedagogy Cards */}
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {IMMERSION_PEDAGOGY.map((item) => (
              <Card key={item.id} tone="muted" padding="md" className="space-y-2">
                <div className="flex items-center gap-2 text-sm font-bold text-[var(--ink-primary)]">
                  <GraduationCap className="h-4.5 w-4.5 text-[var(--accent-primary)]" />
                  <span>{item.title}</span>
                </div>
                <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                  {item.detail}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 10 Mind Games Arena */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <div className="space-y-6">
          <SectionHeader
            eyebrow="Simulations & Workshops"
            eyebrowTone="indigo"
            title="10 Mind Games Arenas"
            description="Filter across Strategy & Logic, Technical & Market, and Leadership & Ethics simulations built for university cohorts."
          />

          <Tabs
            items={mindGameTabs}
            value={mindGameFilter}
            onChange={setMindGameFilter}
            ariaLabel="Filter Mind Games arenas"
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredMindGames.map((game) => (
              <Card key={game.id} interactive className="flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <Badge tone={TRACK_TONES[game.track]}>{game.track}</Badge>
                  <h3 className="text-lg font-bold text-[var(--ink-primary)]">
                    {game.title}
                  </h3>
                  <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                    {game.summary}
                  </p>
                </div>
                <div className="border-t border-[var(--border-subtle)] pt-3 text-xs text-[var(--ink-muted)]">
                  <span className="font-semibold text-[var(--ink-primary)]">Outcome: </span>
                  {game.competencyOutcome}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Modular Schedule + Delhi Sightseeing */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Modular Itinerary */}
          <div className="space-y-5 lg:col-span-6">
            <SectionHeader
              eyebrow="Modular Itinerary"
              eyebrowTone="emerald"
              title="Day-by-Day Immersion Schedule"
            />

            <Tabs
              items={dayTabs}
              value={selectedDayIndex}
              onChange={setSelectedDayIndex}
              ariaLabel="Select immersion itinerary day"
            />

            {activeDay && (
              <Card padding="lg" className="space-y-4">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4.5 w-4.5 text-[var(--accent-emerald)]" />
                  <span className="font-mono-num text-xs font-semibold uppercase tracking-wider text-[var(--accent-emerald)]">
                    {activeDay.label}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[var(--ink-primary)]">
                  {activeDay.title}
                </h3>
                <p className="text-sm text-[var(--ink-secondary)]">
                  {activeDay.focus}
                </p>
                <ul className="space-y-2.5 border-t border-[var(--border-subtle)] pt-4">
                  {activeDay.modules.map((mod) => (
                    <li
                      key={mod}
                      className="flex items-start gap-2.5 text-sm text-[var(--ink-secondary)]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-emerald)]" />
                      <span>{mod}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            )}
          </div>

          {/* Delhi Exposure Explorer */}
          <div className="space-y-5 lg:col-span-6">
            <SectionHeader
              eyebrow="Delhi Exposure"
              eyebrowTone="amber"
              title="Curated Capital Destinations"
            />

            <div className="grid gap-3.5 sm:grid-cols-2">
              {visibleDestinations.map((dest) => (
                <Card key={dest.id} padding="sm" className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--ink-primary)]">
                      <MapPin className="h-3.5 w-3.5 text-[var(--accent-amber)]" />
                      {dest.name}
                    </span>
                  </div>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-[var(--ink-muted)]">
                    {dest.zone}
                  </p>
                  <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                    {dest.learningHighlight}
                  </p>
                </Card>
              ))}
            </div>

            <div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowAllDestinations((prev) => !prev)}
                leftIcon={<Compass className="h-4 w-4 text-[var(--accent-amber)]" />}
              >
                {showAllDestinations
                  ? 'Show Fewer Destinations'
                  : `See More Destinations (+${extendedCount})`}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Coverage, Outcomes & Cohort Budget Estimator */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Estimator */}
          <Card tone="obsidian" padding="lg" className="space-y-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Badge tone="amber">Transparent Investment Estimator</Badge>
              <span className="font-mono-num text-xs text-[var(--ink-muted)] dark:text-slate-400">
                Base: ₹3,000 / student / day
              </span>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-[var(--ink-primary)] dark:text-white">
                Cohort Budget Estimator
              </h3>
              <p className="mt-1 text-sm text-[var(--ink-secondary)] dark:text-slate-300">
                Adjust cohort size and immersion duration to preview an institutional budget estimate starting at ₹1,20,000.
              </p>
            </div>

            <div className="space-y-5">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="cohort-size-slider" className="font-medium text-[var(--ink-primary)] dark:text-slate-200">
                    Cohort Size (Students)
                  </label>
                  <span className="font-mono-num font-bold text-[var(--accent-amber)] dark:text-amber-400">
                    {cohortSize} students
                  </span>
                </div>
                <input
                  id="cohort-size-slider"
                  type="range"
                  min={15}
                  max={120}
                  step={1}
                  value={cohortSize}
                  onChange={(e) => setCohortSize(Number(e.target.value))}
                  aria-valuemin={15}
                  aria-valuemax={120}
                  aria-valuenow={cohortSize}
                  className="w-full accent-indigo-500 cursor-pointer"
                />
                <div className="flex justify-between font-mono-num text-[11px] text-[var(--ink-muted)] dark:text-slate-400">
                  <span>15</span>
                  <span>60</span>
                  <span>120</span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="duration-days-slider" className="font-medium text-[var(--ink-primary)] dark:text-slate-200">
                    Immersion Duration (Days)
                  </label>
                  <span className="font-mono-num font-bold text-[var(--accent-emerald)] dark:text-emerald-400">
                    {durationDays} {durationDays === 1 ? 'day' : 'days'}
                  </span>
                </div>
                <input
                  id="duration-days-slider"
                  type="range"
                  min={2}
                  max={7}
                  step={1}
                  value={durationDays}
                  onChange={(e) => setDurationDays(Number(e.target.value))}
                  aria-valuemin={2}
                  aria-valuemax={7}
                  aria-valuenow={durationDays}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
                <div className="flex justify-between font-mono-num text-[11px] text-[var(--ink-muted)] dark:text-slate-400">
                  <span>2 days</span>
                  <span>4 days</span>
                  <span>7 days</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-white/90 p-4 dark:border-slate-800 dark:bg-slate-900/70 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs uppercase tracking-wider text-[var(--ink-muted)] dark:text-slate-400">
                  Estimated Cohort Investment
                </p>
                <p className="mt-1 flex items-center gap-1 font-mono-num text-3xl font-extrabold text-[var(--ink-primary)] dark:text-white">
                  <IndianRupee className="h-6 w-6 text-[var(--accent-amber)] dark:text-amber-400" />
                  <span>{estimatedBudget.toLocaleString('en-IN')}</span>
                </p>
              </div>
              <Button variant="primary" size="lg" onClick={openProposalModal}>
                Request Tailored Proposal
              </Button>
            </div>
          </Card>

          {/* All-Inclusive Coverage & Learning Outcomes */}
          <div className="space-y-6 lg:col-span-5">
            <Card padding="md" className="space-y-3">
              <div className="flex items-center gap-2 text-base font-bold text-[var(--ink-primary)]">
                <Building2 className="h-4.5 w-4.5 text-[var(--accent-primary)]" />
                <span>All-Inclusive Coverage</span>
              </div>
              <ul className="space-y-2 text-sm text-[var(--ink-secondary)]">
                {IMMERSION_COVERAGE.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card padding="md" className="space-y-3">
              <div className="flex items-center gap-2 text-base font-bold text-[var(--ink-primary)]">
                <Sparkles className="h-4.5 w-4.5 text-[var(--accent-emerald)]" />
                <span>Institutional Learning Outcomes</span>
              </div>
              <ul className="space-y-2 text-sm text-[var(--ink-secondary)]">
                {IMMERSION_OUTCOMES.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Users className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-emerald)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Request University Proposal Modal */}
      <Modal
        isOpen={isProposalOpen}
        onClose={() => setIsProposalOpen(false)}
        title="Request University Proposal"
        description="Complete your institution details to generate a pre-formatted WhatsApp brief for the InteractUp Institutional Desk."
        maxWidthClass="max-w-2xl"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            window.open(whatsappProposalUrl, '_blank', 'noopener,noreferrer');
          }}
          className="space-y-4"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="University / College Name"
              name="institutionName"
              placeholder="e.g., Delhi Technological University"
              value={form.institutionName}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, institutionName: e.target.value }))
              }
              required
            />
            <Input
              label="Faculty / Coordinator"
              name="coordinatorName"
              placeholder="e.g., Dr. A. Sharma"
              value={form.coordinatorName}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, coordinatorName: e.target.value }))
              }
              required
            />
            <Input
              label="Official Email"
              name="officialEmail"
              type="email"
              placeholder="faculty@university.edu.in"
              value={form.officialEmail}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, officialEmail: e.target.value }))
              }
              required
            />
            <Input
              label="Phone / WhatsApp Number"
              name="phoneOrWhatsApp"
              type="tel"
              placeholder="+91 98XXXXXXXX"
              value={form.phoneOrWhatsApp}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, phoneOrWhatsApp: e.target.value }))
              }
              required
            />
            <Input
              label="Cohort Size"
              name="cohortSize"
              type="number"
              min={15}
              max={200}
              value={form.cohortSize}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  cohortSize: Math.min(200, Math.max(15, Number(e.target.value) || 15)),
                }))
              }
              helperText="Between 15 and 200 students"
              required
            />
            <Input
              label="Preferred Month"
              name="preferredMonth"
              placeholder="e.g., February 2027"
              value={form.preferredMonth}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, preferredMonth: e.target.value }))
              }
              required
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={handleCopyBrief}
              leftIcon={
                copiedBrief ? (
                  <Check className="h-4 w-4 text-[var(--accent-emerald)]" />
                ) : (
                  <Copy className="h-4 w-4" />
                )
              }
            >
              {copiedBrief ? 'Brief Copied' : 'Copy Proposal Brief'}
            </Button>

            <div className="flex flex-wrap items-center gap-2.5">
              <Button
                type="button"
                variant="ghost"
                onClick={() => setIsProposalOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="emerald"
                rightIcon={<ArrowUpRight className="h-4 w-4" />}
              >
                Continue to WhatsApp
              </Button>
            </div>
          </div>
        </form>
      </Modal>
    </div>
  );
}
