import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Compass,
  Filter,
  Mic,
  SearchX,
  Sparkles,
} from 'lucide-react';
import { OFFICIAL_LINKS } from '@/data/ecosystem';
import {
  INITIATIVES,
  INITIATIVE_CATEGORY_LABELS,
} from '@/data/initiatives';
import { usePassport } from '@/hooks/usePassport';
import type { AudienceId, Initiative, InitiativeCategory } from '@/types';
import {
  Badge,
  Button,
  Card,
  Input,
  SectionHeader,
  Select,
  Tabs,
  type TabOption,
} from '@/components/ui';
import { InitiativeCard } from '@/components/opportunities/InitiativeCard';
import { InitiativeModal } from '@/components/opportunities/InitiativeModal';
import { CircleFinderQuiz } from '@/components/opportunities/CircleFinderQuiz';

type CategoryScope = 'all' | InitiativeCategory;
type FormatScope = 'all' | Initiative['format'];
type AudienceScope = 'all' | AudienceId;

const CATEGORY_TABS: TabOption<CategoryScope>[] = [
  { id: 'all', label: 'All Initiatives', badge: String(INITIATIVES.length) },
  { id: 'fluency', label: 'Fluency & Debates' },
  { id: 'wellness', label: 'Connect Circle' },
  { id: 'leadership', label: 'Mind Nutrients & Casing' },
  { id: 'startup', label: 'Startup & Syndicate' },
  { id: 'theatre', label: 'Theatre' },
  { id: 'professionals', label: 'MBA & Pro Groups' },
  { id: 'immersion', label: 'Immersion' },
];

const AUDIENCE_SELECT_OPTIONS: { value: AudienceScope; label: string }[] = [
  { value: 'all', label: 'All Audiences' },
  { value: 'students', label: 'Students & Young Professionals' },
  { value: 'communities', label: 'Communities & Founders' },
  { value: 'brands', label: 'Companies & Partners' },
  { value: 'colleges', label: 'Colleges & Institutions' },
];

const FORMAT_SELECT_OPTIONS: { value: FormatScope; label: string }[] = [
  { value: 'all', label: 'All Formats' },
  { value: 'Free Community', label: '100% Free Community' },
  { value: 'Invite-Only', label: 'Invite-Only Pods' },
  { value: 'Institutional', label: 'Institutional / External Track' },
];

export function OpportunitiesPage() {
  const { passport, toggleSaveInitiative } = usePassport();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialQuery = searchParams.get('q') ?? '';
  const paramCategory = searchParams.get('category') as CategoryScope | null;
  const validParamCategory =
    paramCategory && CATEGORY_TABS.some((t) => t.id === paramCategory)
      ? paramCategory
      : 'all';

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [category, setCategory] = useState<CategoryScope>(validParamCategory);
  const [audienceFilter, setAudienceFilter] = useState<AudienceScope>('all');
  const [formatFilter, setFormatFilter] = useState<FormatScope>('all');
  const [savedOnly, setSavedOnly] = useState(false);
  const [activeBrief, setActiveBrief] = useState<Initiative | null>(null);

  useEffect(() => {
    const q = searchParams.get('q') ?? '';
    const cat = searchParams.get('category') as CategoryScope | null;
    if (q) {
      setSearchQuery(q);
    }
    if (cat && CATEGORY_TABS.some((t) => t.id === cat)) {
      setCategory(cat);
    }
    if (q || cat) {
      window.setTimeout(() => {
        document.getElementById('initiatives-directory')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 100);
    }
  }, [searchParams]);

  const filteredInitiatives = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return INITIATIVES.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (audienceFilter !== 'all' && !item.targetAudiences.includes(audienceFilter)) {
        return false;
      }
      if (formatFilter !== 'all' && item.format !== formatFilter) return false;
      if (savedOnly && !passport.savedInitiativeIds.includes(item.id)) return false;

      if (!q) return true;
      const haystack = [
        item.title,
        item.tagline,
        item.description,
        item.cadence,
        INITIATIVE_CATEGORY_LABELS[item.category],
        ...item.highlights,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [searchQuery, category, audienceFilter, formatFilter, savedOnly, passport.savedInitiativeIds]);

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    category !== 'all' ||
    audienceFilter !== 'all' ||
    formatFilter !== 'all' ||
    savedOnly;

  function resetAllFilters() {
    setSearchQuery('');
    setCategory('all');
    setAudienceFilter('all');
    setFormatFilter('all');
    setSavedOnly(false);
    if (searchParams.has('q') || searchParams.has('category')) {
      setSearchParams({}, { replace: true });
    }
  }

  return (
    <div className="pb-20">
      {/* ====================================================================
          1. HERO HEADER
      ==================================================================== */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="indigo" pulse>
                  Opportunity Hub & Circle Finder
                </Badge>
                <Badge tone="emerald">Core Student Circles 100% Free</Badge>
              </div>
              <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
                Find the exact circle built for your next growth leap.
              </h1>
              <p className="text-sm text-[var(--ink-secondary)] sm:text-base">
                Browse every verified InteractUp initiative—from Mrs. Shweta Shukla&rsquo;s
                4-person fluency batches and Connect Circle wellness pods to invite-only Mind
                Nutrients frameworks, Weirdo Theatre, and Startup Launchpad—or use the 3-step
                Circle Finder below.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Button
                to="/passport"
                variant="outline"
                size="md"
                leftIcon={<Mic className="h-4 w-4 text-[var(--accent-primary)]" />}
              >
                Growth Passport ({passport.savedInitiativeIds.length} Saved)
              </Button>
              <Button
                href={OFFICIAL_LINKS.whatsappCommunity}
                variant="primary"
                size="md"
                rightIcon={<ArrowUpRight className="h-4 w-4" />}
              >
                Join Official WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          2. 3-STEP CIRCLE FINDER QUIZ
      ==================================================================== */}
      <section
        id="circle-finder"
        className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8 lg:pt-12"
      >
        <CircleFinderQuiz
          savedIds={passport.savedInitiativeIds}
          onToggleSave={toggleSaveInitiative}
          onOpenBrief={setActiveBrief}
        />
      </section>

      {/* ====================================================================
          3. FILTERABLE INITIATIVES DIRECTORY
      ==================================================================== */}
      <section
        id="initiatives-directory"
        className="mx-auto max-w-7xl px-4 pt-14 scroll-mt-20 sm:px-6 lg:px-8 lg:pt-16"
      >
        <SectionHeader
          eyebrow="Verified Directory"
          eyebrowTone="emerald"
          title="Explore all InteractUp initiatives"
          description="Search by skill track, filter by audience or format, bookmark circles to your Growth Passport, and inspect full briefs before applying."
          action={
            <Button
              variant={savedOnly ? 'primary' : 'outline'}
              size="sm"
              leftIcon={<Bookmark className={`h-4 w-4 ${savedOnly ? 'fill-current' : ''}`} />}
              onClick={() => setSavedOnly((prev) => !prev)}
            >
              Saved Only ({passport.savedInitiativeIds.length})
            </Button>
          }
          className="mb-8"
        />

        {/* Filter Controls */}
        <Card tone="muted" padding="md" className="mb-8 space-y-4">
          <Tabs
            items={CATEGORY_TABS}
            value={category}
            onChange={setCategory}
            ariaLabel="Filter initiatives by category"
            className="w-full"
          />

          <div className="grid gap-4 md:grid-cols-12 md:items-end">
            <div className="md:col-span-6">
              <Input
                label="Search initiatives, skills, or cadence"
                name="initiative-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Try: fluency, Mind Nutrients, MBA, theatre, startup..."
              />
            </div>
            <div className="md:col-span-3">
              <Select
                label="Audience"
                name="initiative-audience"
                value={audienceFilter}
                onChange={(e) => setAudienceFilter(e.target.value as AudienceScope)}
                options={AUDIENCE_SELECT_OPTIONS}
              />
            </div>
            <div className="md:col-span-3">
              <Select
                label="Format"
                name="initiative-format"
                value={formatFilter}
                onChange={(e) => setFormatFilter(e.target.value as FormatScope)}
                options={FORMAT_SELECT_OPTIONS}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3 text-xs text-[var(--ink-secondary)]">
            <span className="inline-flex items-center gap-1.5 font-mono-num">
              <Filter className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
              Showing {filteredInitiatives.length} of {INITIATIVES.length} verified initiatives
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="font-semibold text-[var(--accent-primary)] hover:underline cursor-pointer"
              >
                Reset all filters
              </button>
            )}
          </div>
        </Card>

        {/* Grid Results */}
        {filteredInitiatives.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredInitiatives.map((initiative) => (
              <InitiativeCard
                key={initiative.id}
                initiative={initiative}
                isSaved={passport.savedInitiativeIds.includes(initiative.id)}
                onToggleSave={toggleSaveInitiative}
                onOpenBrief={setActiveBrief}
              />
            ))}
          </div>
        ) : (
          <Card padding="lg" className="text-center">
            <div className="mx-auto max-w-md space-y-3 py-4">
              <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--bg-muted)] text-[var(--ink-muted)]">
                <SearchX className="h-6 w-6" />
              </span>
              <h3 className="text-lg font-bold">No matching initiatives found</h3>
              <p className="text-sm text-[var(--ink-secondary)]">
                Try clearing a filter or run the 3-step Circle Finder above to get matched automatically.
              </p>
              <Button variant="primary" size="sm" onClick={resetAllFilters}>
                Clear Filters
              </Button>
            </div>
          </Card>
        )}
      </section>

      {/* ====================================================================
          4. MIND NUTRIENTS SPOTLIGHT & NEXT STEP TO PASSPORT
      ==================================================================== */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8 lg:pt-16">
        <div className="grid gap-6 lg:grid-cols-2">
          <Card padding="lg" className="flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <Badge tone="amber">Peer Intellectual Hub · Invite-Only</Badge>
              <h3 className="text-2xl font-bold">How Mind Nutrients Operates</h3>
              <p className="text-sm text-[var(--ink-secondary)]">
                Every week, 6–7 student builders pick complex modern topics—operations, casing
                frameworks, startup models, and valuation—study independently, and teach their pod
                in crisp 10-minute blocks.
              </p>
              <ul className="space-y-2 text-sm text-[var(--ink-primary)]">
                <li>• Refines rapid thought structuring under strict timers</li>
                <li>• Accelerates upskilling by teaching peers what you learn</li>
                <li>• Builds lasting, zero-jealousy professional networks</li>
              </ul>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button
                href={OFFICIAL_LINKS.mindNutrientsForm}
                variant="primary"
                size="md"
                rightIcon={<ArrowUpRight className="h-4 w-4" />}
              >
                Apply for Invite Allocation
              </Button>
              <Button
                variant="outline"
                size="md"
                onClick={() => {
                  const target = INITIATIVES.find((i) => i.id === 'mind-nutrients');
                  if (target) setActiveBrief(target);
                }}
              >
                Inspect Brief
              </Button>
            </div>
          </Card>

          <Card tone="obsidian" padding="lg" className="flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <Badge tone="emerald">
                <Sparkles className="h-3.5 w-3.5" /> Next Step: Practice &amp; Track
              </Badge>
              <h3 className="text-2xl font-bold text-[var(--ink-primary)] dark:text-white">
                Warm up in the 30-Second Speaker Booth
              </h3>
              <p className="text-sm text-[var(--ink-secondary)] dark:text-slate-300">
                Before joining your first fluency batch or weekend showcase, test your pacing in
                the Growth Passport&rsquo;s live Speaker Booth, track your Bronze 2 → Gold 1 Streak
                Ladder, and generate your LinkedIn proof-of-work post.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button
                to="/passport"
                variant="emerald"
                size="md"
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                Open Growth Passport
              </Button>
              <Button
                to="/events"
                variant="outline"
                size="md"
                leftIcon={<Compass className="h-4 w-4" />}
              >
                View Live Showcases
              </Button>
            </div>
          </Card>
        </div>
      </section>

      <InitiativeModal
        initiative={activeBrief}
        isSaved={activeBrief ? passport.savedInitiativeIds.includes(activeBrief.id) : false}
        onClose={() => setActiveBrief(null)}
        onToggleSave={toggleSaveInitiative}
      />
    </div>
  );
}
