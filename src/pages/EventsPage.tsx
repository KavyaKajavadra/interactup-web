import { RouteStub } from '@/components/layout/RouteStub';

/**
 * PHASE 2 OWNER: Yash (UX, Content & Supporting Pages Lead)
 * Implement the Event Explorer, Upcoming Showcases, and Leader Talks Archive here.
 */
export function EventsPage() {
  return (
    <RouteStub
      route="/events"
      title="Interactive Event Explorer & Speaker Vault"
      owner="yash"
      ownerRole="UX, Content & Supporting Pages Lead"
      branchName="yash"
      pageFile="src/pages/EventsPage.tsx"
      dataContractFile="src/data/supporting.ts"
      summary="Unifies the original Gallery and Announcements views into an interactive showcase and speaker archive featuring upcoming Mon/Wed Fluency slots, City Chapters (Bangalore), Leader Talks, Mock Press, and JAM 2.0."
      deliverables={[
        'Populate verified Leader Talks (Agam Agarwal, Rajeev Tiwari, Volvo India HR Lead, Paytm VP, Bain & Company VP, Darpan Vashishtha, CA & CFA Elite) in src/data/supporting.ts',
        'Filter tabs: All, Upcoming Showcases, Leader Talks, Debates & JAM 2.0, Workshops & Meetups',
        'City chapter & announcement highlight cards with direct booking/WhatsApp links',
        'Responsive media/session detail modal for inspecting session takeaways',
      ]}
      sharedImports={[
        "import type { EventItem, EventKind } from '@/types'",
        "import { EVENTS_STUB } from '@/data/supporting'",
        "import { Button, Card, Badge, Tabs, Modal, SectionHeader } from '@/components/ui'",
      ]}
    />
  );
}
