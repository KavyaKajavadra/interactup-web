import type {
  AudiencePathway,
  CommandAction,
  EcosystemNode,
  EventItem,
  ImpactMetric,
} from '@/types';

/**
 * Verified external links preserved from the official InteractUp ecosystem.
 */
export const OFFICIAL_LINKS = {
  whatsappCommunity: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  speakBoothWhatsApp: 'https://chat.whatsapp.com/DP8whg5bU2RAB50nalQCEU?mode=ac_t',
  partnershipWhatsApp: 'https://wa.me/918383848516',
  connectCircleForm: 'https://forms.gle/EJ5njy2RpcLyCZdo7',
  fluencyCoachingForm: 'https://forms.gle/SZy3e6jAoV2F4b1NA',
  linkedInBranding: 'https://www.linkedin.com/company/interactup/',
  mindNutrientsForm: 'https://forms.gle/HPDf9FKAobU9k91t7',
  blueprintSyndicateForm: 'https://forms.gle/HYiU5XBBmQqhFTzx6',
  weirdoTheatreForm: 'https://forms.gle/PW6s6u4vn4RMKpxs8',
  professionalsMbaForm: 'https://forms.gle/VrsZXdP883nYTSEh6',
  professionalsNonMbaForm: 'https://forms.gle/LbWEk6DzjZNLBHP2A',
} as const;

export const VERIFIED_SCALE_METRICS: ImpactMetric[] = [
  {
    id: 'builders',
    value: '5,000+',
    label: 'Active Builders',
    detail: 'Students & young professionals across India',
  },
  {
    id: 'initiatives',
    value: '14+',
    label: 'Active Initiatives',
    detail: '100% free core student builder programs',
  },
  {
    id: 'chapters',
    value: '45+',
    label: 'Campus & City Chapters',
    detail: 'Including active city meetups like Bangalore',
  },
  {
    id: 'showcases',
    value: '120+',
    label: 'Live Showcases',
    detail: 'Debates, JAM clashes, Mock Press & leader talks',
  },
  {
    id: 'connections',
    value: '15,000+',
    label: 'Peer Connections',
    detail: 'Organic collaborations & mentorship circles',
  },
  {
    id: 'anxiety',
    value: '98%',
    label: 'Confidence Gain',
    detail: 'Reported reduction in stage anxiety across members',
  },
];

export const AUDIENCE_PATHWAYS: AudiencePathway[] = [
  {
    id: 'students',
    label: 'Students & Young Professionals',
    headline: 'Eliminate stage fear and build verifiable proof of confidence.',
    summary:
      'Join 100% free fluency chapters, practice impromptu speaking in the 30-second Speaker Booth, climb the Certificate Streak ladder, and connect with MBA & Non-MBA peer circles.',
    primaryCtaLabel: 'Explore Opportunities',
    primaryRoute: '/opportunities',
    secondaryCtaLabel: 'Join Official WhatsApp',
    secondaryUrl: OFFICIAL_LINKS.whatsappCommunity,
    keyHighlights: [
      'Mon / Wed Fluency Chapters & Impromptu Debates',
      '30-Second Speaker Booth & Streak Ladder (Bronze 2 → Gold 1)',
      'Dedicated MBA & Non-MBA Professionals Groups',
    ],
    accentTone: 'indigo',
  },
  {
    id: 'colleges',
    label: 'Colleges & Institutions',
    headline: 'Experiential New Delhi immersion & campus leadership chapters.',
    summary:
      'Bring structured soft-skills pedagogy, 10 Mind Games simulations, corporate workshops, and modular 2–7+ day Delhi Immersion cohorts to your institution with transparent cohort budgeting.',
    primaryCtaLabel: 'View Campus Immersion',
    primaryRoute: '/campus',
    secondaryCtaLabel: 'Request Institutional Brief',
    secondaryUrl: OFFICIAL_LINKS.partnershipWhatsApp,
    keyHighlights: [
      '10 Mind Games across Strategy, Tech & Leadership',
      'Modular 2–7+ Day New Delhi Exposure Itinerary',
      'Transparent Cohort Budget Estimator (15–120 students)',
    ],
    accentTone: 'amber',
  },
  {
    id: 'brands',
    label: 'Companies, Brands & Partners',
    headline: 'Collaborate directly with 5,000+ ambitious student builders.',
    summary:
      'Host collaborative casing challenges, deliver Leader Talks alongside VPs from Paytm and Bain & Company or HR Leads from Volvo India, or partner through Blueprint Syndicate.',
    primaryCtaLabel: 'Partner With InteractUp',
    primaryRoute: '/partners',
    secondaryCtaLabel: 'Chat on WhatsApp',
    secondaryUrl: OFFICIAL_LINKS.partnershipWhatsApp,
    keyHighlights: [
      '45+ chapters & 120+ live showcases for brand activation',
      'Sponsored Soft Skills Casing & Debate Battles',
      'Direct campus leadership & talent pipeline',
    ],
    accentTone: 'emerald',
  },
  {
    id: 'communities',
    label: 'Communities & Founders',
    headline: 'Test MVPs, match co-founders, and grow in intimate peer circles.',
    summary:
      'From invite-only 6–7 peer Mind Nutrients intellectual hubs and Weirdo Theatre Collective to Startup Launchpad pitch decks and NGO Core Committee leadership.',
    primaryCtaLabel: 'Explore Events & Circles',
    primaryRoute: '/events',
    secondaryCtaLabel: 'Submit Startup Pitch',
    secondaryUrl: OFFICIAL_LINKS.blueprintSyndicateForm,
    keyHighlights: [
      'Startup Launchpad: MVP testing & co-founder matching',
      'Mind Nutrients: weekly 6–7 peer micro-sharing circles',
      'National Core Committee (2026–2027) NGO leadership track',
    ],
    accentTone: 'neutral',
  },
];

/**
 * Node graph for Kavya's interactive Ecosystem Atlas visualization on the Homepage.
 */
export const ECOSYSTEM_NODES: EcosystemNode[] = [
  // Left Column: 4 Target Audiences
  {
    id: 'aud-students',
    kind: 'audience',
    label: 'Students & Young Pros',
    shortTag: 'Audience 01',
    summary:
      'Undergraduates, freshers, and early-career professionals overcoming stage fear and building fluency, portfolios, and peer networks.',
    metricBadge: '5,000+ Builders',
    targetRoute: '/opportunities',
    connectedIds: ['core-hub', 'init-fluency', 'init-booth', 'init-wellness'],
    audiences: ['students'],
  },
  {
    id: 'aud-colleges',
    kind: 'audience',
    label: 'Colleges & Institutions',
    shortTag: 'Audience 02',
    summary:
      'Universities and student clubs partnering for experiential Delhi immersion cohorts, workshops, and chapter activations.',
    metricBadge: '45+ Chapters',
    targetRoute: '/campus',
    connectedIds: ['core-hub', 'init-immersion', 'init-governance'],
    audiences: ['colleges'],
  },
  {
    id: 'aud-brands',
    kind: 'audience',
    label: 'Companies & Partners',
    shortTag: 'Audience 03',
    summary:
      'Industry leaders, recruiters, and partner brands engaging through Leader Talks, collaborative casing challenges, and Blueprint Syndicate.',
    metricBadge: '120+ Showcases',
    targetRoute: '/partners',
    connectedIds: ['core-hub', 'init-events', 'init-startup'],
    audiences: ['brands'],
  },
  {
    id: 'aud-communities',
    kind: 'audience',
    label: 'Communities & Founders',
    shortTag: 'Audience 04',
    summary:
      'Aspiring entrepreneurs, theatre artists, and chapter volunteers building startups, creative collectives, and city meetups.',
    metricBadge: '15,000+ Connections',
    targetRoute: '/opportunities',
    connectedIds: ['core-hub', 'init-startup', 'init-nutrients', 'init-governance'],
    audiences: ['communities'],
  },

  // Center Hub
  {
    id: 'core-hub',
    kind: 'core',
    label: 'InteractUp Ecosystem',
    shortTag: 'Central Atlas',
    summary:
      'A 100% free-for-students digital and on-ground ecosystem uniting communication labs, institutional immersion, founder networks, and community governance.',
    metricBadge: '14+ Initiatives',
    targetRoute: '/impact',
    connectedIds: [
      'aud-students',
      'aud-colleges',
      'aud-brands',
      'aud-communities',
      'init-fluency',
      'init-booth',
      'init-immersion',
      'init-startup',
      'init-nutrients',
      'init-wellness',
      'init-events',
      'init-governance',
    ],
    audiences: ['students', 'colleges', 'brands', 'communities'],
  },

  // Right Column: Verified Ecosystem Pillars & Initiatives
  {
    id: 'init-fluency',
    kind: 'initiative',
    label: 'Fluency & Debate Chapters',
    shortTag: 'Communication',
    summary:
      'Certified Fluency Coaching, Mrs. Shukla’s Mon/Wed Fluency Chapters, Impromptu Debates, and JAM 2.0 Speaking Clashes.',
    metricBadge: 'Mon / Wed Slots',
    targetRoute: '/opportunities',
    connectedIds: ['core-hub', 'aud-students'],
    audiences: ['students'],
    externalUrl: OFFICIAL_LINKS.fluencyCoachingForm,
  },
  {
    id: 'init-booth',
    kind: 'initiative',
    label: '30s Speaker Booth & Streaks',
    shortTag: 'Skill Passport',
    summary:
      'Impromptu 30-second speech diagnostic paired with the Bronze 2 → Gold 1 Certificate Streak Ladder and LinkedIn Post Builder.',
    metricBadge: '6 Streak Tiers',
    targetRoute: '/passport',
    connectedIds: ['core-hub', 'aud-students'],
    audiences: ['students'],
  },
  {
    id: 'init-immersion',
    kind: 'initiative',
    label: 'Delhi Immersion Program',
    shortTag: 'Campus Connect',
    summary:
      'Institutional 2–7+ day New Delhi program combining 10 Mind Games arenas, workshops, sightseeing exposure, and cohort budgeting.',
    metricBadge: '10 Mind Games',
    targetRoute: '/campus',
    connectedIds: ['core-hub', 'aud-colleges'],
    audiences: ['colleges'],
  },
  {
    id: 'init-startup',
    kind: 'initiative',
    label: 'Startup & Blueprint Syndicate',
    shortTag: 'Ventures',
    summary:
      'MVP testing, co-founder matchmaking, venture pitch decks, and collaborative brand casing challenges.',
    metricBadge: 'Venture Track',
    targetRoute: '/partners',
    connectedIds: ['core-hub', 'aud-brands', 'aud-communities'],
    audiences: ['brands', 'communities'],
    externalUrl: OFFICIAL_LINKS.blueprintSyndicateForm,
  },
  {
    id: 'init-nutrients',
    kind: 'initiative',
    label: 'Mind Nutrients & Theatre',
    shortTag: 'Peer Circles',
    summary:
      'Invite-only 6–7 peer weekly intellectual circles alongside the Weirdo Theatre Collective for expressive confidence.',
    metricBadge: '6–7 Peer Pods',
    targetRoute: '/opportunities',
    connectedIds: ['core-hub', 'aud-communities'],
    audiences: ['communities', 'students'],
    externalUrl: OFFICIAL_LINKS.mindNutrientsForm,
  },
  {
    id: 'init-wellness',
    kind: 'initiative',
    label: 'Connect Circle & Pro Groups',
    shortTag: 'Wellness & Peers',
    summary:
      'Connect Circle Wellness Mixers plus focused MBA and Non-MBA Professionals Groups for organic networking.',
    metricBadge: '98% Anxiety Drop',
    targetRoute: '/opportunities',
    connectedIds: ['core-hub', 'aud-students'],
    audiences: ['students', 'communities'],
    externalUrl: OFFICIAL_LINKS.connectCircleForm,
  },
  {
    id: 'init-events',
    kind: 'initiative',
    label: 'Leader Talks & Showcases',
    shortTag: 'Event Vault',
    summary:
      'Sessions featuring leaders from Bain & Company, Paytm, Volvo India, plus Mock Press and Bangalore City Chapter meetups.',
    metricBadge: '120+ Showcases',
    targetRoute: '/events',
    connectedIds: ['core-hub', 'aud-brands'],
    audiences: ['brands', 'students', 'communities'],
  },
  {
    id: 'init-governance',
    kind: 'initiative',
    label: 'Core Committee & Impact',
    shortTag: 'Governance',
    summary:
      'National Core Committee (Tenure 2026–2027) led by 9 student leaders, NGO volunteering track, and verified national impact metrics.',
    metricBadge: '2026–27 Tenure',
    targetRoute: '/impact',
    connectedIds: ['core-hub', 'aud-colleges', 'aud-communities'],
    audiences: ['colleges', 'communities', 'students'],
  },
];

export const VERIFIED_LEADER_MENTIONS = [
  'VP, Bain & Company',
  'VP, Paytm',
  'HR Lead, Volvo India',
  'Agam Agarwal',
  'Rajeev Tiwari',
  'Darpan Vashishtha',
  'CA & CFA Elite Panel',
];

export const FEATURED_SHOWCASES: EventItem[] = [
  {
    id: 'home-evt-fluency',
    title: "Mrs. Shukla's Fluency Chapters: Mon/Wed Slots Open",
    kind: 'announcement',
    speakerOrHost: 'Mrs. Shukla',
    roleOrOrg: 'InteractUp Fluency Chapter',
    dateLabel: 'Mon & Wed · Weekly',
    city: 'Online / Community',
    summary:
      'Guided fluency & articulation sessions focused on breaking hesitation, structuring impromptu answers, and building stage presence.',
    isUpcoming: true,
    actionLabel: 'Book Slot Allocation',
    actionUrl: OFFICIAL_LINKS.fluencyCoachingForm,
  },
  {
    id: 'home-evt-bangalore',
    title: 'Connect Circle: City Chapter Bangalore Meetup',
    kind: 'announcement',
    speakerOrHost: 'InteractUp Bengaluru Chapter',
    roleOrOrg: 'Connect Circle',
    dateLabel: 'City Chapter',
    city: 'Bengaluru',
    summary:
      'In-person Connect Circle mixer bringing student builders and young professionals together for authentic peer networking and wellness dialogue.',
    isUpcoming: true,
    actionLabel: 'Request Invite',
    actionUrl: OFFICIAL_LINKS.connectCircleForm,
  },
  {
    id: 'home-evt-debates',
    title: 'Impromptu Debates & Stage Presence Showcase',
    kind: 'debate',
    speakerOrHost: 'InteractUp Arena',
    roleOrOrg: 'Active Competition',
    dateLabel: 'Active Showcase',
    city: 'National / Online',
    summary:
      'High-energy impromptu speaking and structured debate clash designed to sharpen thinking on your feet and count toward Streak promotions.',
    isUpcoming: true,
    actionLabel: 'Apply & Register',
    actionUrl: OFFICIAL_LINKS.whatsappCommunity,
  },
  {
    id: 'home-evt-bain',
    title: 'Leader Talk: Strategy, Consulting & Executive Presence',
    kind: 'leader-talk',
    speakerOrHost: 'VP, Bain & Company',
    roleOrOrg: 'Bain & Company',
    dateLabel: 'Leader Talk Archive',
    city: 'National Broadcast',
    summary:
      'Inside top-tier management consulting problem solving, structured communication, and transitioning from campus to leadership.',
    isUpcoming: false,
    actionLabel: 'Join Community',
    actionUrl: OFFICIAL_LINKS.whatsappCommunity,
  },
];

export const COMMAND_ACTIONS: CommandAction[] = [
  {
    id: 'cmd-home',
    title: 'Ecosystem Home',
    subtitle: 'Overview, audience router & interactive Ecosystem Atlas',
    group: 'Navigation',
    route: '/',
    keywords: ['home', 'atlas', 'overview', 'start'],
  },
  {
    id: 'cmd-opportunities',
    title: 'Opportunity Hub & Circle Finder',
    subtitle: 'Browse 14+ initiatives or take the 3-step match quiz',
    group: 'Navigation',
    route: '/opportunities',
    keywords: ['opportunities', 'matchmaker', 'circle', 'fluency', 'connect', 'theatre', 'mba'],
  },
  {
    id: 'cmd-passport',
    title: 'Growth Passport & 30s Speaker Booth',
    subtitle: 'Practice impromptu speaking, track streaks & build LinkedIn posts',
    group: 'Navigation',
    route: '/passport',
    keywords: ['passport', 'booth', 'speaker', 'streak', 'bronze', 'gold', 'linkedin'],
  },
  {
    id: 'cmd-events',
    title: 'Event Explorer & Leader Talks',
    subtitle: 'Upcoming showcases, Bangalore meetup, Mock Press & speaker archive',
    group: 'Navigation',
    route: '/events',
    keywords: ['events', 'gallery', 'announcements', 'bain', 'paytm', 'volvo', 'jam'],
  },
  {
    id: 'cmd-campus',
    title: 'Campus Connect & Delhi Immersion',
    subtitle: '10 Mind Games, itinerary, Cohort Budget Estimator & proposals',
    group: 'Navigation',
    route: '/campus',
    keywords: ['campus', 'college', 'university', 'immersion', 'delhi', 'budget', 'mind games'],
  },
  {
    id: 'cmd-partners',
    title: 'Brand Partnerships & Startup Launchpad',
    subtitle: 'Sponsor showcases, Blueprint Syndicate, MVP testing & pitch decks',
    group: 'Navigation',
    route: '/partners',
    keywords: ['partners', 'brands', 'startup', 'blueprint', 'pitch', 'cofounder'],
  },
  {
    id: 'cmd-impact',
    title: 'Impact Dashboard & Core Committee',
    subtitle: '5,000+ builders, 2026–2027 committee & NGO volunteering benefits',
    group: 'Navigation',
    route: '/impact',
    keywords: ['impact', 'committee', 'volunteer', 'ngo', 'megha', 'metrics'],
  },
  {
    id: 'cmd-whatsapp',
    title: 'Join Official InteractUp WhatsApp Community',
    subtitle: 'Direct community group for students & builders',
    group: 'Quick Actions',
    externalUrl: OFFICIAL_LINKS.whatsappCommunity,
    keywords: ['whatsapp', 'join', 'community', 'chat'],
  },
  {
    id: 'cmd-partner-wa',
    title: 'Message Partnerships & Volunteering Desk',
    subtitle: 'Direct WhatsApp (+91 83838 48516) for institutions & sponsors',
    group: 'Quick Actions',
    externalUrl: OFFICIAL_LINKS.partnershipWhatsApp,
    keywords: ['contact', 'whatsapp', 'sponsor', 'volunteer', 'college'],
  },
];
