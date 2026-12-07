import type { RouteMeta } from '@/types';

/**
 * Canonical 7-route architecture and team ownership map.
 * Kavya owns '/', global navigation, design system, and shared UI primitives.
 * Neel owns '/opportunities' and '/passport'.
 * Yash owns '/events', '/campus', '/partners', and '/impact'.
 */
export const ROUTE_REGISTRY: RouteMeta[] = [
  {
    path: '/',
    label: 'Ecosystem Home',
    shortLabel: 'Home',
    description:
      'Audience-routed entry point, verified metrics, and interactive InteractUp Ecosystem Atlas.',
    owner: 'kavya',
    audiences: ['students', 'colleges', 'brands', 'communities'],
    filePath: 'src/pages/HomePage.tsx',
  },
  {
    path: '/opportunities',
    label: 'Opportunity Hub',
    shortLabel: 'Opportunities',
    description:
      'Filterable hub of 14+ verified initiatives, 3-step Circle Finder, and direct registration pathways.',
    owner: 'neel',
    audiences: ['students', 'communities'],
    filePath: 'src/pages/OpportunitiesPage.tsx',
  },
  {
    path: '/passport',
    label: 'Growth Passport & Speaker Lab',
    shortLabel: 'Passport',
    description:
      '30-Second Speaker Booth, Certificate Streak Ladder (Bronze 2 to Gold 1), and LinkedIn post builder.',
    owner: 'neel',
    audiences: ['students'],
    filePath: 'src/pages/PassportPage.tsx',
  },
  {
    path: '/events',
    label: 'Event Explorer',
    shortLabel: 'Events',
    description:
      'Upcoming showcases, city chapters, Leader Talks archive, Mock Press, and JAM 2.0 highlights.',
    owner: 'yash',
    audiences: ['students', 'communities', 'brands'],
    filePath: 'src/pages/EventsPage.tsx',
  },
  {
    path: '/campus',
    label: 'Campus Connect & Immersion',
    shortLabel: 'Campus',
    description:
      'University Immersion Program (New Delhi), 10 Mind Games, itinerary, Cohort Budget Estimator, and proposals.',
    owner: 'yash',
    audiences: ['colleges'],
    filePath: 'src/pages/CampusPage.tsx',
  },
  {
    path: '/partners',
    label: 'Partnerships & Startup Launchpad',
    shortLabel: 'Partners',
    description:
      'Brand collaboration hub, Blueprint Syndicate Partners, MVP validation, and co-founder matchmaking.',
    owner: 'yash',
    audiences: ['brands', 'communities'],
    filePath: 'src/pages/PartnersPage.tsx',
  },
  {
    path: '/impact',
    label: 'Impact & Governance',
    shortLabel: 'Impact',
    description:
      'Verified community impact dashboard, National Core Committee (2026–2027), privileges, and NGO volunteering.',
    owner: 'yash',
    audiences: ['colleges', 'brands', 'communities', 'students'],
    filePath: 'src/pages/ImpactPage.tsx',
  },
];

export const PRIMARY_NAV_ROUTES = ROUTE_REGISTRY.filter((r) => r.path !== '/');
