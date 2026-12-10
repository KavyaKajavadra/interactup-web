import { useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Crown,
  HeartHandshake,
  Quote,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { OFFICIAL_LINKS, VERIFIED_SCALE_METRICS } from '@/data/ecosystem';
import {
  COMMITTEE_MEMBERS_STUB,
  COMMITTEE_PRIVILEGES_STUB,
  GOODWILL_FOUNDATIONS,
  LANDMARK_MILESTONES,
  TESTIMONIALS_STUB,
} from '@/data/supporting';
import {
  Badge,
  Button,
  Card,
  Modal,
  SectionHeader,
  StatTile,
} from '@/components/ui';

const VOLUNTEERING_WHATSAPP_MESSAGE =
  'Hello InteractUp Team! I would like to volunteer for the NGO and apply to become a National Core Committee Member (Tenure 2026–2027). Please share the next steps.';

export function ImpactPage() {
  const [isVolunteerModalOpen, setIsVolunteerModalOpen] = useState(false);

  const volunteerWhatsappUrl = `${OFFICIAL_LINKS.partnershipWhatsApp}?text=${encodeURIComponent(
    VOLUNTEERING_WHATSAPP_MESSAGE
  )}`;

  const president = COMMITTEE_MEMBERS_STUB.find((m) => m.isPresident);
  const coreMembers = COMMITTEE_MEMBERS_STUB.filter((m) => !m.isPresident);

  return (
    <div className="pb-20">
      {/* Hero & Scale Metrics */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <SectionHeader
            as="h1"
            eyebrow="National Impact & Brand Legacy"
            eyebrowTone="indigo"
            title="Verified Community Impact & Governance"
            description="Measuring real student confidence, 100% free community access, landmark milestones, and the National Core Committee stewarding InteractUp for Tenure 2026–2027."
            action={
              <div className="flex flex-wrap items-center gap-3">
                <Button
                  href={OFFICIAL_LINKS.whatsappCommunity}
                  variant="primary"
                  rightIcon={<ArrowUpRight className="h-4 w-4" />}
                >
                  Join WhatsApp Community
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setIsVolunteerModalOpen(true)}
                  leftIcon={<HeartHandshake className="h-4 w-4 text-[var(--accent-emerald)]" />}
                >
                  Volunteer / Start a Chapter
                </Button>
              </div>
            }
          />

          {/* 6 Scale Metrics */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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

      {/* Goodwill Foundations & Landmark Milestones */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* 4 Goodwill Foundations */}
          <div className="space-y-5 lg:col-span-7">
            <SectionHeader
              eyebrow="Goodwill Foundations"
              eyebrowTone="emerald"
              title="Four Pillars Behind Our Growth"
            />
            <div className="grid gap-4 sm:grid-cols-2">
              {GOODWILL_FOUNDATIONS.map((foundation) => (
                <Card key={foundation.id} padding="md" className="space-y-2">
                  <div className="flex items-center gap-2 text-sm font-bold text-[var(--ink-primary)]">
                    <ShieldCheck className="h-4.5 w-4.5 text-[var(--accent-emerald)]" />
                    <span>{foundation.title}</span>
                  </div>
                  <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                    {foundation.detail}
                  </p>
                </Card>
              ))}
            </div>
          </div>

          {/* 3 Landmark Milestones */}
          <div className="space-y-5 lg:col-span-5">
            <SectionHeader
              eyebrow="Landmark Milestones"
              eyebrowTone="amber"
              title="Ecosystem Trajectory"
            />
            <div className="space-y-3.5">
              {LANDMARK_MILESTONES.map((milestone) => (
                <Card key={milestone.id} tone="muted" padding="md" className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[var(--ink-primary)]">
                      {milestone.title}
                    </span>
                    <Badge tone="amber">{milestone.metric}</Badge>
                  </div>
                  <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                    {milestone.detail}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

        {/* National Core Committee (Tenure 2026-2027) Accessible Grid */}
      <section id="committee" className="mx-auto max-w-7xl px-4 pt-16 scroll-mt-20 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Tenure 2026–2027"
          eyebrowTone="indigo"
          title="National Core Committee Directory"
          description="Nine student leaders stewarding InteractUp chapters, fluency labs, showcases, and NGO operations across India."
        />

        {/* President Highlight Card */}
        {president && (
          <Card
            tone="obsidian"
            padding="lg"
            className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="amber">
                  <Crown className="h-3.5 w-3.5" />
                  <span>{president.role}</span>
                </Badge>
                <Badge tone="neutral">{president.tenure}</Badge>
              </div>
              <h3 className="text-2xl font-bold text-[var(--ink-primary)] dark:text-white">{president.name}</h3>
              <p className="text-sm text-[var(--ink-secondary)] dark:text-slate-300">{president.focusArea}</p>
            </div>
            <Button
              variant="primary"
              onClick={() => setIsVolunteerModalOpen(true)}
              leftIcon={<HeartHandshake className="h-4 w-4" />}
            >
              Apply to Volunteer
            </Button>
          </Card>
        )}

        {/* 8 Core Members Grid */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {coreMembers.map((member) => (
            <Card key={member.id} interactive padding="md" className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <Badge tone="indigo">{member.role}</Badge>
                <span className="font-mono-num text-[11px] text-[var(--ink-muted)]">
                  2026–27
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-[var(--accent-primary)]" />
                <h3 className="text-lg font-bold text-[var(--ink-primary)]">
                  {member.name}
                </h3>
              </div>
              <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                {member.focusArea}
              </p>
            </Card>
          ))}
        </div>
      </section>

      {/* 7 Executive Privileges + NGO Volunteering CTA */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="space-y-6">
          <SectionHeader
            eyebrow="Committee Benefits"
            eyebrowTone="amber"
            title="7 Executive Privileges of the National Core Committee"
            description="Long-term recognition, governance alignment, and sovereign privileges for dedicated student stewards."
            action={
              <Button
                variant="emerald"
                size="lg"
                onClick={() => setIsVolunteerModalOpen(true)}
                leftIcon={<HeartHandshake className="h-4.5 w-4.5" />}
              >
                Volunteer &amp; Join Committee
              </Button>
            }
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {COMMITTEE_PRIVILEGES_STUB.map((privilege, index) => (
              <Card key={privilege.id} padding="md" className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[var(--accent-amber-soft)] font-mono-num text-xs font-bold text-[var(--accent-amber)]">
                    0{index + 1}
                  </span>
                  <Award className="h-4 w-4 text-[var(--accent-amber)]" />
                </div>
                <h3 className="text-base font-bold text-[var(--ink-primary)]">
                  {privilege.title}
                </h3>
                <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                  {privilege.summary}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Student Testimonials */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Member Voices"
          eyebrowTone="emerald"
          title="Builder Testimonials"
        />

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS_STUB.map((t) => (
            <Card key={t.id} tone="muted" padding="md" className="flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <Quote className="h-5 w-5 text-[var(--accent-primary)]" />
                <p className="text-sm text-[var(--ink-secondary)] leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
              <div className="border-t border-[var(--border-subtle)] pt-3">
                <p className="text-sm font-bold text-[var(--ink-primary)]">{t.author}</p>
                <p className="text-xs text-[var(--ink-muted)]">{t.context}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Confirm Volunteering Inquiry Modal */}
      <Modal
        isOpen={isVolunteerModalOpen}
        onClose={() => setIsVolunteerModalOpen(false)}
        title="Confirm Volunteering Inquiry"
        description="Connect directly with the InteractUp team on WhatsApp to volunteer for the NGO and apply for the National Core Committee."
      >
        <div className="space-y-5">
          <div className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-muted)] p-4 space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              <Sparkles className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
              <span>Pre-filled WhatsApp Message</span>
            </div>
            <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
              {VOLUNTEERING_WHATSAPP_MESSAGE}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3">
            <Button
              variant="ghost"
              onClick={() => setIsVolunteerModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              href={volunteerWhatsappUrl}
              variant="emerald"
              rightIcon={<ArrowUpRight className="h-4 w-4" />}
            >
              Yes, Proceed to WhatsApp
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
