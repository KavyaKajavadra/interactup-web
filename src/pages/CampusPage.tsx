import { RouteStub } from '@/components/layout/RouteStub';

/**
 * PHASE 2 OWNER: Yash (UX, Content & Supporting Pages Lead)
 * Implement Campus Connect & the New Delhi University Immersion Program here (native React, no iframe).
 */
export function CampusPage() {
  return (
    <RouteStub
      route="/campus"
      title="Campus Connect & New Delhi Immersion"
      owner="yash"
      ownerRole="UX, Content & Supporting Pages Lead"
      branchName="yash"
      pageFile="src/pages/CampusPage.tsx"
      dataContractFile="src/data/supporting.ts"
      summary="Promotes the University Immersion Program out of its legacy iframe into a native institutional portal featuring Pedagogy, 10 Mind Games arenas, Delhi Sightseeing Explorer, Modular Itinerary, Cohort Budget Estimator, and Proposal Builder."
      deliverables={[
        'Interactive Mind Games Arena filter (All 10, Strategy & Logic, Technical & Market, Leadership & Ethics)',
        'Expandable Delhi Exposure Explorer (Connaught Place, Pradhanmantri Sangrahalaya, Dilli Haat, Lodhi Garden, etc.)',
        'Modular Schedule switcher (Day 1, Day 2, Day 3 Check-Out, Extendable Days 3–7+)',
        'Live Cohort Budget Estimator (15–120 students, 2–7 days) + accessible University Proposal modal with WhatsApp handoff',
      ]}
      sharedImports={[
        "import type { MindGameArena, SightseeingDestination, ItineraryDay, ProposalBriefForm } from '@/types'",
        "import { MIND_GAMES_STUB, SIGHTSEEING_STUB, ITINERARY_STUB } from '@/data/supporting'",
        "import { Button, Card, Badge, Tabs, Modal, Input } from '@/components/ui'",
      ]}
    />
  );
}
