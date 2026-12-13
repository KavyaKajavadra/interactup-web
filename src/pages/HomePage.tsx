import { useMemo, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Compass,
  Flame,
  Handshake,
  MessageCircle,
  Mic,
  Rocket,
  Search,
} from 'lucide-react';
import Aurora from '@/components/reactbits/Aurora';
import Particles from '@/components/reactbits/Particles';
import BlurText from '@/components/reactbits/BlurText';
import GradientText from '@/components/reactbits/GradientText';
import CountUp from '@/components/reactbits/CountUp';
import AnimatedContent from '@/components/reactbits/AnimatedContent';
import GlareHover from '@/components/reactbits/GlareHover';
import LogoLoop, { type LogoItem } from '@/components/reactbits/LogoLoop';
import Magnet from '@/components/reactbits/Magnet';
import RotatingText from '@/components/reactbits/RotatingText';
import { Button, InteractUpLogo, Tabs, type TabOption } from '@/components/ui';
import {
  AUDIENCE_PATHWAYS,
  FEATURED_SHOWCASES,
  OFFICIAL_LINKS,
} from '@/data/ecosystem';
import { INITIATIVES } from '@/data/initiatives';
import { useTheme } from '@/hooks/useTheme';
import { IndiaNetworkMap } from '@/components/home/IndiaNetworkMap';
import { EcosystemAtlas } from '@/components/home/EcosystemAtlas';
import type { AudienceId, InitiativeCategory, RoutePath } from '@/types';

interface PillarItem {
  num: string;
  id: string;
  title: string;
  desc: string;
  route: RoutePath;
  tag: string;
}

const ECOSYSTEM_PILLARS: PillarItem[] = [
  {
    num: '01',
    id: 'leadership',
    title: 'Leadership & Governance',
    desc: '2026–2027 National Core Committee governance, executive alum guild, and structured NGO leadership tracks.',
    route: '/impact',
    tag: 'Governance',
  },
  {
    num: '02',
    id: 'entrepreneurship',
    title: 'Startup Launchpad & Syndicate',
    desc: 'MVP testing, co-founder discovery, and Blueprint Syndicate venture pitch decks reviewed by operators.',
    route: '/partners',
    tag: 'Ventures',
  },
  {
    num: '03',
    id: 'innovation',
    title: '10 Mind Games & Innovation',
    desc: 'Experiential problem-solving arenas including Build Under Pressure, The Market Pulse, and Digital & Tech Sprint.',
    route: '/campus',
    tag: 'Simulations',
  },
  {
    num: '04',
    id: 'networking',
    title: 'Connect Circle & Pro Tracks',
    desc: 'Bengaluru city chapter meetups, Connect Circle mixers, and dedicated MBA / Non-MBA Professionals cohorts.',
    route: '/opportunities',
    tag: 'Peer Circles',
  },
  {
    num: '05',
    id: 'competitions',
    title: 'Competitions & Debates',
    desc: 'Live Impromptu Debates, Soft Skills Casing Challenges, Mock Press interviews, and JAM 2.0 clashes.',
    route: '/events',
    tag: 'Live Arena',
  },
  {
    num: '06',
    id: 'summits',
    title: 'University Immersion',
    desc: 'Modular 2–7+ day New Delhi institutional cohorts uniting campus workshops, corporate exposure, and dialogue.',
    route: '/campus',
    tag: 'Institutional',
  },
  {
    num: '07',
    id: 'community',
    title: 'Mind Nutrients & Theatre',
    desc: 'Invite-only 6–7 peer intellectual hubs and Weirdo Theatre Collective for authentic creative confidence.',
    route: '/opportunities',
    tag: 'Culture',
  },
  {
    num: '08',
    id: 'skills',
    title: 'Fluency & Speaker Booth',
    desc: "30-Second Speaker Booth mic diagnostics, Mrs. Shukla's Mon/Wed Chapters, and Bronze 2 → Gold 1 Streak Ladder.",
    route: '/passport',
    tag: 'Skill Lab',
  },
];

type HeroStageId = 'booth' | 'fluency' | 'syndicate';

const HERO_STAGES: {
  id: HeroStageId;
  tabLabel: string;
  eyebrow: string;
  title: string;
  summary: string;
  route: RoutePath;
  ctaLabel: string;
  metrics: { label: string; value: string }[];
  waveBars: number[];
}[] = [
  {
    id: 'booth',
    tabLabel: '01 · Speaker Booth',
    eyebrow: 'Live Mic & Pace Diagnostics',
    title: '30-Second Speaker Booth',
    summary:
      'Practice impromptu speaking directly in the browser with Web Audio waveform analysis, speaking-pace telemetry, and timed fallback rehearsals.',
    route: '/passport',
    ctaLabel: 'Open Speaker Lab',
    metrics: [
      { label: 'Target Cadence', value: '115–155 WPM' },
      { label: 'Session Cost', value: '100% Free' },
      { label: 'Progression', value: 'Bronze 2 → Gold 1' },
    ],
    waveBars: [28, 52, 74, 44, 88, 66, 95, 58, 82, 46, 70, 38, 64, 84, 48, 34],
  },
  {
    id: 'fluency',
    tabLabel: '02 · Fluency Club',
    eyebrow: "Mrs. Shukla's Weekly Practice",
    title: 'Mon & Wed Fluency Chapters',
    summary:
      'Guided verbal fluency rooms focused on removing hesitation, structuring impromptu answers, and building stage stamina with supportive peers.',
    route: '/opportunities',
    ctaLabel: 'Find Your Circle',
    metrics: [
      { label: 'Schedule', value: 'Every Mon & Wed' },
      { label: 'Confidence Gain', value: '98% Reported' },
      { label: 'Entry Fee', value: 'Zero Cost' },
    ],
    waveBars: [40, 62, 48, 72, 56, 80, 68, 54, 76, 62, 84, 52, 46, 68, 58, 42],
  },
  {
    id: 'syndicate',
    tabLabel: '03 · Launchpad',
    eyebrow: 'Ventures & Operator Talks',
    title: 'Startup Launchpad & Syndicate',
    summary:
      'Validate early-stage ideas, match co-founders across campuses, and pitch via Blueprint Syndicate alongside industry Leader Talks.',
    route: '/partners',
    ctaLabel: 'Explore Launchpad',
    metrics: [
      { label: 'Guest Orgs', value: 'Bain · Paytm · Volvo' },
      { label: 'Active Chapters', value: '45+ Nationwide' },
      { label: 'Peer Network', value: '5,000+ Builders' },
    ],
    waveBars: [34, 46, 60, 86, 52, 74, 62, 92, 70, 54, 78, 88, 60, 48, 72, 44],
  },
];

type OppFilter = 'all' | InitiativeCategory;

const OPP_TABS: TabOption<OppFilter>[] = [
  { id: 'all', label: 'All Tracks' },
  { id: 'fluency', label: 'Fluency' },
  { id: 'leadership', label: 'Competitions' },
  { id: 'startup', label: 'Startups' },
  { id: 'wellness', label: 'Community' },
  { id: 'immersion', label: 'Campus' },
];

const VERIFIED_COUNTERS = [
  { to: 5000, suffix: '+', label: 'Active Builders' },
  { to: 14, suffix: '+', label: 'Free Initiatives' },
  { to: 45, suffix: '+', label: 'Chapters Nationally' },
  { to: 120, suffix: '+', label: 'Live Showcases' },
  { to: 15000, suffix: '+', label: 'Peer Connections' },
  { to: 98, suffix: '%', label: 'Anxiety Reduction' },
];

const PARTNER_LOOP_ITEMS: LogoItem[] = [
  {
    node: (
      <span className="inline-flex items-center gap-2 font-mono-num text-xs font-medium tracking-wider text-[var(--ink-secondary)] uppercase">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-cyan)]" aria-hidden="true" />
        Bain &amp; Company (VP Guest)
      </span>
    ),
    ariaLabel: 'Bain and Company VP Leader Talk Guest',
  },
  {
    node: (
      <span className="inline-flex items-center gap-2 font-mono-num text-xs font-medium tracking-wider text-[var(--ink-secondary)] uppercase">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" aria-hidden="true" />
        Paytm (VP Guest)
      </span>
    ),
    ariaLabel: 'Paytm VP Leader Talk Guest',
  },
  {
    node: (
      <span className="inline-flex items-center gap-2 font-mono-num text-xs font-medium tracking-wider text-[var(--ink-secondary)] uppercase">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-violet)]" aria-hidden="true" />
        Volvo India (HR Lead)
      </span>
    ),
    ariaLabel: 'Volvo India HR Lead Guest',
  },
  {
    node: (
      <span className="inline-flex items-center gap-2 font-mono-num text-xs font-medium tracking-wider text-[var(--ink-secondary)] uppercase">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-cyan)]" aria-hidden="true" />
        Blueprint Syndicate
      </span>
    ),
    ariaLabel: 'Blueprint Syndicate Startup Pitch Track',
  },
  {
    node: (
      <span className="inline-flex items-center gap-2 font-mono-num text-xs font-medium tracking-wider text-[var(--ink-secondary)] uppercase">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" aria-hidden="true" />
        New Delhi Immersion
      </span>
    ),
    ariaLabel: 'New Delhi University Immersion Hub',
  },
  {
    node: (
      <span className="inline-flex items-center gap-2 font-mono-num text-xs font-medium tracking-wider text-[var(--ink-secondary)] uppercase">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-violet)]" aria-hidden="true" />
        Bengaluru City Chapter
      </span>
    ),
    ariaLabel: 'Bengaluru City Chapter',
  },
  {
    node: (
      <span className="inline-flex items-center gap-2 font-mono-num text-xs font-medium tracking-wider text-[var(--ink-secondary)] uppercase">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-cyan)]" aria-hidden="true" />
        30-Second Speaker Booth
      </span>
    ),
    ariaLabel: '30-Second Speaker Booth',
  },
  {
    node: (
      <span className="inline-flex items-center gap-2 font-mono-num text-xs font-medium tracking-wider text-[var(--ink-secondary)] uppercase">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" aria-hidden="true" />
        10 Mind Games Arena
      </span>
    ),
    ariaLabel: '10 Mind Games Arena',
  },
];

const SIGNATURE_TOOLS: {
  num: string;
  title: string;
  detail: string;
  route: RoutePath;
  cta: string;
  icon: typeof Mic;
}[] = [
  {
    num: 'Lab 01',
    title: '30-Second Speaker Booth',
    detail: 'Live Web Audio mic waveform & pace feedback inside Growth Passport.',
    route: '/passport',
    cta: 'Launch Mic Lab',
    icon: Mic,
  },
  {
    num: 'Lab 02',
    title: 'Certificate Streak Ladder',
    detail: 'Track Bronze 2 → Gold 1 progression and export LinkedIn proof-of-work.',
    route: '/passport',
    cta: 'View Passport',
    icon: Flame,
  },
  {
    num: 'Lab 03',
    title: 'Find Your Circle Matchmaker',
    detail: '3-question interactive pairing across fluency, debate, and venture circles.',
    route: '/opportunities',
    cta: 'Start Matchmaker',
    icon: Compass,
  },
];

export function HomePage() {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const navigate = useNavigate();

  const [heroStageId, setHeroStageId] = useState<HeroStageId>('booth');
  const [activePillarId, setActivePillarId] = useState<string>('leadership');
  const [oppFilter, setOppFilter] = useState<OppFilter>('all');
  const [oppQuery, setOppQuery] = useState('');
  const [selectedAudience, setSelectedAudience] = useState<AudienceId>('students');

  const activeStage = useMemo(
    () => HERO_STAGES.find((s) => s.id === heroStageId) ?? HERO_STAGES[0],
    [heroStageId],
  );

  const activePillar = useMemo(
    () => ECOSYSTEM_PILLARS.find((p) => p.id === activePillarId) ?? ECOSYSTEM_PILLARS[0],
    [activePillarId],
  );

  const activePathway = useMemo(
    () => AUDIENCE_PATHWAYS.find((a) => a.id === selectedAudience) ?? AUDIENCE_PATHWAYS[0],
    [selectedAudience],
  );

  const filteredInitiatives = useMemo(() => {
    const q = oppQuery.trim().toLowerCase();
    return INITIATIVES.filter((item) => {
      const matchesCat = oppFilter === 'all' || item.category === oppFilter;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.tagline.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.cadence.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    }).slice(0, 6);
  }, [oppFilter, oppQuery]);

  const featuredEvents = useMemo(() => FEATURED_SHOWCASES, []);

  function buildHubSearchUrl() {
    const params = new URLSearchParams();
    if (oppQuery.trim()) params.set('q', oppQuery.trim());
    if (oppFilter !== 'all') params.set('category', oppFilter);
    const qs = params.toString();
    return qs ? `/opportunities?${qs}` : '/opportunities';
  }

  function handleOpportunitySearchSubmit(e: FormEvent) {
    e.preventDefault();
    navigate(buildHubSearchUrl());
  }

  return (
    <div className="bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      {/* ====================================================================
          1. EDITORIAL HERO + INTERACTIVE LIVE STAGE CONSOLE
      ==================================================================== */}
      <section className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-between overflow-hidden bg-gradient-to-b from-[#eef2ff] via-[#f4f6fc] to-[#ffffff] text-[var(--ink-primary)] dark:bg-none dark:bg-[#080B16] dark:text-[#F5F7FF]">
        {/* Atmospheric Particle Constellation */}
        <div className="pointer-events-none absolute inset-0 opacity-85 dark:opacity-70">
          <Particles
            particleCount={76}
            particleSpread={9}
            speed={0.12}
            lightMode={false}
            particleColors={
              isLight
                ? ['#2546EB', '#6D3DF2', '#0E7490', '#1E3A8A']
                : ['#456BFF', '#8055FF', '#32D6E9', '#F5F7FF']
            }
            moveParticlesOnHover
            particleHoverFactor={0.95}
            alphaParticles={!isLight}
            particleBaseSize={isLight ? 105 : 85}
            glow={isLight ? 0.85 : 0.65}
            connections
            connectionDistance={isLight ? 135 : 120}
            hoverEffect="parallax"
          />
        </div>

        {/* Soft Directional Studio Lighting */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/4 h-[420px] w-[520px] rounded-full bg-[#456BFF]/12 blur-[140px] dark:bg-[#456BFF]/18"
        />

        <div className="relative z-10 mx-auto my-auto grid w-full max-w-7xl items-center gap-12 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-20">
          {/* Left Editorial Column */}
          <div className="space-y-6 lg:col-span-7">
            <div className="flex items-center gap-2.5 font-mono-num text-[11px] font-medium tracking-[0.14em] text-[var(--ink-secondary)] uppercase dark:text-[#A3AAC0]">
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
              <span>Registered National Youth NGO</span>
              <span aria-hidden="true" className="text-[var(--ink-muted)]">/</span>
              <span className="text-[var(--accent-cyan)]">45+ Chapters</span>
            </div>

            <h1 className="text-4xl font-bold tracking-[-0.04em] leading-[1.01] text-[var(--ink-primary)] dark:text-[#F5F7FF] sm:text-6xl lg:text-[4.35rem]">
              <BlurText
                text="A Generation That Doesn't Wait"
                animateBy="words"
                direction="bottom"
                blur={4}
                delay={28}
                stepDuration={0.2}
                trigger="load"
                className="text-[var(--ink-primary)] dark:text-[#F5F7FF]"
              />
              <GradientText
                colors={
                  isLight
                    ? ['#3659F5', '#6D3DF2', '#0E7490', '#3659F5']
                    : ['#456BFF', '#8055FF', '#32D6E9', '#456BFF']
                }
                animationSpeed={6}
                className="mt-1 inline-block font-bold"
              >
                for Change.
              </GradientText>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[var(--ink-secondary)] dark:text-[#A3AAC0] sm:text-lg">
              Beyond connections, into possibilities. InteractUp connects students, colleges,
              founders, and industry operators through 100% free speaking stages, campus
              immersion, and peer leadership circles.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Magnet padding={44} magnetStrength={0.32} maxOffset={9}>
                <div className="group/cta relative inline-block">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-3 -bottom-1.5 h-3.5 rounded-full bg-gradient-to-r from-[#456BFF] via-[#32D6E9] to-[#8055FF] opacity-65 blur-[10px] transition-all duration-300 group-hover/cta:-bottom-2 group-hover/cta:opacity-95 group-hover/cta:blur-[13px]"
                  />
                  <Button
                    href="#ecosystem"
                    target="_self"
                    variant="primary"
                    size="lg"
                    rightIcon={<ArrowRight className="h-4.5 w-4.5" />}
                    className="relative"
                  >
                    Explore InteractUp
                  </Button>
                </div>
              </Magnet>
              <Button
                to="/opportunities"
                variant="outline"
                size="lg"
                rightIcon={<ArrowUpRight className="h-4.5 w-4.5" />}
              >
                Become a Member
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-5 font-mono-num text-xs tracking-wider text-[var(--ink-muted)] uppercase">
              <span>Beyond Connections. Into</span>
              <RotatingText
                texts={['Possibilities.', 'Leadership.', 'Ventures.', 'Impact.']}
                effect="slide"
                rotationInterval={2600}
                staggerDuration={0.02}
                mainClassName="font-semibold text-[var(--accent-cyan)]"
              />
            </div>
          </div>

          {/* Right Column: Purposeful Interactive Stage Console */}
          <div className="relative flex items-center justify-center lg:col-span-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 rounded-full bg-gradient-to-tr from-[#456BFF]/16 via-[#8055FF]/12 to-[#32D6E9]/16 blur-[84px] dark:from-[#456BFF]/22 dark:via-[#8055FF]/16 dark:to-[#32D6E9]/18"
            />

            <div className="relative z-10 w-full max-w-[460px]">
              <GlareHover
                width="100%"
                background="transparent"
                borderRadius="16px"
                borderColor="transparent"
                glareColor={isLight ? '#3659F5' : '#32D6E9'}
                glareOpacity={isLight ? 0.28 : 0.18}
                blendMode={isLight ? 'normal' : 'screen'}
                variant="sheen"
                rimGlint
                className="w-full"
              >
                <div className="w-full overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-[var(--shadow-elevated)] dark:bg-[#0D1222]">
              {/* Top Console Chrome */}
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-4 py-3">
                <div className="flex items-center gap-2">
                  <InteractUpLogo variant="mark" className="h-5 w-5 shrink-0" />
                  <span className="font-mono-num text-[11px] font-semibold tracking-wider text-[var(--ink-secondary)] uppercase">
                    Live Ecosystem Desk
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono-num text-[10px] font-medium text-[var(--accent-cyan)] uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-cyan)]" aria-hidden="true" />
                  Interactive
                </span>
              </div>

              {/* Switchable Real Tracks */}
              <div
                role="tablist"
                aria-label="Preview InteractUp flagship tracks"
                className="grid grid-cols-3 border-b border-[var(--border-subtle)] bg-[var(--bg-well)]"
              >
                {HERO_STAGES.map((stage) => {
                  const active = stage.id === heroStageId;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setHeroStageId(stage.id)}
                      className={`cursor-pointer border-b-2 px-2 py-2.5 font-mono-num text-[11px] font-medium transition-colors ${
                        active
                          ? 'border-[var(--accent-primary)] bg-[var(--bg-surface)] text-[var(--ink-primary)]'
                          : 'border-transparent text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {stage.tabLabel}
                    </button>
                  );
                })}
              </div>

              {/* Active Stage Preview */}
              <div className="space-y-5 p-5 sm:p-6">
                <div className="space-y-2">
                  <p className="font-mono-num text-[11px] font-medium tracking-wider text-[var(--accent-cyan)] uppercase">
                    {activeStage.eyebrow}
                  </p>
                  <h2 className="text-xl font-semibold tracking-tight text-[var(--ink-primary)]">
                    {activeStage.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {activeStage.summary}
                  </p>
                </div>

                {/* Tactile Equalizer / Cadence Visualizer */}
                <div
                  aria-hidden="true"
                  className="flex h-12 items-end gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-well)] px-3.5 py-2.5"
                >
                  {activeStage.waveBars.map((heightPct, idx) => (
                    <span
                      key={idx}
                      style={{ height: `${heightPct}%` }}
                      className={`flex-1 rounded-full transition-all duration-300 ${
                        idx % 3 === 0
                          ? 'bg-[var(--accent-cyan)]'
                          : idx % 2 === 0
                            ? 'bg-[var(--accent-primary)]'
                            : 'bg-[var(--accent-violet)]/80'
                      }`}
                    />
                  ))}
                </div>

                {/* Crisp Architectural Key-Value Row */}
                <div className="grid grid-cols-3 gap-2 border-t border-[var(--border-subtle)] pt-4">
                  {activeStage.metrics.map((m) => (
                    <div key={m.label}>
                      <p className="font-mono-num text-[10px] text-[var(--ink-muted)] uppercase">
                        {m.label}
                      </p>
                      <p className="mt-0.5 text-xs font-semibold text-[var(--ink-primary)]">
                        {m.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
                  <Link
                    to={activeStage.route}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-primary)] transition-colors hover:text-[var(--accent-primary-hover)] dark:text-[#32D6E9]"
                  >
                    <span>{activeStage.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={OFFICIAL_LINKS.whatsappCommunity}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono-num text-[11px] font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--ink-primary)]"
                  >
                    <span>Join Community</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>
              </GlareHover>
            </div>
          </div>
        </div>

        {/* Quiet Scroll Anchor */}
        <div className="relative z-10 flex justify-center pb-6">
          <a
            href="#metrics"
            className="inline-flex items-center gap-2 font-mono-num text-[11px] tracking-widest text-[var(--ink-muted)] uppercase transition-colors hover:text-[var(--ink-primary)]"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
          </a>
        </div>
      </section>

      {/* ====================================================================
          2. HAIRLINE METRIC LEDGER (BORDERLESS EDITORIAL STRIP)
      ==================================================================== */}
      <section
        id="metrics"
        aria-label="Verified InteractUp network reach"
        className="border-y border-[var(--border-subtle)] bg-[var(--bg-surface)]"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-[var(--border-subtle)] sm:grid-cols-3 lg:grid-cols-6 lg:divide-x lg:divide-y-0">
          {VERIFIED_COUNTERS.map((stat) => (
            <div key={stat.label} className="px-5 py-6 sm:px-6 lg:py-7">
              <div className="font-mono-num text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
                <CountUp
                  to={stat.to}
                  separator=","
                  suffix={stat.suffix}
                  duration={1.2}
                  easing="expo"
                />
              </div>
              <p className="mt-1 text-xs font-medium text-[var(--ink-secondary)]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 py-3">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <LogoLoop
              logos={PARTNER_LOOP_ITEMS}
              speed={36}
              gap={44}
              logoHeight={20}
              pauseOnHover
              fadeOut
              fadeOutColor={isLight ? '#f4f6fc' : '#080b16'}
              ariaLabel="InteractUp speaker lineage, hubs, and flagship tracks"
            />
          </div>
        </div>
      </section>

      {/* ====================================================================
          3. ECOSYSTEM DIRECTORY (01–08 EDITORIAL INDEX + ATLAS TOPOLOGY)
      ==================================================================== */}
      <section
        id="ecosystem"
        className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8 lg:pt-28"
      >
        <AnimatedContent distance={28} duration={0.65} threshold={0.08}>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            {/* Sticky Left Statement + Active Pillar Detail */}
            <div className="space-y-6 lg:sticky lg:top-24 lg:col-span-5">
              <div className="space-y-3">
                <p className="font-mono-num text-[11px] font-semibold tracking-[0.14em] text-[var(--accent-cyan)] uppercase">
                  InteractUp Ecosystem
                </p>
                <h2 className="text-3xl font-semibold tracking-[-0.03em] leading-[1.08] sm:text-4xl lg:text-[2.65rem]">
                  More Than an Organization. An Entire Ecosystem.
                </h2>
                <p className="text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                  Eight interconnected pillars turning student ambition into real leadership,
                  ventures, communication mastery, and civic action.
                </p>
              </div>

              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)]">
                <div className="flex items-center justify-between font-mono-num text-[11px] text-[var(--ink-muted)] uppercase">
                  <span>Selected Track · {activePillar.num}</span>
                  <span className="text-[var(--accent-primary)]">{activePillar.tag}</span>
                </div>
                <h3 className="mt-2 text-lg font-semibold text-[var(--ink-primary)]">
                  {activePillar.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {activePillar.desc}
                </p>
                <div className="mt-4 pt-3 border-t border-[var(--border-subtle)]">
                  <Link
                    to={activePillar.route}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)] hover:underline dark:text-[#32D6E9]"
                  >
                    <span>Explore {activePillar.tag}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button
                  to="/opportunities"
                  variant="primary"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                >
                  Find Your Circle
                </Button>
                <Button to="/passport" variant="outline">
                  Open Growth Passport
                </Button>
              </div>
            </div>

            {/* Right Column: Hairline 01–08 Editorial List (No Identical Icon Cards) */}
            <div className="border-y border-[var(--border-subtle)] divide-y divide-[var(--border-subtle)] lg:col-span-7">
              {ECOSYSTEM_PILLARS.map((pillar) => {
                const isSelected = pillar.id === activePillarId;
                return (
                  <div
                    key={pillar.id}
                    onMouseEnter={() => setActivePillarId(pillar.id)}
                    onFocus={() => setActivePillarId(pillar.id)}
                    className={`group flex flex-col gap-3 px-2 py-5 transition-colors sm:flex-row sm:items-center sm:justify-between sm:px-4 ${
                      isSelected ? 'bg-[var(--bg-surface)]/90' : 'hover:bg-[var(--bg-surface)]/60'
                    }`}
                  >
                    <div className="flex items-start gap-4 sm:items-center">
                      <span
                        className={`font-mono-num text-xs font-semibold pt-0.5 sm:pt-0 ${
                          isSelected ? 'text-[var(--accent-cyan)]' : 'text-[var(--ink-muted)]'
                        }`}
                      >
                        {pillar.num}
                      </span>
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <Link
                            to={pillar.route}
                            className="text-base font-semibold text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-primary)] dark:group-hover:text-[#32D6E9] sm:text-lg"
                          >
                            {pillar.title}
                          </Link>
                          <span className="font-mono-num text-[10px] font-medium tracking-wider text-[var(--ink-muted)] uppercase">
                            / {pillar.tag}
                          </span>
                        </div>
                        <p className="max-w-xl text-sm text-[var(--ink-secondary)]">
                          {pillar.desc}
                        </p>
                      </div>
                    </div>

                    <Link
                      to={pillar.route}
                      aria-label={`Open ${pillar.title}`}
                      className="inline-flex shrink-0 items-center gap-1.5 pl-8 font-mono-num text-xs font-medium text-[var(--ink-secondary)] transition-colors group-hover:text-[var(--ink-primary)] sm:pl-0"
                    >
                      <span className="sm:hidden lg:inline">Open</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-14">
            <EcosystemAtlas />
          </div>
        </AnimatedContent>
      </section>

      {/* ====================================================================
          4. NATIONAL PRESENCE — INTERACTIVE INDIA MAP
      ==================================================================== */}
      <section
        id="india-map"
        className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8 lg:pt-28"
      >
        <AnimatedContent distance={28} duration={0.65} threshold={0.08}>
          <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-2.5">
              <p className="font-mono-num text-[11px] font-semibold tracking-[0.14em] text-[var(--accent-cyan)] uppercase">
                National Presence
              </p>
              <h2 className="text-3xl font-semibold tracking-[-0.03em] leading-[1.08] sm:text-4xl lg:text-[2.65rem]">
                One Nation. Countless Possibilities.
              </h2>
              <p className="text-sm text-[var(--ink-secondary)] sm:text-base">
                Verified InteractUp hubs in New Delhi and Bengaluru alongside illustrative network
                nodes representing our growing 45+ chapter footprint.
              </p>
            </div>
            <Button to="/campus" variant="outline" rightIcon={<ArrowRight className="h-4 w-4" />}>
              Campus Collaborations
            </Button>
          </div>
          <IndiaNetworkMap />
        </AnimatedContent>
      </section>

      {/* ====================================================================
          5. OPPORTUNITY DISCOVERY + SIGNATURE LABS STRIP
      ==================================================================== */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8 lg:pt-28">
        <AnimatedContent distance={28} duration={0.65} threshold={0.08}>
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-2.5">
              <p className="font-mono-num text-[11px] font-semibold tracking-[0.14em] text-[var(--accent-primary)] uppercase">
                Opportunity Discovery
              </p>
              <h2 className="text-3xl font-semibold tracking-[-0.03em] leading-[1.08] sm:text-4xl lg:text-[2.65rem]">
                Find Your Next Opportunity.
              </h2>
              <p className="text-sm text-[var(--ink-secondary)] sm:text-base">
                Filter verified InteractUp programs across communication, competitions, startups,
                and campus immersion—all 100% free for student builders.
              </p>
            </div>
            <Button
              to="/opportunities"
              variant="primary"
              rightIcon={<ArrowRight className="h-4 w-4" />}
              className="shrink-0"
            >
              Full Hub &amp; Circle Finder
            </Button>
          </div>

          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <Tabs
              items={OPP_TABS}
              value={oppFilter}
              onChange={setOppFilter}
              ariaLabel="Filter opportunities by category"
              className="w-full lg:w-auto"
            />
            <form
              onSubmit={handleOpportunitySearchSubmit}
              className="w-full lg:w-[23rem]"
              role="search"
              aria-label="Search InteractUp opportunities"
            >
              <label htmlFor="home-opp-search" className="sr-only">
                Search opportunities
              </label>
              <div className="flex items-center gap-2">
                <div className="relative min-w-0 flex-1">
                  <Search
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]"
                  />
                  <input
                    id="home-opp-search"
                    name="home-opp-search"
                    type="search"
                    placeholder="Search debates, fluency, MVP..."
                    value={oppQuery}
                    onChange={(e) => setOppQuery(e.target.value)}
                    className="h-11 w-full rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--bg-surface)] pr-3.5 pl-10 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] transition-colors focus:border-[var(--accent-primary)]"
                  />
                </div>
                <Button type="submit" variant="secondary" size="md" className="shrink-0 px-4">
                  Search
                </Button>
              </div>
            </form>
          </div>

          {/* Swiss Hairline 1px-Divided Grid (No Generic Card Soup) */}
          {filteredInitiatives.length === 0 ? (
            <div className="space-y-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 text-center">
              <p className="text-sm text-[var(--ink-secondary)]">
                No verified opportunities matched &ldquo;{oppQuery}&rdquo;. Try clearing your filter
                or searching the full Opportunity Hub.
              </p>
              <div className="flex flex-wrap justify-center gap-2.5">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setOppQuery('');
                    setOppFilter('all');
                  }}
                >
                  Clear Search
                </Button>
                <Button to={buildHubSearchUrl()} variant="primary" size="sm">
                  Search Full Opportunity Hub
                </Button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--border-subtle)] md:grid-cols-2 lg:grid-cols-3">
              {filteredInitiatives.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between bg-[var(--bg-surface)] p-6 transition-colors hover:bg-[var(--bg-muted)]/35"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 font-mono-num text-[11px] uppercase">
                      <span
                        className={
                          item.format === 'Institutional'
                            ? 'text-[var(--accent-amber)]'
                            : 'text-[var(--accent-cyan)]'
                        }
                      >
                        {item.format}
                      </span>
                      <span className="text-[var(--ink-muted)]">{item.cadence}</span>
                    </div>
                    <h3 className="text-lg font-semibold leading-snug text-[var(--ink-primary)]">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
                    <Link
                      to={item.recommendedRoute}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
                    >
                      <span>Program details</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <a
                      href={item.externalUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono-num text-xs font-semibold text-[var(--accent-primary)] hover:underline dark:text-[#32D6E9]"
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Compact Interactive Labs Bar (MotionSites glow-border background-clip craft) */}
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {SIGNATURE_TOOLS.map((tool, idx) => {
              const Icon = tool.icon;
              const borderGradients = [
                'linear-gradient(137deg, #456BFF 0%, #32D6E9 55%, #8055FF 100%)',
                'linear-gradient(137deg, #8055FF 0%, #456BFF 50%, #32D6E9 100%)',
                'linear-gradient(137deg, #32D6E9 0%, #456BFF 55%, #8055FF 100%)',
              ];
              const grad = borderGradients[idx % borderGradients.length];
              return (
                <div key={tool.title} className="group relative">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-1 rounded-2xl opacity-15 blur-[22px] transition-opacity duration-300 group-hover:opacity-45 dark:opacity-25 dark:group-hover:opacity-60"
                    style={{ background: grad }}
                  />
                  <Link
                    to={tool.route}
                    style={{
                      background: `linear-gradient(var(--bg-surface), var(--bg-surface)) padding-box, ${grad} border-box`,
                    }}
                    className="relative z-10 flex h-full items-start justify-between gap-3 rounded-2xl border-2 border-transparent px-4 py-4 shadow-[var(--shadow-card)] transition-transform duration-200 group-hover:-translate-y-0.5"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 font-mono-num text-[10px] font-semibold tracking-wider text-[var(--accent-cyan)] uppercase">
                        <Icon className="h-3.5 w-3.5" />
                        <span>{tool.num}</span>
                      </div>
                      <p className="text-sm font-semibold text-[var(--ink-primary)]">{tool.title}</p>
                      <p className="text-xs text-[var(--ink-secondary)]">{tool.detail}</p>
                    </div>
                    <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--ink-primary)]" />
                  </Link>
                </div>
              );
            })}
          </div>
        </AnimatedContent>
      </section>

      {/* ====================================================================
          6. STAKEHOLDER PATHWAYS (TRUE INTERACTIVE SPLIT SWITCHER)
      ==================================================================== */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8 lg:pt-28">
        <AnimatedContent distance={28} duration={0.65} threshold={0.08}>
          <div className="mb-10 max-w-2xl space-y-2.5">
            <p className="font-mono-num text-[11px] font-semibold tracking-[0.14em] text-[var(--accent-amber)] uppercase">
              Stakeholder Pathways
            </p>
            <h2 className="text-3xl font-semibold tracking-[-0.03em] leading-[1.08] sm:text-4xl lg:text-[2.65rem]">
              Different Ambitions. One Connected Ecosystem.
            </h2>
            <p className="text-sm text-[var(--ink-secondary)] sm:text-base">
              Select who you represent to inspect the exact InteractUp programs, chapters, and entry
              points built for you.
            </p>
          </div>

          <div className="grid overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)] lg:grid-cols-12">
            {/* Left Selector Rail */}
            <div
              role="tablist"
              aria-label="Select your InteractUp ambition pathway"
              className="divide-y divide-[var(--border-subtle)] border-b border-[var(--border-subtle)] bg-[var(--bg-well)] lg:col-span-5 lg:border-r lg:border-b-0"
            >
              {AUDIENCE_PATHWAYS.map((pathway, idx) => {
                const active = pathway.id === selectedAudience;
                return (
                  <button
                    key={pathway.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedAudience(pathway.id)}
                    className={`flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-5 text-left transition-colors sm:px-6 ${
                      active
                        ? 'bg-[var(--bg-surface)]'
                        : 'hover:bg-[var(--bg-surface)]/55'
                    }`}
                  >
                    <div className="space-y-1">
                      <span
                        className={`font-mono-num text-[11px] font-semibold uppercase ${
                          active ? 'text-[var(--accent-cyan)]' : 'text-[var(--ink-muted)]'
                        }`}
                      >
                        0{idx + 1} · Audience
                      </span>
                      <p
                        className={`text-base font-semibold sm:text-lg ${
                          active ? 'text-[var(--ink-primary)]' : 'text-[var(--ink-secondary)]'
                        }`}
                      >
                        {pathway.label}
                      </p>
                    </div>
                    <span
                      className={`h-2.5 w-2.5 shrink-0 rounded-full transition-colors ${
                        active ? 'bg-[var(--accent-primary)]' : 'bg-[var(--border-subtle)]'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Active Pathway Spotlight */}
            <div
              role="tabpanel"
              aria-label={activePathway.label}
              className="relative flex flex-col justify-between overflow-hidden p-6 sm:p-10 lg:col-span-7"
            >
              <div className="pointer-events-none absolute inset-0 opacity-55 dark:opacity-28">
                <Aurora
                  colorStops={['#456BFF', '#8055FF', '#32D6E9']}
                  amplitude={0.85}
                  blend={isLight ? 0.65 : 0.5}
                  brightness={isLight ? 1.25 : 1}
                  speed={0.4}
                  lightMode={isLight}
                />
              </div>

              <div className="relative z-10 space-y-5">
                <p className="font-mono-num text-[11px] font-semibold tracking-wider text-[var(--accent-cyan)] uppercase">
                  For {activePathway.label}
                </p>
                <h3 className="text-2xl font-semibold tracking-tight leading-snug text-[var(--ink-primary)] sm:text-3xl">
                  {activePathway.headline}
                </h3>
                <p className="max-w-xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                  {activePathway.summary}
                </p>

                <ul className="space-y-2.5 border-t border-[var(--border-subtle)] pt-5">
                  {activePathway.keyHighlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-sm text-[var(--ink-primary)]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-cyan)]" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative z-10 mt-8 flex flex-wrap items-center gap-3.5 border-t border-[var(--border-subtle)] pt-6">
                <Button
                  to={activePathway.primaryRoute}
                  variant="primary"
                  size="md"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                >
                  {activePathway.primaryCtaLabel}
                </Button>
                <Button
                  href={activePathway.secondaryUrl}
                  variant="outline"
                  size="md"
                  rightIcon={<ArrowUpRight className="h-4 w-4" />}
                >
                  {activePathway.secondaryCtaLabel}
                </Button>
              </div>
            </div>
          </div>
        </AnimatedContent>
      </section>

      {/* ====================================================================
          7. EVENTS SCHEDULE & PARTNER / GOVERNANCE LEDGER
      ==================================================================== */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8 lg:pt-28">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Chronological Events Calendar Feed */}
          <div className="space-y-6 lg:col-span-7">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-1.5">
                <p className="font-mono-num text-[11px] font-semibold tracking-[0.14em] text-[var(--accent-cyan)] uppercase">
                  Events &amp; Showcases
                </p>
                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  Live stages &amp; chapter calendar
                </h2>
              </div>
              <Button to="/events" variant="ghost" size="sm" rightIcon={<ArrowRight className="h-4 w-4" />}>
                All Events
              </Button>
            </div>

            <div className="border-y border-[var(--border-subtle)] divide-y divide-[var(--border-subtle)]">
              {featuredEvents.map((evt) => (
                <div
                  key={evt.id}
                  className="flex flex-col justify-between gap-4 py-5 sm:flex-row sm:items-start"
                >
                  <div className="w-36 shrink-0 space-y-1 font-mono-num text-xs">
                    <p
                      className={
                        evt.isUpcoming
                          ? 'font-semibold text-[var(--accent-cyan)]'
                          : 'font-medium text-[var(--ink-secondary)]'
                      }
                    >
                      {evt.dateLabel}
                    </p>
                    <p className="text-[11px] text-[var(--ink-muted)]">{evt.city}</p>
                  </div>

                  <div className="flex-1 space-y-1.5">
                    <h3 className="text-base font-semibold text-[var(--ink-primary)] sm:text-lg">
                      {evt.title}
                    </h3>
                    <p className="text-sm text-[var(--ink-secondary)]">{evt.summary}</p>
                    <p className="font-mono-num text-[11px] text-[var(--ink-muted)]">
                      Host: {evt.speakerOrHost}
                    </p>
                  </div>

                  <a
                    href={evt.actionUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 self-start font-mono-num text-xs font-semibold text-[var(--accent-primary)] hover:underline dark:text-[#32D6E9]"
                  >
                    <span>{evt.actionLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Partner Lineage & NGO Governance */}
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-1.5">
              <p className="font-mono-num text-[11px] font-semibold tracking-[0.14em] text-[var(--accent-violet)] uppercase">
                Partners &amp; Governance
              </p>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Bridges built on real operators.
              </h2>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
              <div className="divide-y divide-[var(--border-subtle)]">
                {[
                  { name: 'Blueprint Syndicate Partners', role: 'Startup Pitch Channel' },
                  { name: 'Bain & Company (VP)', role: 'Leader Talk Speaker Lineage' },
                  { name: 'Paytm (VP)', role: 'Leader Talk Speaker Lineage' },
                  { name: 'Volvo India (HR Lead)', role: 'Leader Talk Speaker Lineage' },
                ].map((org) => (
                  <div
                    key={org.name}
                    className="flex items-center justify-between gap-4 px-5 py-3.5"
                  >
                    <span className="text-sm font-semibold text-[var(--ink-primary)]">
                      {org.name}
                    </span>
                    <span className="font-mono-num text-[11px] text-[var(--ink-muted)] text-right">
                      {org.role}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-4 border-t border-[var(--border-subtle)] bg-[var(--bg-well)] p-5">
                <p className="text-xs leading-relaxed text-[var(--ink-secondary)]">
                  <strong className="text-[var(--ink-primary)]">NGO Governance:</strong> Led by the
                  2026–2027 National Core Committee (President Megha + 8 Core Members), keeping every
                  core student fluency and circle initiative 100% free.
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <Button
                    to="/partners"
                    variant="secondary"
                    size="sm"
                    leftIcon={<Handshake className="h-3.5 w-3.5" />}
                  >
                    Partner With Us
                  </Button>
                  <Button
                    to="/impact"
                    variant="ghost"
                    size="sm"
                    rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                  >
                    View Committee &amp; Impact
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          8. EDITORIAL CLOSING CTA + OFFICIAL BRAND SEAL
      ==================================================================== */}
      <section
        id="contact"
        className="mt-20 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 lg:mt-28"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-12 lg:px-8 lg:py-20">
          <div className="space-y-5 md:col-span-8">
            <p className="font-mono-num text-[11px] font-semibold tracking-[0.14em] text-[var(--accent-cyan)] uppercase">
              Open Community · Nationwide
            </p>
            <h2 className="text-3xl font-bold tracking-[-0.03em] leading-[1.06] text-[var(--ink-primary)] sm:text-5xl">
              Your Next Chapter Starts Here.
            </h2>
            <p className="max-w-2xl text-base text-[var(--ink-secondary)] sm:text-lg">
              Join 5,000+ students, founders, and campus leaders building real communication skill,
              ventures, and community momentum across India.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button
                href={OFFICIAL_LINKS.whatsappCommunity}
                variant="primary"
                size="lg"
                rightIcon={<ArrowUpRight className="h-4.5 w-4.5" />}
              >
                Join InteractUp
              </Button>
              <Button
                href={OFFICIAL_LINKS.partnershipWhatsApp}
                variant="secondary"
                size="lg"
                leftIcon={<MessageCircle className="h-4.5 w-4.5 text-[var(--accent-cyan)]" />}
              >
                Partner With Us
              </Button>
              <Button
                to="/campus"
                variant="outline"
                size="lg"
                leftIcon={<Building2 className="h-4.5 w-4.5" />}
              >
                Campus Immersion
              </Button>
            </div>
          </div>

          <div className="flex flex-col items-start gap-3 md:col-span-4 md:items-end">
            <GlareHover
              background="transparent"
              borderRadius="24px"
              borderColor="transparent"
              glareColor={isLight ? '#3659F5' : '#32D6E9'}
              glareOpacity={isLight ? 0.28 : 0.2}
              blendMode={isLight ? 'normal' : 'screen'}
              variant="streak"
              rimGlint
            >
              <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)]">
                <InteractUpLogo variant="full" className="h-36 w-40 sm:h-40 sm:w-44" />
              </div>
            </GlareHover>
            <Link
              to="/partners"
              className="inline-flex items-center gap-1.5 font-mono-num text-[11px] text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
            >
              <Rocket className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
              <span>Blueprint Syndicate &amp; Partnerships</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
