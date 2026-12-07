import { RouteStub } from '@/components/layout/RouteStub';

/**
 * PHASE 2 OWNER: Neel (Features & Functionality Lead)
 * Implement the Opportunity Hub and 3-step Circle Finder here.
 */
export function OpportunitiesPage() {
  return (
    <RouteStub
      route="/opportunities"
      title="Opportunity Hub & Circle Finder"
      owner="neel"
      ownerRole="Features & Functionality Lead"
      branchName="neel"
      pageFile="src/pages/OpportunitiesPage.tsx"
      dataContractFile="src/data/initiatives.ts"
      summary="Unified discovery hub replacing the original 9-card Google Form portal and standalone Matchmaker route. Filter 14+ verified initiatives by audience, skill track, and commitment, or complete the 3-step Circle Finder."
      deliverables={[
        'Populate verified initiatives (Fluency Coaching, Connect Circle, Mind Nutrients, Weirdo Theatre, MBA/Non-MBA groups, Casing Challenges) in src/data/initiatives.ts',
        'Multi-facet search & category filter bar using shared Input, Select, and Tabs components',
        'Interactive 3-step Circle Finder recommendation quiz matching profile, priority, and weekly commitment',
        'Detail drawer/modal with verified registration links and local bookmarking',
      ]}
      sharedImports={[
        "import type { Initiative, CircleQuizStep, CircleFinderSelection } from '@/types'",
        "import { INITIATIVES_STUB, CIRCLE_QUIZ_STEPS_STUB } from '@/data/initiatives'",
        "import { OFFICIAL_LINKS } from '@/data/ecosystem'",
        "import { Button, Card, Badge, Tabs, Modal, Input } from '@/components/ui'",
      ]}
    />
  );
}
