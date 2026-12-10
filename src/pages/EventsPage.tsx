import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  MapPin,
  Mic,
  Sparkles,
  Users,
} from 'lucide-react';
import { OFFICIAL_LINKS, VERIFIED_LEADER_MENTIONS } from '@/data/ecosystem';
import { EVENTS_STUB } from '@/data/supporting';
import type { EventItem, EventKind } from '@/types';
import {
  Badge,
  Button,
  Card,
  Modal,
  SectionHeader,
  Tabs,
  type BadgeTone,
  type TabOption,
} from '@/components/ui';

type EventFilterId =
  | 'all'
  | 'upcoming'
  | 'leader-talk'
  | 'debates-jam'
  | 'workshop';

const KIND_LABELS: Record<EventKind, string> = {
  announcement: 'Announcement',
  'leader-talk': 'Leader Talk',
  debate: 'JAM 2.0 & Debate',
  reel: 'Mock Press Clip',
  workshop: 'Competition / Workshop',
};

const KIND_TONES: Record<EventKind, BadgeTone> = {
  announcement: 'indigo',
  'leader-talk': 'amber',
  debate: 'coral',
  reel: 'indigo',
  workshop: 'emerald',
};

export function EventsPage() {
  const [activeTab, setActiveTab] = useState<EventFilterId>('all');
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);

  const tabOptions: TabOption<EventFilterId>[] = useMemo(() => {
    const upcomingCount = EVENTS_STUB.filter((e) => e.isUpcoming).length;
    const leaderCount = EVENTS_STUB.filter((e) => e.kind === 'leader-talk').length;
    const debateCount = EVENTS_STUB.filter(
      (e) => e.kind === 'debate' || e.kind === 'reel'
    ).length;
    const workshopCount = EVENTS_STUB.filter((e) => e.kind === 'workshop').length;

    return [
      { id: 'all', label: 'All', badge: String(EVENTS_STUB.length) },
      { id: 'upcoming', label: 'Upcoming & Updates', badge: String(upcomingCount) },
      { id: 'leader-talk', label: 'Leader Talks', badge: String(leaderCount) },
      { id: 'debates-jam', label: 'Debates & JAM 2.0', badge: String(debateCount) },
      { id: 'workshop', label: 'Workshops & Meetups', badge: String(workshopCount) },
    ];
  }, []);

  const filteredEvents = useMemo(() => {
    switch (activeTab) {
      case 'upcoming':
        return EVENTS_STUB.filter((e) => e.isUpcoming);
      case 'leader-talk':
        return EVENTS_STUB.filter((e) => e.kind === 'leader-talk');
      case 'debates-jam':
        return EVENTS_STUB.filter((e) => e.kind === 'debate' || e.kind === 'reel');
      case 'workshop':
        return EVENTS_STUB.filter((e) => e.kind === 'workshop');
      default:
        return EVENTS_STUB;
    }
  }, [activeTab]);

  return (
    <div className="pb-20">
      {/* Page Hero */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <SectionHeader
            as="h1"
            eyebrow="Event Vault & Announcements"
            eyebrowTone="indigo"
            title="Interactive Event Explorer & Speaker Vault"
            description="Unifying live announcements, Mon/Wed Fluency Chapters, Bangalore City Chapter meetups, 7 verified Leader Talks, Mock Press, and JAM 2.0 speaking clashes."
            action={
              <Button
                href={OFFICIAL_LINKS.whatsappCommunity}
                variant="primary"
                rightIcon={<ArrowUpRight className="h-4 w-4" />}
              >
                Join Official WhatsApp
              </Button>
            }
          />

          {/* Verified Leader Mentions Strip */}
          <div className="mt-8 flex flex-wrap items-center gap-2 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-muted)] p-3.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)] mr-1">
              <Sparkles className="h-3.5 w-3.5 text-[var(--accent-amber)]" />
              Featured Speakers:
            </span>
            {VERIFIED_LEADER_MENTIONS.map((leader) => (
              <Badge key={leader} tone="neutral">
                {leader}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Filter Tabs + Grid */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Tabs
            items={tabOptions}
            value={activeTab}
            onChange={setActiveTab}
            ariaLabel="Filter events and showcases"
          />
          <p className="font-mono-num text-xs text-[var(--ink-muted)]">
            Showing {filteredEvents.length} of {EVENTS_STUB.length} verified sessions
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredEvents.map((item) => (
            <Card
              key={item.id}
              interactive
              className="flex flex-col justify-between gap-5"
            >
              <div className="space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge tone={KIND_TONES[item.kind]}>
                    {KIND_LABELS[item.kind]}
                  </Badge>
                  {item.isUpcoming && (
                    <Badge tone="emerald" pulse>
                      Open / Active
                    </Badge>
                  )}
                </div>

                <div>
                  <h3 className="text-lg font-bold leading-snug text-[var(--ink-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[var(--accent-primary)]">
                    {item.speakerOrHost}
                  </p>
                  <p className="text-xs text-[var(--ink-muted)]">{item.roleOrOrg}</p>
                </div>

                <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                  {item.summary}
                </p>
              </div>

              <div className="space-y-4 border-t border-[var(--border-subtle)] pt-4">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[var(--ink-muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    {item.dateLabel}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" />
                    {item.city}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setSelectedEvent(item)}
                  >
                    Session Details
                  </Button>
                  <Button
                    href={item.actionUrl}
                    variant="outline"
                    size="sm"
                    rightIcon={<ArrowUpRight className="h-3.5 w-3.5" />}
                  >
                    {item.actionLabel}
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Session Detail Modal */}
      <Modal
        isOpen={selectedEvent !== null}
        onClose={() => setSelectedEvent(null)}
        title={selectedEvent?.title ?? ''}
        description={
          selectedEvent
            ? `${selectedEvent.speakerOrHost} • ${selectedEvent.roleOrOrg}`
            : undefined
        }
      >
        {selectedEvent && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone={KIND_TONES[selectedEvent.kind]}>
                {KIND_LABELS[selectedEvent.kind]}
              </Badge>
              {selectedEvent.isUpcoming && (
                <Badge tone="emerald" pulse>
                  Open / Active
                </Badge>
              )}
              <Badge tone="neutral">{selectedEvent.city}</Badge>
            </div>

            <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
              {selectedEvent.summary}
            </p>

            <div className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-muted)] p-4 space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                Session Takeaways & Format
              </p>
              <ul className="space-y-2 text-sm text-[var(--ink-secondary)]">
                <li className="flex items-start gap-2">
                  <Mic className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                  <span>
                    Schedule / Format: <strong className="text-[var(--ink-primary)]">{selectedEvent.dateLabel}</strong>
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Users className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-emerald)]" />
                  <span>
                    100% free community access for student builders and young professionals across 45+ chapters.
                  </span>
                </li>
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
              <Button variant="ghost" onClick={() => setSelectedEvent(null)}>
                Close
              </Button>
              <Button
                href={selectedEvent.actionUrl}
                variant="primary"
                rightIcon={<ArrowUpRight className="h-4 w-4" />}
              >
                {selectedEvent.actionLabel}
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
