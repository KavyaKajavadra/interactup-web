import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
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
  MaskedHeading,
  SectionHeader,
  Tabs,
  type TabOption,
} from '@/components/ui';
import { CanvasField } from '@/components/home/CanvasField';
import { EcosystemAtlas } from '@/components/home/EcosystemAtlas';

const AUDIENCE_TABS: TabOption<AudienceId>[] = [
  { id: 'students', label: 'Students & Pros' },
  { id: 'colleges', label: 'Colleges' },
  { id: 'brands', label: 'Brands' },
  { id: 'communities', label: 'Founders' },
];

interface AtmospherePreset {
  id: 'dusk' | 'aurora' | 'ember' | 'rose';
  label: string;
  swatch: string;
  accent: string;
  accentHover: string;
  accentSoft: string;
  accentGlow: string;
  rgb: string;
}

const ATMOSPHERE_PRESETS: AtmospherePreset[] = [
  {
    id: 'dusk',
    label: 'Dusk',
    swatch: '#8b5cf6',
    accent: '#8b5cf6',
    accentHover: '#a78bfa',
    accentSoft: 'rgba(139, 92, 246, 0.16)',
    accentGlow: 'rgba(139, 92, 246, 0.36)',
    rgb: '139, 92, 246',
  },
  {
    id: 'aurora',
    label: 'Aurora',
    swatch: '#34d399',
    accent: '#10b981',
    accentHover: '#34d399',
    accentSoft: 'rgba(16, 185, 129, 0.16)',
    accentGlow: 'rgba(16, 185, 129, 0.34)',
    rgb: '52, 211, 153',
  },
  {
    id: 'ember',
    label: 'Ember',
    swatch: '#f59e0b',
    accent: '#f59e0b',
    accentHover: '#fbbf24',
    accentSoft: 'rgba(245, 158, 11, 0.16)',
    accentGlow: 'rgba(245, 158, 11, 0.32)',
    rgb: '251, 191, 36',
  },
  {
    id: 'rose',
    label: 'Pulse',
    swatch: '#fb7185',
    accent: '#f43f5e',
    accentHover: '#fb7185',
    accentSoft: 'rgba(244, 63, 94, 0.16)',
    accentGlow: 'rgba(244, 63, 94, 0.32)',
    rgb: '251, 113, 133',
  },
];

export function HomePage() {
  const [activeAudience, setActiveAudience] = useState<AudienceId>('students');
  const [preset, setPreset] = useState<AtmospherePreset>(ATMOSPHERE_PRESETS[0]);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--accent-primary', preset.accent);
    root.style.setProperty('--accent-primary-hover', preset.accentHover);
    root.style.setProperty('--accent-primary-soft', preset.accentSoft);
    root.style.setProperty('--accent-glow', preset.accentGlow);
  }, [preset]);

  const selectedPathway =
    AUDIENCE_PATHWAYS.find((p) => p.id === activeAudience) ?? AUDIENCE_PATHWAYS[0];

  return (
    <div className="pb-24">
      {/* ====================================================================
          1. INTERACTIVE CANVAS HERO STAGE + AUDIENCE PATHWAY CONSOLE
      ==================================================================== */}
      <section className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
        <CanvasField accentRgb={preset.rgb} />

        {/* Ambient radial wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full blur-[120px]"
          style={{ background: preset.accentSoft }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-12 pb-14 sm:px-6 lg:px-8 lg:pt-20 lg:pb-20">
          {/* Top Bar: Status Pill + Live Atmosphere Preset Switcher */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="emerald" pulse>
                14+ Active Initiatives
              </Badge>
              <Badge tone="neutral">100% Free for Student Builders</Badge>
            </div>

            <div
              role="group"
              aria-label="Atmosphere accent presets"
              className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-well)] p-1 shadow-[inset_0_0_0_1px_var(--border-subtle)]"
            >
              <span className="px-2.5 font-mono-num text-[11px] text-[var(--ink-muted)]">
                Stage
              </span>
              {ATMOSPHERE_PRESETS.map((item) => {
                const active = item.id === preset.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPreset(item)}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-all cursor-pointer ${
                      active
                        ? 'bg-[var(--bg-muted)] text-[var(--ink-primary)] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),inset_0_0_0_1px_var(--border-strong)]'
                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: item.swatch }}
                      aria-hidden="true"
                    />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main Split Stage */}
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="space-y-6 lg:col-span-7">
              <MaskedHeading
                as="h1"
                className="text-4xl font-medium tracking-[-0.038em] leading-[1.03] sm:text-5xl lg:text-[4rem]"
              >
                Where student potential becomes{' '}
                <span className="font-serif-italic text-[var(--accent-primary-hover)]">
                  verifiable momentum.
                </span>
              </MaskedHeading>

              <p className="max-w-xl text-base text-[var(--ink-secondary)] sm:text-lg">
                InteractUp unites <span className="text-[var(--ink-primary)] font-medium">5,000+ builders</span>,{' '}
                <span className="text-[var(--ink-primary)] font-medium">45+ chapters</span>, universities, and
                industry leaders—combining speaking labs, peer circles, startup pitch tracks, and New Delhi
                immersion inside one connected atlas.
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
                  variant="secondary"
                  size="lg"
                  leftIcon={<Mic className="h-4.5 w-4.5 text-[var(--accent-primary-hover)]" />}
                >
                  30s Speaker Booth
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
            </div>

            {/* Framed Specular Audience Router Window */}
            <div className="lg:col-span-5">
              <Card framed spotlight padding="lg">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-num text-[11px] font-medium tracking-wider text-[var(--ink-muted)] uppercase">
                      Pathway Inspector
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
                    transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                    className="space-y-4 pt-2"
                  >
                    <h2 className="text-xl font-medium tracking-[-0.025em] leading-snug">
                      {selectedPathway.headline}
                    </h2>
                    <p className="text-sm text-[var(--ink-secondary)]">
                      {selectedPathway.summary}
                    </p>

                    <ul className="space-y-2 border-t border-[var(--border-subtle)] pt-3.5">
                      {selectedPathway.keyHighlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs font-medium text-[var(--ink-primary)] sm:text-[13px]"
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
                        variant="secondary"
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

          {/* Editorial Telemetry Rail (Replaces generic 6-box SaaS stats) */}
          <div className="mt-14 rounded-2xl bg-[var(--bg-well)] p-1 shadow-[inset_0_0_0_1px_var(--border-subtle)]">
            <div className="grid grid-cols-2 divide-y divide-[var(--border-subtle)] rounded-[14px] bg-[var(--bg-surface)]/80 sm:grid-cols-3 lg:grid-cols-6 lg:divide-x lg:divide-y-0">
              {VERIFIED_SCALE_METRICS.map((metric) => (
                <div key={metric.id} className="px-4 py-4 sm:px-5">
                  <p className="font-mono-num text-2xl font-medium tracking-tight text-[var(--ink-primary)]">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[var(--ink-secondary)]">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          2. INTERACTIVE SVG ECOSYSTEM ATLAS VISUALIZATION
      ==================================================================== */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8 lg:pt-24">
        <SectionHeader
          eyebrow="Ecosystem Architecture"
          title="Four audiences, one living network"
          description="Select a stakeholder or program node below to trace live pathways across fluency chapters, Delhi immersion, and startup syndicates."
          className="mb-8"
        />
        <EcosystemAtlas />
      </section>

      {/* ====================================================================
          3. ASYMMETRIC 6-COLUMN BENTO GRID (ReactBits ln-tools-grid Rhythm)
      ==================================================================== */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8 lg:pt-24">
        <SectionHeader
          eyebrow="Platform Hubs"
          eyebrowTone="emerald"
          title="Built as working tools, not static brochures"
          description="Every route pairs verified InteractUp programs with interactive preparation—from speech diagnostics to institutional cohort budgeting."
          action={
            <Button
              to="/opportunities"
              variant="secondary"
              size="md"
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              Explore All 14+ Initiatives
            </Button>
          }
          className="mb-10"
        />

        <div className="grid gap-5 lg:grid-cols-6">
          {/* Primary Wide Card 1 (3 cols) */}
          <div className="lg:col-span-3">
            <Card framed interactive spotlight padding="lg" className="h-full">
              <div className="flex h-full flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Badge tone="indigo">Communication Lab</Badge>
                    <span className="font-mono-num text-xs text-[var(--ink-muted)]">/passport</span>
                  </div>
                  <h3 className="text-2xl font-medium tracking-[-0.03em]">
                    30-Second Speaker Booth & Streak Ladder
                  </h3>
                  <p className="text-sm text-[var(--ink-secondary)]">
                    Practice impromptu prompts with live microphone waveform & WPM analysis,
                    climb from Bronze 2 to Gold 1, and generate ready-to-share LinkedIn posts.
                  </p>
                </div>
                <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
                  <span className="font-mono-num text-xs text-[var(--accent-emerald)]">
                    98% Anxiety Reduction Reported
                  </span>
                  <Button to="/passport" variant="secondary" size="sm" rightIcon={<ArrowRight className="h-3.5 w-3.5" />}>
                    Open Lab
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          {/* Primary Wide Card 2 (3 cols) */}
          <div className="lg:col-span-3">
            <Card framed interactive spotlight padding="lg" className="h-full">
              <div className="flex h-full flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Badge tone="amber">Campus Connect</Badge>
                    <span className="font-mono-num text-xs text-[var(--ink-muted)]">/campus</span>
                  </div>
                  <h3 className="text-2xl font-medium tracking-[-0.03em]">
                    New Delhi Immersion & 10 Mind Games
                  </h3>
                  <p className="text-sm text-[var(--ink-secondary)]">
                    Experiential 2–7+ day university cohorts blending strategy & market simulations,
                    Delhi exposure stops, and a live Cohort Budget Estimator starting at ₹1,20,000.
                  </p>
                </div>
                <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
                  <span className="font-mono-num text-xs text-[var(--ink-muted)]">
                    15–120 Student Cohorts
                  </span>
                  <Button to="/campus" variant="secondary" size="sm" rightIcon={<ArrowRight className="h-3.5 w-3.5" />}>
                    View Immersion
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          {/* Secondary Card 3 (2 cols) */}
          <div className="lg:col-span-2">
            <Card framed interactive spotlight className="h-full">
              <div className="flex h-full flex-col justify-between space-y-5">
                <div className="space-y-2.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
                    <Compass className="h-4.5 w-4.5" />
                  </span>
                  <h3 className="text-lg font-medium">Circle Finder & Initiatives</h3>
                  <p className="text-sm text-[var(--ink-secondary)]">
                    Match into Mon/Wed Fluency Chapters, Connect Circle, Mind Nutrients, Weirdo Theatre, or MBA/Non-MBA groups.
                  </p>
                </div>
                <Button to="/opportunities" variant="ghost" size="sm" rightIcon={<ArrowRight className="h-3.5 w-3.5" />} className="self-start px-0">
                  /opportunities
                </Button>
              </div>
            </Card>
          </div>

          {/* Secondary Card 4 (2 cols) */}
          <div className="lg:col-span-2">
            <Card framed interactive spotlight className="h-full">
              <div className="flex h-full flex-col justify-between space-y-5">
                <div className="space-y-2.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald)]">
                    <Mic className="h-4.5 w-4.5" />
                  </span>
                  <h3 className="text-lg font-medium">Leader Talks & JAM 2.0</h3>
                  <p className="text-sm text-[var(--ink-secondary)]">
                    Explore 120+ showcases, Mock Press debates, Bangalore chapter meetups, and executive talks.
                  </p>
                </div>
                <Button to="/events" variant="ghost" size="sm" rightIcon={<ArrowRight className="h-3.5 w-3.5" />} className="self-start px-0">
                  /events
                </Button>
              </div>
            </Card>
          </div>

          {/* Secondary Card 5 (2 cols) */}
          <div className="lg:col-span-2">
            <Card framed interactive spotlight className="h-full">
              <div className="flex h-full flex-col justify-between space-y-5">
                <div className="space-y-2.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent-amber-soft)] text-[var(--accent-amber)]">
                    <Rocket className="h-4.5 w-4.5" />
                  </span>
                  <h3 className="text-lg font-medium">Brands, Startups & Governance</h3>
                  <p className="text-sm text-[var(--ink-secondary)]">
                    Pitch via Blueprint Syndicate, sponsor casing challenges, or explore the 2026–2027 Core Committee.
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Button to="/partners" variant="ghost" size="sm" rightIcon={<ArrowRight className="h-3.5 w-3.5" />} className="px-0">
                    /partners
                  </Button>
                  <Button to="/impact" variant="ghost" size="sm" rightIcon={<ArrowRight className="h-3.5 w-3.5" />} className="px-0">
                    /impact
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* ====================================================================
          4. VERIFIED INDUSTRY SPEAKER & PARTNER FOOTPRINT
      ==================================================================== */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8 lg:pt-20">
        <Card tone="muted" padding="lg">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl space-y-1.5">
              <span className="font-mono-num text-[11px] font-medium tracking-wider text-[var(--accent-primary-hover)] uppercase">
                Verified Speaker Vault
              </span>
              <h3 className="text-2xl font-medium">
                Conversations with real-world operators
              </h3>
              <p className="text-sm text-[var(--ink-secondary)]">
                Recorded Leader Talks, finance panels, Mock Press sessions, and city chapter
                meetups hosted across the InteractUp community.
              </p>
            </div>
            <Button
              to="/events"
              variant="secondary"
              size="md"
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              Browse Speaker Vault
            </Button>
          </div>

          <div className="mt-6 flex flex-wrap gap-2 border-t border-[var(--border-subtle)] pt-5">
            {VERIFIED_LEADER_MENTIONS.map((speaker) => (
              <span
                key={speaker}
                className="inline-flex items-center rounded-full bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink-primary)] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),inset_0_0_0_1px_var(--border-subtle)] sm:text-[13px]"
              >
                {speaker}
              </span>
            ))}
          </div>
        </Card>
      </section>

      {/* ====================================================================
          5. FINAL CONVERSION BAND
      ==================================================================== */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8 lg:pt-20">
        <div className="grid gap-6 lg:grid-cols-2">
          <Card framed spotlight padding="lg" className="h-full">
            <div className="flex h-full flex-col justify-between space-y-6">
              <div className="space-y-3">
                <Badge tone="indigo">Students & Communities</Badge>
                <h3 className="text-2xl font-medium">
                  Ready to start with 5,000+ builders?
                </h3>
                <p className="text-sm text-[var(--ink-secondary)]">
                  Take the 3-step Circle Finder or jump straight into the official WhatsApp
                  community—100% free across all core student tracks.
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
            </div>
          </Card>

          <Card framed spotlight padding="lg" className="h-full">
            <div className="flex h-full flex-col justify-between space-y-6">
              <div className="space-y-3">
                <Badge tone="amber">Colleges, Brands & Volunteers</Badge>
                <h3 className="text-2xl font-medium">
                  Collaborate on campuses or chapters
                </h3>
                <p className="text-sm text-[var(--ink-secondary)]">
                  Estimate a New Delhi University Immersion cohort, sponsor a showcase, or
                  inquire about National Core Committee NGO volunteering.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button
                  to="/campus"
                  variant="secondary"
                  size="md"
                  leftIcon={<Building2 className="h-4 w-4" />}
                >
                  Plan Campus Immersion
                </Button>
                <Button
                  href={OFFICIAL_LINKS.partnershipWhatsApp}
                  variant="outline"
                  size="md"
                  leftIcon={<Users className="h-4 w-4" />}
                  rightIcon={<ArrowUpRight className="h-4 w-4" />}
                >
                  Partner Desk
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
