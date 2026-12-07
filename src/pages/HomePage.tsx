import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Building2,
  CheckCircle2,
  Compass,
  Mic,
  Rocket,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  AUDIENCE_PATHWAYS,
  OFFICIAL_LINKS,
  VERIFIED_LEADER_MENTIONS,
  VERIFIED_SCALE_METRICS,
} from '@/data/ecosystem';
import type { AudienceId } from '@/types';
import {
  Badge,
  Button,
  Card,
  SectionHeader,
  StatTile,
  Tabs,
  type TabOption,
} from '@/components/ui';
import { EcosystemAtlas } from '@/components/home/EcosystemAtlas';

const AUDIENCE_TABS: TabOption<AudienceId>[] = [
  { id: 'students', label: 'Students & Pros' },
  { id: 'colleges', label: 'Colleges' },
  { id: 'brands', label: 'Brands & Partners' },
  { id: 'communities', label: 'Communities & Founders' },
];

export function HomePage() {
  const [activeAudience, setActiveAudience] = useState<AudienceId>('students');

  const selectedPathway =
    AUDIENCE_PATHWAYS.find((p) => p.id === activeAudience) ?? AUDIENCE_PATHWAYS[0];

  return (
    <div className="pb-20">
      {/* ====================================================================
          1. HERO & AUDIENCE PATHWAY SWITCHER
      ==================================================================== */}
      <section className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-gradient-to-b from-indigo-500/8 via-transparent to-transparent"
          aria-hidden="true"
        />
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Copy */}
            <div className="space-y-6 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <Badge tone="indigo" pulse>
                  14+ Active Initiatives
                </Badge>
                <Badge tone="emerald">100% Free for Student Builders</Badge>
              </div>

              <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
                A digital ecosystem turning student potential into{' '}
                <span className="text-[var(--accent-primary)]">
                  verifiable momentum.
                </span>
              </h1>

              <p className="max-w-2xl text-base text-[var(--ink-secondary)] sm:text-lg">
                InteractUp connects <strong className="text-[var(--ink-primary)]">5,000+ builders</strong>,{' '}
                <strong className="text-[var(--ink-primary)]">45+ chapters</strong>, universities,
                industry leaders, and startups—combining communication labs, peer circles,
                and experiential New Delhi immersion under one unified platform.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button
                  to="/opportunities"
                  variant="primary"
                  size="lg"
                  rightIcon={<ArrowRight className="h-4.5 w-4.5" />}
                >
                  Find Your Circle
                </Button>
                <Button
                  to="/passport"
                  variant="outline"
                  size="lg"
                  leftIcon={<Mic className="h-4.5 w-4.5 text-[var(--accent-primary)]" />}
                >
                  Try 30s Speaker Booth
                </Button>
                <Button
                  href={OFFICIAL_LINKS.whatsappCommunity}
                  variant="ghost"
                  size="lg"
                  rightIcon={<ArrowUpRight className="h-4 w-4" />}
                >
                  Official WhatsApp
                </Button>
              </div>

              <p className="border-l-2 border-[var(--accent-primary)] pl-3.5 text-xs italic text-[var(--ink-muted)] sm:text-sm">
                &ldquo;You don&rsquo;t have to be great to start, but you have to start to be great.&rdquo;
              </p>
            </div>

            {/* Right Interactive Audience Router Card */}
            <div className="lg:col-span-5">
              <Card padding="lg" className="border-[var(--border-strong)]">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-num text-xs font-semibold tracking-wider text-[var(--ink-muted)] uppercase">
                      Select Your Pathway
                    </span>
                    <Sparkles className="h-4 w-4 text-[var(--accent-primary)]" />
                  </div>

                  <Tabs
                    items={AUDIENCE_TABS}
                    value={activeAudience}
                    onChange={setActiveAudience}
                    ariaLabel="Select target audience pathway"
                    className="w-full"
                  />

                  <motion.div
                    key={selectedPathway.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-4 pt-2"
                  >
                    <h2 className="text-xl font-bold leading-snug">
                      {selectedPathway.headline}
                    </h2>
                    <p className="text-sm text-[var(--ink-secondary)]">
                      {selectedPathway.summary}
                    </p>

                    <ul className="space-y-2 border-t border-[var(--border-subtle)] pt-3.5">
                      {selectedPathway.keyHighlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs font-medium text-[var(--ink-primary)] sm:text-sm"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-emerald)]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2.5 pt-2">
                      <Button
                        to={selectedPathway.primaryRoute}
                        variant="primary"
                        size="md"
                        rightIcon={<ArrowRight className="h-4 w-4" />}
                        className="flex-1"
                      >
                        {selectedPathway.primaryCtaLabel}
                      </Button>
                      <Button
                        href={selectedPathway.secondaryUrl}
                        variant="outline"
                        size="md"
                        rightIcon={<ArrowUpRight className="h-4 w-4" />}
                      >
                        {selectedPathway.secondaryCtaLabel}
                      </Button>
                    </div>
                  </motion.div>
                </div>
              </Card>
            </div>
          </div>

          {/* Verified Ecosystem Scale Strip */}
          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {VERIFIED_SCALE_METRICS.map((metric) => (
              <StatTile
                key={metric.id}
                value={metric.value}
                label={metric.label}
                detail={metric.detail}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          2. INTERACTIVE ECOSYSTEM ATLAS VISUALIZATION
      ==================================================================== */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8 lg:pt-20">
        <SectionHeader
          eyebrow="Ecosystem Architecture"
          title="One connected network, four stakeholder pathways"
          description="Explore how InteractUp links students, universities, brands, and founders to live speaking labs, Delhi immersion cohorts, and peer communities."
          className="mb-8"
        />
        <EcosystemAtlas />
      </section>

      {/* ====================================================================
          3. THREE PILLARS OF THE REDESIGNED PLATFORM
      ==================================================================== */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8 lg:pt-24">
        <SectionHeader
          eyebrow="Core Capabilities"
          eyebrowTone="emerald"
          title="Designed for action, not passive scrolling"
          description="Every route serves a concrete workflow—practice speaking, discover matched peer circles, budget an institutional immersion cohort, or pitch a venture."
          action={
            <Button
              to="/opportunities"
              variant="outline"
              size="md"
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              Browse All Initiatives
            </Button>
          }
          className="mb-10"
        />

        <div className="grid gap-6 md:grid-cols-3">
          <Card interactive className="flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
                <Mic className="h-5 w-5" />
              </span>
              <h3 className="text-xl font-bold">
                Communication & Streak Labs
              </h3>
              <p className="text-sm text-[var(--ink-secondary)]">
                Rehearse impromptu delivery in the 30-Second Speaker Booth, join
                Mrs. Shukla&rsquo;s Mon/Wed Fluency Chapters, and progress from Bronze 2 to Gold 1.
              </p>
            </div>
            <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
              <span className="font-mono-num text-xs text-[var(--ink-muted)]">
                /passport · /opportunities
              </span>
              <Button to="/passport" variant="ghost" size="sm" rightIcon={<ArrowRight className="h-3.5 w-3.5" />}>
                Open Lab
              </Button>
            </div>
          </Card>

          <Card interactive className="flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent-amber-soft)] text-[var(--accent-amber)]">
                <Building2 className="h-5 w-5" />
              </span>
              <h3 className="text-xl font-bold">
                Campus Connect & Immersion
              </h3>
              <p className="text-sm text-[var(--ink-secondary)]">
                Dedicated New Delhi University Immersion featuring 10 Mind Games arenas,
                modular 2–7+ day schedules, and an interactive Cohort Budget Estimator.
              </p>
            </div>
            <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
              <span className="font-mono-num text-xs text-[var(--ink-muted)]">
                /campus
              </span>
              <Button to="/campus" variant="ghost" size="sm" rightIcon={<ArrowRight className="h-3.5 w-3.5" />}>
                Explore Immersion
              </Button>
            </div>
          </Card>

          <Card interactive className="flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald)]">
                <Rocket className="h-5 w-5" />
              </span>
              <h3 className="text-xl font-bold">
                Startups, Brands & Governance
              </h3>
              <p className="text-sm text-[var(--ink-secondary)]">
                Partner on collaborative casing challenges, pitch through Blueprint Syndicate,
                or volunteer for the 2026–2027 National Core Committee.
              </p>
            </div>
            <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
              <span className="font-mono-num text-xs text-[var(--ink-muted)]">
                /partners · /impact
              </span>
              <Button to="/partners" variant="ghost" size="sm" rightIcon={<ArrowRight className="h-3.5 w-3.5" />}>
                View Hub
              </Button>
            </div>
          </Card>
        </div>
      </section>

      {/* ====================================================================
          4. VERIFIED LEADER TALKS & COMMUNITY SOCIAL PROOF
      ==================================================================== */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8 lg:pt-24">
        <Card tone="muted" padding="lg">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl space-y-2">
              <div className="flex items-center gap-2">
                <Award className="h-4.5 w-4.5 text-[var(--accent-primary)]" />
                <span className="text-xs font-semibold tracking-wider text-[var(--accent-primary)] uppercase">
                  Verified Showcase & Speaker Footprint
                </span>
              </div>
              <h3 className="text-2xl font-bold">
                Industry leaders & real-world showcases
              </h3>
              <p className="text-sm text-[var(--ink-secondary)]">
                From executive Leader Talks and CA/CFA panels to Mock Press debates and
                JAM 2.0 speaking clashes across active chapters like Bangalore.
              </p>
            </div>
            <Button
              to="/events"
              variant="secondary"
              size="md"
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              Open Event Explorer
            </Button>
          </div>

          <div className="mt-6 flex flex-wrap gap-2.5 border-t border-[var(--border-subtle)] pt-5">
            {VERIFIED_LEADER_MENTIONS.map((speaker) => (
              <span
                key={speaker}
                className="inline-flex items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--ink-primary)] sm:text-sm"
              >
                {speaker}
              </span>
            ))}
          </div>
        </Card>
      </section>

      {/* ====================================================================
          5. CONVERSION BAND
      ==================================================================== */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8 lg:pt-24">
        <div className="grid gap-6 lg:grid-cols-2">
          <Card tone="obsidian" padding="lg" className="flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <Badge tone="indigo">Students & Communities</Badge>
              <h3 className="text-2xl font-bold text-white">
                Ready to join 5,000+ builders?
              </h3>
              <p className="text-sm text-slate-300">
                Start with the Circle Finder to get matched to Fluency Chapters, Connect Circle,
                Mind Nutrients, or Weirdo Theatre Collective—100% free.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button
                to="/opportunities"
                variant="primary"
                size="md"
                leftIcon={<Compass className="h-4 w-4" />}
              >
                Launch Circle Finder
              </Button>
              <Button
                href={OFFICIAL_LINKS.whatsappCommunity}
                variant="emerald"
                size="md"
                rightIcon={<ArrowUpRight className="h-4 w-4" />}
              >
                Join Official WhatsApp
              </Button>
            </div>
          </Card>

          <Card padding="lg" className="flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <Badge tone="amber">Universities, Brands & Volunteers</Badge>
              <h3 className="text-2xl font-bold">
                Bring InteractUp to your campus or brand
              </h3>
              <p className="text-sm text-[var(--ink-secondary)]">
                Plan a New Delhi Immersion cohort, sponsor a student showcase, or explore the
                National Core Committee (2026–2027) volunteering track.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button
                to="/campus"
                variant="secondary"
                size="md"
                leftIcon={<Users className="h-4 w-4" />}
              >
                Plan Campus Immersion
              </Button>
              <Button
                href={OFFICIAL_LINKS.partnershipWhatsApp}
                variant="outline"
                size="md"
                rightIcon={<ArrowUpRight className="h-4 w-4" />}
              >
                Partner Desk (WhatsApp)
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
