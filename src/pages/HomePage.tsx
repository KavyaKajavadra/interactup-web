import { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Building2,
  Calendar,
  Compass,
  Flame,
  Globe2,
  Handshake,
  Lightbulb,
  MessageCircle,
  Mic,
  Network,
  Rocket,
  Search,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react';
import Aurora from '@/components/reactbits/Aurora';
import Orb from '@/components/reactbits/Orb';
import Particles from '@/components/reactbits/Particles';
import BlurText from '@/components/reactbits/BlurText';
import GradientText from '@/components/reactbits/GradientText';
import CountUp from '@/components/reactbits/CountUp';
import AnimatedContent from '@/components/reactbits/AnimatedContent';
import SpotlightCard from '@/components/reactbits/SpotlightCard';
import BorderGlow from '@/components/reactbits/BorderGlow';
import { Badge, Button, Card, Input, SectionHeader, Tabs, type TabOption } from '@/components/ui';
import { FEATURED_SHOWCASES, OFFICIAL_LINKS } from '@/data/ecosystem';
import { INITIATIVES } from '@/data/initiatives';
import { IndiaNetworkMap } from '@/components/home/IndiaNetworkMap';
import { EcosystemAtlas } from '@/components/home/EcosystemAtlas';
import type { InitiativeCategory, RoutePath } from '@/types';

const ECOSYSTEM_PILLARS: {
  id: string;
  title: string;
  desc: string;
  icon: typeof Users;
  route: RoutePath;
  tag: string;
}[] = [
  {
    id: 'leadership',
    title: 'Leadership & Development',
    desc: 'National Core Committee governance (2026–2027), executive alum guild, and NGO leadership tracks.',
    icon: Award,
    route: '/impact',
    tag: 'Governance',
  },
  {
    id: 'entrepreneurship',
    title: 'Entrepreneurship',
    desc: 'Startup Launchpad for MVP validation, co-founder matchmaking, and Blueprint Syndicate pitch decks.',
    icon: Rocket,
    route: '/partners',
    tag: 'Ventures',
  },
  {
    id: 'innovation',
    title: 'Innovation',
    desc: '10 Mind Games experiential arenas—Build Under Pressure, The Market Pulse, and Digital & Tech Sprint.',
    icon: Lightbulb,
    route: '/campus',
    tag: 'Simulations',
  },
  {
    id: 'networking',
    title: 'Networking',
    desc: 'Connect Circle mixers, Bengaluru city chapter meetups, and MBA / Non-MBA Professionals tracks.',
    icon: Network,
    route: '/opportunities',
    tag: 'Peer Circles',
  },
  {
    id: 'competitions',
    title: 'Competitions',
    desc: 'Impromptu Debates, Soft Skills Casing Challenges, Mock Press, and JAM 2.0 speaking clashes.',
    icon: Trophy,
    route: '/events',
    tag: 'Live Arena',
  },
  {
    id: 'summits',
    title: 'Youth Summits & Immersion',
    desc: 'New Delhi University Immersion cohorts (2–7+ days) uniting institutional learning and exposure.',
    icon: Globe2,
    route: '/campus',
    tag: 'Institutional',
  },
  {
    id: 'community',
    title: 'Community Initiatives',
    desc: 'Invite-only 6–7 peer Mind Nutrients pods and Weirdo Theatre Collective for creative expression.',
    icon: Users,
    route: '/opportunities',
    tag: 'Culture',
  },
  {
    id: 'skills',
    title: 'Learning & Skill Development',
    desc: "30-Second Speaker Booth, Mrs. Shukla's Mon/Wed Fluency Chapters, and Bronze 2 → Gold 1 Streak Ladder.",
    icon: BookOpen,
    route: '/passport',
    tag: 'Skill Lab',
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

const UPGRADED_EXPERIENCES: {
  title: string;
  desc: string;
  route: RoutePath;
  badge: string;
  icon: typeof Mic;
}[] = [
  {
    title: '30-Second Speaker Booth',
    desc: 'Real microphone waveform & speech pace diagnostics with timed practice fallback.',
    route: '/passport',
    badge: 'Live Lab',
    icon: Mic,
  },
  {
    title: 'Interactive Streak Simulator',
    desc: 'Track Bronze 2 → Gold 1 progression & generate LinkedIn proof-of-work posts.',
    route: '/passport',
    badge: 'Portfolio',
    icon: Flame,
  },
  {
    title: 'Find Your Circle',
    desc: '3-step smart matchmaker pairing students with verified peer initiatives.',
    route: '/opportunities',
    badge: 'Matchmaker',
    icon: Compass,
  },
  {
    title: 'Startup Launchpad',
    desc: 'MVP testing, co-founder discovery & Blueprint Syndicate pitch submissions.',
    route: '/partners',
    badge: 'Ventures',
    icon: Rocket,
  },
  {
    title: 'Community Live Archive',
    desc: 'Leader Talks, Mock Press, JAM 2.0 clashes & active city chapter updates.',
    route: '/events',
    badge: 'Events',
    icon: Calendar,
  },
  {
    title: 'National Impact & Committee',
    desc: 'Verified reach metrics, 2026–2027 Core Committee directory & NGO privileges.',
    route: '/impact',
    badge: 'Governance',
    icon: Award,
  },
];

const VERIFIED_COUNTERS = [
  { to: 5000, suffix: '+', label: 'Active Student Builders', detail: 'Learning & growing together' },
  { to: 14, suffix: '+', label: 'Active Initiatives', detail: '100% free core programs' },
  { to: 45, suffix: '+', label: 'Chapters Nationally', detail: 'Campus & city ecosystems' },
  { to: 120, suffix: '+', label: 'Live Showcases', detail: 'Debates, talks & sprints' },
  { to: 15000, suffix: '+', label: 'Peer Connections', detail: 'Organic collaborations' },
  { to: 98, suffix: '%', label: 'Anxiety Reduction', detail: 'Reported confidence gain' },
];

export function HomePage() {
  const [oppFilter, setOppFilter] = useState<OppFilter>('all');
  const [oppQuery, setOppQuery] = useState('');

  const filteredInitiatives = useMemo(() => {
    const q = oppQuery.trim().toLowerCase();
    return INITIATIVES.filter((item) => {
      const matchesCat = oppFilter === 'all' || item.category === oppFilter;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.tagline.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    }).slice(0, 6);
  }, [oppFilter, oppQuery]);

  const featuredEvents = useMemo(() => FEATURED_SHOWCASES, []);

  return (
    <div className="bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      {/* ====================================================================
          1. CINEMATIC HERO SECTION
      ==================================================================== */}
      <section className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-between overflow-hidden border-b border-[var(--border-subtle)] bg-[#080B16] text-[#F5F7FF]">
        {/* Interactive React Bits Particle Network */}
        <div className="pointer-events-none absolute inset-0 opacity-75">
          <Particles
            particleCount={95}
            particleSpread={9}
            speed={0.14}
            particleColors={['#456BFF', '#8055FF', '#32D6E9', '#F5F7FF']}
            moveParticlesOnHover
            particleHoverFactor={1.1}
            alphaParticles
            particleBaseSize={95}
            connections
            connectionDistance={125}
            hoverEffect="parallax"
          />
        </div>

        {/* Soft Ambient Gradient Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-36 left-1/4 h-[420px] w-[520px] rounded-full bg-[#456BFF]/20 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-1/6 h-[380px] w-[480px] rounded-full bg-[#8055FF]/20 blur-[130px]"
        />

        <div className="relative z-10 mx-auto my-auto grid w-full max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8 lg:py-20">
          {/* Editorial Copy Column */}
          <div className="space-y-6 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge tone="emerald" pulse>
                Registered National Youth NGO
              </Badge>
              <span className="font-mono-num text-xs tracking-wider text-[#32D6E9] uppercase">
                Beyond Connections. Into Possibilities.
              </span>
            </div>

            <h1 className="text-4xl font-bold tracking-[-0.035em] leading-[1.03] text-[#F5F7FF] sm:text-6xl lg:text-[4.25rem]">
              <BlurText
                text="A Generation That Doesn't Wait"
                animateBy="words"
                direction="bottom"
                delay={55}
                stepDuration={0.32}
                trigger="load"
                className="text-[#F5F7FF]"
              />
              <GradientText
                colors={['#456BFF', '#8055FF', '#32D6E9', '#456BFF']}
                animationSpeed={6}
                className="mt-1 inline-block font-bold"
              >
                for Change.
              </GradientText>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#A3AAC0] sm:text-lg">
              Connecting ambitious minds with opportunities, experiences and people shaping tomorrow.
              InteractUp unites students, colleges, companies, and innovators in one national youth ecosystem.
            </p>

            <p className="inline-flex items-center gap-2 rounded-full border border-[#456BFF]/30 bg-[#0D1222]/85 px-4 py-1.5 font-mono-num text-xs font-medium text-[#F5F7FF]">
              <Sparkles className="h-3.5 w-3.5 text-[#32D6E9]" />
              Connect. Innovate. Lead. Create Impact.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Button
                href="#india-map"
                target="_self"
                variant="primary"
                size="lg"
                rightIcon={<ArrowRight className="h-4.5 w-4.5" />}
              >
                Explore InteractUp
              </Button>
              <Button
                to="/opportunities"
                variant="secondary"
                size="lg"
                rightIcon={<ArrowUpRight className="h-4.5 w-4.5" />}
                className="bg-[#0D1222] text-[#F5F7FF] border border-[#456BFF]/35"
              >
                Become a Member
              </Button>
            </div>
          </div>

          {/* Interactive 3D Visual Experience (React Bits Orb) */}
          <div className="relative flex flex-col items-center justify-center lg:col-span-5">
            <div className="relative h-[300px] w-[300px] sm:h-[390px] sm:w-[390px]">
              <Orb
                colors={['#456BFF', '#8055FF', '#32D6E9']}
                backgroundColor="#080B16"
                size={1.08}
                glow={0.95}
                wobble={0.32}
                highlight={0.75}
                hoverIntensity={0.45}
                followCursor
                clickPulse
                className="h-full w-full"
              />
              {/* Subtle Overlaid Youth Ecosystem Telemetry Ring */}
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="rounded-full border border-white/15 bg-[#080B16]/75 px-3 py-1 font-mono-num text-[10px] tracking-widest text-[#32D6E9] uppercase backdrop-blur-md">
                  National Youth Network
                </span>
                <p className="mt-2 font-[var(--font-display)] text-2xl font-bold text-[#F5F7FF] sm:text-3xl">
                  5,000+ Builders
                </p>
                <p className="mt-0.5 font-mono-num text-xs text-[#A3AAC0]">
                  14+ Initiatives · 45+ Chapters
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="relative z-10 flex justify-center pb-6">
          <a
            href="#india-map"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0D1222]/75 px-4 py-1.5 font-mono-num text-[11px] text-[#A3AAC0] transition-colors hover:border-[#456BFF]/50 hover:text-[#F5F7FF]"
          >
            <span>Scroll to explore the ecosystem</span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#32D6E9]" />
          </a>
        </div>
      </section>

      {/* ====================================================================
          2. NATIONAL PRESENCE — INTERACTIVE INDIA MAP
      ==================================================================== */}
      <section
        id="india-map"
        className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8 lg:pt-28"
      >
        <AnimatedContent distance={32} duration={0.7} threshold={0.12}>
          <SectionHeader
            eyebrow="National Presence"
            eyebrowTone="emerald"
            title="One Nation. Countless Possibilities."
            description="Verified InteractUp hubs in New Delhi and Bengaluru alongside illustrative network nodes representing our growing 45+ chapter footprint."
            className="mb-10"
          />
          <IndiaNetworkMap />
        </AnimatedContent>
      </section>

      {/* ====================================================================
          3. INTERACTUP ECOSYSTEM (8 PILLARS + TOPOLOGY ATLAS)
      ==================================================================== */}
      <section
        id="ecosystem"
        className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8 lg:pt-28"
      >
        <AnimatedContent distance={32} duration={0.7} threshold={0.1}>
          <SectionHeader
            eyebrow="InteractUp Ecosystem"
            title="More Than an Organization. An Entire Ecosystem."
            description="Eight interconnected pillars turning student ambition into real leadership, ventures, communication mastery, and civic impact."
            action={
              <Button to="/opportunities" variant="secondary" rightIcon={<ArrowRight className="h-4 w-4" />}>
                Find Your Circle
              </Button>
            }
            className="mb-10"
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ECOSYSTEM_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <SpotlightCard
                  key={pillar.id}
                  spotlightColor="#456BFF"
                  borderGlow={0.75}
                  className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[#0D1222] p-5 text-[#F5F7FF] transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#456BFF]/15 text-[#32D6E9] border border-[#456BFF]/25">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono-num text-[10px] font-medium tracking-wider text-[#8055FF] uppercase">
                        {pillar.tag}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-[#F5F7FF]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#A3AAC0]">
                      {pillar.desc}
                    </p>
                  </div>
                  <div className="mt-5 border-t border-white/[0.07] pt-3">
                    <Button
                      to={pillar.route}
                      variant="ghost"
                      size="sm"
                      rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                      className="px-0 text-[#32D6E9] hover:bg-transparent hover:text-[#F5F7FF]"
                    >
                      Explore track
                    </Button>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>

          <div className="mt-10">
            <EcosystemAtlas />
          </div>
        </AnimatedContent>
      </section>

      {/* ====================================================================
          4. OPPORTUNITY DISCOVERY EXPERIENCE
      ==================================================================== */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8 lg:pt-28">
        <AnimatedContent distance={32} duration={0.7} threshold={0.1}>
          <SectionHeader
            eyebrow="Opportunity Discovery"
            eyebrowTone="indigo"
            title="Find Your Next Opportunity."
            description="Search and filter verified InteractUp programs across communication, competitions, startups, wellness, and campus immersion—all 100% free for student builders."
            action={
              <Button to="/opportunities" variant="primary" rightIcon={<ArrowRight className="h-4 w-4" />}>
                Full Hub & Circle Finder
              </Button>
            }
            className="mb-8"
          />

          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <Tabs
              items={OPP_TABS}
              value={oppFilter}
              onChange={setOppFilter}
              ariaLabel="Filter opportunities by category"
            />
            <div className="w-full lg:w-72">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[var(--ink-muted)]" />
                <Input
                  label="Search opportunities"
                  name="home-opp-search"
                  placeholder="Search debates, fluency, MVP..."
                  value={oppQuery}
                  onChange={(e) => setOppQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </div>

          {filteredInitiatives.length === 0 ? (
            <Card padding="lg" className="text-center">
              <p className="text-sm text-[var(--ink-secondary)]">
                No verified opportunities matched &ldquo;{oppQuery}&rdquo;. Try clearing your filter.
              </p>
            </Card>
          ) : (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredInitiatives.map((item) => (
                <Card key={item.id} interactive spotlight className="flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <Badge tone={item.format === 'Institutional' ? 'amber' : 'emerald'}>
                        {item.format}
                      </Badge>
                      <span className="font-mono-num text-[11px] text-[var(--ink-muted)]">
                        {item.cadence}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold leading-snug">{item.title}</h3>
                    <p className="text-sm text-[var(--ink-secondary)]">{item.description}</p>
                  </div>
                  <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
                    <Button
                      to={item.recommendedRoute}
                      variant="ghost"
                      size="sm"
                      rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                      className="px-0"
                    >
                      View Details
                    </Button>
                    <Button
                      href={item.externalUrl}
                      variant="secondary"
                      size="sm"
                      rightIcon={<ArrowUpRight className="h-3.5 w-3.5" />}
                    >
                      {item.ctaLabel}
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </AnimatedContent>
      </section>

      {/* ====================================================================
          5. PRESERVED & UPGRADED SIGNATURE EXPERIENCES
      ==================================================================== */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8 lg:pt-28">
        <AnimatedContent distance={32} duration={0.7} threshold={0.1}>
          <SectionHeader
            eyebrow="Interactive Experiences"
            eyebrowTone="emerald"
            title="Signature labs, upgraded for real-world use"
            description="Every flagship InteractUp interactive tool—redesigned, accessible, and integrated into one unified journey."
            className="mb-10"
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {UPGRADED_EXPERIENCES.map((exp) => {
              const Icon = exp.icon;
              return (
                <BorderGlow
                  key={exp.title}
                  colors={['#456BFF', '#8055FF', '#32D6E9']}
                  backgroundColor="#0D1222"
                  borderRadius={16}
                  className="p-5 text-[#F5F7FF]"
                >
                  <div className="flex h-full flex-col justify-between space-y-4">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#456BFF]/20 text-[#32D6E9]">
                          <Icon className="h-4.5 w-4.5" />
                        </span>
                        <Badge tone="indigo">{exp.badge}</Badge>
                      </div>
                      <h3 className="text-lg font-semibold text-[#F5F7FF]">
                        {exp.title}
                      </h3>
                      <p className="text-sm text-[#A3AAC0]">{exp.desc}</p>
                    </div>
                    <Button
                      to={exp.route}
                      variant="secondary"
                      size="sm"
                      rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                      className="self-start"
                    >
                      Open Experience
                    </Button>
                  </div>
                </BorderGlow>
              );
            })}
          </div>
        </AnimatedContent>
      </section>

      {/* ====================================================================
          6. IMPACT & ACHIEVEMENTS ("Turning Ambition Into Action.")
      ==================================================================== */}
      <section className="relative mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8 lg:pt-28">
        <div className="relative overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[#080B16] p-6 text-[#F5F7FF] shadow-[var(--shadow-specular)] sm:p-10 lg:p-12">
          <div className="pointer-events-none absolute inset-0 opacity-35">
            <Aurora
              colorStops={['#456BFF', '#8055FF', '#32D6E9']}
              amplitude={0.85}
              blend={0.55}
              speed={0.4}
            />
          </div>

          <div className="relative z-10">
            <SectionHeader
              eyebrow="Impact & Achievements"
              eyebrowTone="emerald"
              title="Turning Ambition Into Action."
              description="Verified community metrics reported across InteractUp's national youth network and showcases."
              action={
                <Button to="/impact" variant="primary" rightIcon={<ArrowRight className="h-4 w-4" />}>
                  Full Impact & Committee
                </Button>
              }
              className="mb-10"
            />

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {VERIFIED_COUNTERS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/10 bg-[#0D1222]/85 p-5 backdrop-blur-md"
                >
                  <div className="font-mono-num text-3xl font-bold text-[#F5F7FF] sm:text-4xl">
                    <CountUp
                      to={stat.to}
                      separator=","
                      suffix={stat.suffix}
                      duration={1.8}
                      easing="expo"
                    />
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-[#32D6E9]">
                    {stat.label}
                  </p>
                  <p className="mt-0.5 text-xs text-[#A3AAC0]">{stat.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          7. EVENTS & EXPERIENCES PREVIEW
      ==================================================================== */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8 lg:pt-28">
        <AnimatedContent distance={32} duration={0.7} threshold={0.1}>
          <SectionHeader
            eyebrow="Events & Experiences"
            title="Live stages, city chapters, and operator talks"
            description="From weekly fluency chapters and Bengaluru meetups to Mock Press debates and executive Leader Talks."
            action={
              <Button to="/events" variant="secondary" rightIcon={<ArrowRight className="h-4 w-4" />}>
                Open Events Explorer
              </Button>
            }
            className="mb-10"
          />

          <div className="grid gap-5 md:grid-cols-2">
            {featuredEvents.map((evt) => (
              <Card key={evt.id} interactive spotlight className="flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge tone={evt.isUpcoming ? 'emerald' : 'indigo'}>
                      {evt.dateLabel}
                    </Badge>
                    <span className="font-mono-num text-xs text-[var(--ink-muted)]">
                      {evt.city}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold">{evt.title}</h3>
                  <p className="text-sm text-[var(--ink-secondary)]">{evt.summary}</p>
                </div>
                <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-3.5">
                  <span className="text-xs font-medium text-[var(--ink-muted)]">
                    Host: {evt.speakerOrHost}
                  </span>
                  <Button
                    href={evt.actionUrl}
                    variant="ghost"
                    size="sm"
                    rightIcon={<ArrowUpRight className="h-3.5 w-3.5" />}
                  >
                    {evt.actionLabel}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </AnimatedContent>
      </section>

      {/* ====================================================================
          8. FOUR ENGAGEMENT PATHWAYS ("Different Ambitions. One Connected Ecosystem.")
      ==================================================================== */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8 lg:pt-28">
        <AnimatedContent distance={32} duration={0.7} threshold={0.1}>
          <SectionHeader
            eyebrow="Stakeholder Pathways"
            eyebrowTone="amber"
            title="Different Ambitions. One Connected Ecosystem."
            description="Dedicated journeys built for students, colleges, corporate partners, and youth communities."
            align="center"
            className="mb-12"
          />

          <div className="grid gap-5 md:grid-cols-2">
            <Card framed spotlight padding="lg" className="flex flex-col justify-between space-y-6">
              <div className="space-y-2.5">
                <span className="font-mono-num text-xs font-semibold text-[#456BFF] uppercase">
                  A · For Students
                </span>
                <h3 className="text-2xl font-semibold">Build confidence & verifiable skills</h3>
                <p className="text-sm text-[var(--ink-secondary)]">
                  Discover opportunities, participate in competitions, develop leadership skills and connect with communities.
                </p>
              </div>
              <Button to="/opportunities" variant="primary" rightIcon={<ArrowRight className="h-4 w-4" />} className="self-start">
                Explore Opportunities
              </Button>
            </Card>

            <Card framed spotlight padding="lg" className="flex flex-col justify-between space-y-6">
              <div className="space-y-2.5">
                <span className="font-mono-num text-xs font-semibold text-[#32D6E9] uppercase">
                  B · For Colleges
                </span>
                <h3 className="text-2xl font-semibold">Institutional immersion & chapters</h3>
                <p className="text-sm text-[var(--ink-secondary)]">
                  Explore collaborations, campus initiatives, student development programs and institutional partnerships.
                </p>
              </div>
              <Button to="/campus" variant="secondary" rightIcon={<ArrowRight className="h-4 w-4" />} className="self-start">
                Partner With Us
              </Button>
            </Card>

            <Card framed spotlight padding="lg" className="flex flex-col justify-between space-y-6">
              <div className="space-y-2.5">
                <span className="font-mono-num text-xs font-semibold text-[#8055FF] uppercase">
                  C · For Companies
                </span>
                <h3 className="text-2xl font-semibold">Sponsor challenges & mentor talent</h3>
                <p className="text-sm text-[var(--ink-secondary)]">
                  Explore sponsorship opportunities, brand collaborations, talent networks and strategic partnerships.
                </p>
              </div>
              <Button to="/partners" variant="secondary" rightIcon={<ArrowRight className="h-4 w-4" />} className="self-start">
                Collaborate With Us
              </Button>
            </Card>

            <Card framed spotlight padding="lg" className="flex flex-col justify-between space-y-6">
              <div className="space-y-2.5">
                <span className="font-mono-num text-xs font-semibold text-amber-400 uppercase">
                  D · For Communities
                </span>
                <h3 className="text-2xl font-semibold">Contribute, host & co-create</h3>
                <p className="text-sm text-[var(--ink-secondary)]">
                  Discover networking, events, initiatives and ways to contribute across local chapters and NGO leadership.
                </p>
              </div>
              <Button href={OFFICIAL_LINKS.whatsappCommunity} variant="emerald" rightIcon={<ArrowUpRight className="h-4 w-4" />} className="self-start">
                Join the Community
              </Button>
            </Card>
          </div>
        </AnimatedContent>
      </section>

      {/* ====================================================================
          9. PARTNERS & COMMUNITY STORYTELLING
      ==================================================================== */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8 lg:pt-28">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Partners & Speaker Lineage (No invented logos) */}
          <Card tone="obsidian" padding="lg" className="space-y-6 lg:col-span-7">
            <div className="space-y-2">
              <Badge tone="indigo">Partners & Speaker Organizations</Badge>
              <h3 className="text-2xl font-semibold text-[#F5F7FF] sm:text-3xl">
                Building Bridges Between Ideas and Opportunities.
              </h3>
              <p className="text-sm text-[#A3AAC0]">
                Backed by Blueprint Syndicate venture pitch submissions and past Leader Talk sessions
                featuring operators from recognized global & Indian enterprises.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { name: 'Blueprint Syndicate Partners', note: 'Verified Startup Pitch Channel' },
                { name: 'Bain & Company (VP)', note: 'Featured Leader Talk Guest' },
                { name: 'Paytm (VP)', note: 'Featured Leader Talk Guest' },
                { name: 'Volvo India (HR Lead)', note: 'Featured Leader Talk Guest' },
              ].map((org) => (
                <div
                  key={org.name}
                  className="rounded-xl border border-white/10 bg-[#080B16]/75 px-4 py-3"
                >
                  <p className="text-sm font-semibold text-[#F5F7FF]">{org.name}</p>
                  <p className="font-mono-num text-[11px] text-[#32D6E9]">{org.note}</p>
                </div>
              ))}
            </div>

            <Button to="/partners" variant="primary" rightIcon={<Handshake className="h-4 w-4" />}>
              Partner With Us
            </Button>
          </Card>

          {/* Honest Editorial Community Narrative (Zero fabricated testimonials) */}
          <Card padding="lg" className="flex flex-col justify-between space-y-6 lg:col-span-5">
            <div className="space-y-3">
              <Badge tone="emerald">Editorial Community Story</Badge>
              <h3 className="text-2xl font-semibold">
                Why 5,000+ builders show up every week
              </h3>
              <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                InteractUp began with a simple belief: students don&rsquo;t need another passive
                lecture—they need a fearless practice stage. Through 100% free Mon/Wed Fluency Chapters,
                intimate 6–7 peer Mind Nutrients circles, theatre workshops, and live showcases,
                members build confidence through real action.
              </p>
            </div>
            <div className="space-y-2 border-t border-[var(--border-subtle)] pt-4 text-xs text-[var(--ink-muted)]">
              <p>
                <strong className="text-[var(--ink-primary)]">Governance:</strong> Led by the 2026–2027 National Core Committee (President Megha + 8 Core Members).
              </p>
              <Button to="/impact" variant="ghost" size="sm" rightIcon={<ArrowRight className="h-3.5 w-3.5" />} className="px-0">
                Read Impact & Governance
              </Button>
            </div>
          </Card>
        </div>
      </section>

      {/* ====================================================================
          10. FINAL CONTACT & CLOSING CTA
      ==================================================================== */}
      <section
        id="contact"
        className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
      >
        <BorderGlow
          colors={['#456BFF', '#8055FF', '#32D6E9']}
          backgroundColor="#0D1222"
          borderRadius={24}
          className="overflow-hidden p-8 text-center text-[#F5F7FF] sm:p-14"
        >
          <div className="mx-auto max-w-2xl space-y-6">
            <Badge tone="emerald" pulse>
              Open Community · Nationwide
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight text-[#F5F7FF] sm:text-5xl">
              Your Next Chapter Starts Here.
            </h2>
            <p className="text-base text-[#A3AAC0] sm:text-lg">
              Join a community of ambitious individuals creating opportunities, building connections
              and shaping the future.
            </p>
            <div className="flex flex-wrap justify-center gap-3.5 pt-2">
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
                leftIcon={<MessageCircle className="h-4.5 w-4.5 text-[#32D6E9]" />}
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
        </BorderGlow>
      </section>
    </div>
  );
}
