import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Briefcase,
  Check,
  CheckCircle2,
  Copy,
  Handshake,
  Rocket,
  Sparkles,
} from 'lucide-react';
import {
  OFFICIAL_LINKS,
  VERIFIED_LEADER_MENTIONS,
  VERIFIED_SCALE_METRICS,
} from '@/data/ecosystem';
import {
  PARTNERSHIP_TRACKS_STUB,
  STARTUP_CHECKIN_GUIDELINES,
} from '@/data/supporting';
import {
  Badge,
  Button,
  Card,
  Input,
  SectionHeader,
  Select,
  StatTile,
} from '@/components/ui';

export function PartnersPage() {
  const [orgName, setOrgName] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [selectedTrack, setSelectedTrack] = useState(
    PARTNERSHIP_TRACKS_STUB[0]?.title ?? 'Sponsored Soft Skills & Casing Challenges'
  );
  const [objectiveNote, setObjectiveNote] = useState('');
  const [copied, setCopied] = useState(false);

  const reachMetrics = useMemo(
    () =>
      VERIFIED_SCALE_METRICS.filter((m) =>
        ['builders', 'chapters', 'showcases', 'connections'].includes(m.id)
      ),
    []
  );

  const trackSelectOptions = useMemo(
    () =>
      PARTNERSHIP_TRACKS_STUB.map((t) => ({
        value: t.title,
        label: t.title,
      })),
    []
  );

  const whatsappBrief = useMemo(() => {
    const org = orgName.trim() || '[Company / Brand / Startup Name]';
    const person = contactName.trim() || '[Contact Name & Role]';
    const email = contactEmail.trim() || '[Official Email]';
    const note =
      objectiveNote.trim() ||
      'Looking to explore collaboration with the InteractUp community.';

    return [
      'Hello InteractUp Partnerships Desk,',
      'We would like to collaborate with InteractUp:',
      `• Organization: ${org}`,
      `• Contact: ${person}`,
      `• Email: ${email}`,
      `• Partnership Track: ${selectedTrack}`,
      `• Objective / Notes: ${note}`,
    ].join('\n');
  }, [orgName, contactName, contactEmail, selectedTrack, objectiveNote]);

  const whatsappUrl = `${OFFICIAL_LINKS.partnershipWhatsApp}?text=${encodeURIComponent(
    whatsappBrief
  )}`;

  function handleSelectTrack(trackTitle: string) {
    setSelectedTrack(trackTitle);
    const el = document.getElementById('partnership-inquiry-builder');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  async function handleCopyBrief() {
    try {
      await navigator.clipboard.writeText(whatsappBrief);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  }

  return (
    <div className="pb-20">
      {/* Hero */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <SectionHeader
            as="h1"
            eyebrow="B2B & Venture Ecosystem"
            eyebrowTone="emerald"
            title="Brand Partnerships & Startup Launchpad"
            description="Collaborate with 5,000+ ambitious student builders across 45+ chapters—or test MVPs, match co-founders, and pitch through Blueprint Syndicate Partners."
            action={
              <div className="flex flex-wrap items-center gap-3">
                <Button
                  href={OFFICIAL_LINKS.blueprintSyndicateForm}
                  variant="primary"
                  size="lg"
                  rightIcon={<ArrowUpRight className="h-4 w-4" />}
                >
                  Submit Pitch Deck
                </Button>
                <Button
                  href={OFFICIAL_LINKS.partnershipWhatsApp}
                  variant="outline"
                  size="lg"
                  rightIcon={<ArrowUpRight className="h-4 w-4" />}
                >
                  Chat on WhatsApp
                </Button>
              </div>
            }
          />

          {/* Verified Reach Metrics */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {reachMetrics.map((metric) => (
              <StatTile
                key={metric.id}
                value={metric.value}
                label={metric.label}
                detail={metric.detail}
              />
            ))}
          </div>

          {/* Leader Talk Credibility Strip */}
          <div className="mt-6 flex flex-wrap items-center gap-2 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-muted)] p-3.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)] mr-1">
              <Sparkles className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
              Past Leader Talk Credibility:
            </span>
            {VERIFIED_LEADER_MENTIONS.map((leader) => (
              <Badge key={leader} tone="neutral">
                {leader}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Collaboration Tracks */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Brand Collaboration Tracks"
          eyebrowTone="indigo"
          title="Ways Organizations Partner With InteractUp"
          description="Select a track below to pre-fill your structured partnership brief."
        />

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {PARTNERSHIP_TRACKS_STUB.map((track) => (
            <Card key={track.id} interactive className="flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Handshake className="h-4.5 w-4.5 text-[var(--accent-primary)]" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                    {track.audienceFit}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[var(--ink-primary)]">
                  {track.title}
                </h3>
                <ul className="space-y-2 pt-1">
                  {track.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[var(--ink-secondary)]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-emerald)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-[var(--border-subtle)] pt-4">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => handleSelectTrack(track.title)}
                >
                  {track.ctaLabel}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Startup Launchpad & Blueprint Syndicate */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <Card tone="obsidian" padding="lg" className="space-y-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-2">
              <Badge tone="amber">Startup Launchpad &amp; Co-Founder Portal</Badge>
              <h2 className="text-2xl font-bold tracking-tight text-[var(--ink-primary)] dark:text-white sm:text-3xl">
                Build, Validate &amp; Pitch With Blueprint Syndicate Partners
              </h2>
              <p className="text-sm text-[var(--ink-secondary)] dark:text-slate-300 sm:text-base">
                Designed for aspiring student entrepreneurs and early-stage builders looking for candid MVP feedback, vetted co-founders, and venture pitch opportunities.
              </p>
            </div>
            <Button
              href={OFFICIAL_LINKS.blueprintSyndicateForm}
              variant="primary"
              size="lg"
              leftIcon={<Rocket className="h-4.5 w-4.5" />}
              rightIcon={<ArrowUpRight className="h-4 w-4" />}
            >
              Submit Pitch Deck
            </Button>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {STARTUP_CHECKIN_GUIDELINES.map((item) => (
              <div
                key={item.id}
                className="space-y-2 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-white/90 p-5 dark:border-slate-800 dark:bg-slate-900/70"
              >
                <div className="flex items-center gap-2 text-sm font-bold text-[var(--ink-primary)] dark:text-white">
                  <Briefcase className="h-4 w-4 text-[var(--accent-amber)] dark:text-amber-400" />
                  <span>{item.title}</span>
                </div>
                <p className="text-sm leading-relaxed text-[var(--ink-secondary)] dark:text-slate-300">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* Structured Partnership Inquiry Builder */}
      <section
        id="partnership-inquiry-builder"
        className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8 scroll-mt-24"
      >
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <SectionHeader
              eyebrow="Direct WhatsApp Handoff"
              eyebrowTone="emerald"
              title="Partnership Inquiry Builder"
              description="Generate a clean, pre-formatted partnership brief and send it directly to the InteractUp Partnerships Desk (+91 83838 48516)."
            />
            <Card tone="muted" padding="md" className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                Live Brief Preview
              </p>
              <pre className="whitespace-pre-wrap font-mono text-xs text-[var(--ink-secondary)] leading-relaxed">
                {whatsappBrief}
              </pre>
            </Card>
          </div>

          <Card padding="lg" className="lg:col-span-7">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
              }}
              className="space-y-4"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  label="Company / Brand / Startup Name"
                  name="orgName"
                  placeholder="e.g., Acme Fintech"
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                  required
                />
                <Input
                  label="Your Name & Role"
                  name="contactName"
                  placeholder="e.g., Priya Nair, Talent Lead"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  required
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  label="Official Email"
                  name="contactEmail"
                  type="email"
                  placeholder="priya@company.com"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  required
                />
                <Select
                  label="Collaboration Track"
                  name="selectedTrack"
                  value={selectedTrack}
                  onChange={(e) => setSelectedTrack(e.target.value)}
                  options={trackSelectOptions}
                />
              </div>

              <Input
                label="Campaign / Collaboration Objective"
                name="objectiveNote"
                placeholder="e.g., Sponsor a monthly casing challenge or host a Leader Talk"
                value={objectiveNote}
                onChange={(e) => setObjectiveNote(e.target.value)}
              />

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={handleCopyBrief}
                  leftIcon={
                    copied ? (
                      <Check className="h-4 w-4 text-[var(--accent-emerald)]" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )
                  }
                >
                  {copied ? 'Brief Copied' : 'Copy Brief'}
                </Button>

                <Button
                  type="submit"
                  variant="emerald"
                  size="lg"
                  rightIcon={<ArrowUpRight className="h-4 w-4" />}
                >
                  Send Brief on WhatsApp
                </Button>
              </div>
            </form>
          </Card>
        </div>
      </section>
    </div>
  );
}
