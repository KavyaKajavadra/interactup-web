/**
 * YASH'S DATA CONTRACT FILE
 * Verified Events, Campus Immersion (Mind Games, Sightseeing, Itinerary),
 * Brand Partnerships, Core Committee (2026–2027), Impact & Testimonials.
 */
import { OFFICIAL_LINKS } from '@/data/ecosystem';
import type {
  CommitteeMember,
  CommitteePrivilege,
  EventItem,
  ItineraryDay,
  MindGameArena,
  PartnershipTrack,
  SightseeingDestination,
  Testimonial,
} from '@/types';

export const EVENTS_STUB: EventItem[] = [
  // Upcoming & Announcements
  {
    id: 'evt-fluency-chapters',
    title: "Mrs. Shukla's Fluency Chapters: Mon/Wed Slots Open",
    kind: 'announcement',
    speakerOrHost: 'Mrs. Shukla',
    roleOrOrg: 'Lead Fluency Mentor, InteractUp',
    dateLabel: 'Every Mon & Wed • Open Slots',
    city: 'Online (Live)',
    summary:
      'Structured twice-weekly fluency chapters focused on articulation, structured thinking, and eliminating hesitation in front of live peer groups.',
    isUpcoming: true,
    actionLabel: 'Book Slot Allocation',
    actionUrl: OFFICIAL_LINKS.fluencyCoachingForm,
  },
  {
    id: 'evt-bangalore-meetup',
    title: 'Connect Circle: City Chapter Bangalore Meetup',
    kind: 'announcement',
    speakerOrHost: 'Bangalore Chapter Team',
    roleOrOrg: 'InteractUp City Chapters',
    dateLabel: 'Upcoming City Chapter',
    city: 'Bengaluru',
    summary:
      'In-person Connect Circle chapter meetup uniting students, builders, and early-career professionals in Bengaluru for organic networking and peer mixers.',
    isUpcoming: true,
    actionLabel: 'Request Invite',
    actionUrl: OFFICIAL_LINKS.connectCircleForm,
  },
  {
    id: 'evt-5000-builders',
    title: 'InteractUp Crosses 5,000 Confident Builders',
    kind: 'announcement',
    speakerOrHost: 'InteractUp Ecosystem',
    roleOrOrg: 'National Community Milestone',
    dateLabel: 'Community Milestone • 2026',
    city: 'Pan-India (45+ Chapters)',
    summary:
      'Over 5,000 students and young professionals have joined InteractUp across 45+ chapters and 120+ live showcases—100% free for student builders.',
    isUpcoming: true,
    actionLabel: 'Join Official WhatsApp',
    actionUrl: OFFICIAL_LINKS.whatsappCommunity,
  },

  // Active Competitions & Workshops
  {
    id: 'evt-impromptu-debates',
    title: 'Impromptu Debates & Stage Presence',
    kind: 'workshop',
    speakerOrHost: 'InteractUp Debate Arena',
    roleOrOrg: 'Active Competition',
    dateLabel: 'Weekly Live Showcase',
    city: 'Online & Chapters',
    summary:
      'High-energy impromptu speaking and structured rebuttal rounds designed to help students think on their feet and build stage command.',
    isUpcoming: true,
    actionLabel: 'Apply Now & Register',
    actionUrl: OFFICIAL_LINKS.whatsappCommunity,
  },
  {
    id: 'evt-wellness-mixer',
    title: 'Connect Circle Wellness Mixer',
    kind: 'workshop',
    speakerOrHost: 'Connect Circle Hosts',
    roleOrOrg: 'Wellness & Peer Support',
    dateLabel: 'Bi-Weekly Cohort',
    city: 'Online & City Chapters',
    summary:
      'Low-pressure peer mixers supporting student mental clarity, authentic conversation, and anxiety reduction across campus cohorts.',
    isUpcoming: true,
    actionLabel: 'Register for Mixer',
    actionUrl: OFFICIAL_LINKS.connectCircleForm,
  },
  {
    id: 'evt-casing-challenge',
    title: 'Collaborative Soft Skills Casing Challenge',
    kind: 'workshop',
    speakerOrHost: 'InteractUp Case Guild',
    roleOrOrg: 'Active Competition',
    dateLabel: 'Monthly Showcase',
    city: 'Pan-India',
    summary:
      'Team-based communication and business casing challenge where builders solve real-world scenarios and pitch structured recommendations.',
    isUpcoming: true,
    actionLabel: 'Apply Now & Register',
    actionUrl: OFFICIAL_LINKS.whatsappCommunity,
  },

  // 7 Verified Leader Talks
  {
    id: 'evt-lt-bain',
    title: 'Consulting Clarity & Executive Presence',
    kind: 'leader-talk',
    speakerOrHost: 'VP, Bain & Company',
    roleOrOrg: 'Bain & Company',
    dateLabel: 'Leader Talk Archive',
    city: 'National Live',
    summary:
      'Inside how top management consulting leaders structure ambiguous problems, communicate with C-suite clarity, and evaluate young talent.',
    isUpcoming: false,
    actionLabel: 'Join Community for Next Talk',
    actionUrl: OFFICIAL_LINKS.whatsappCommunity,
  },
  {
    id: 'evt-lt-paytm',
    title: 'Scaling Product & Leadership in Indian Fintech',
    kind: 'leader-talk',
    speakerOrHost: 'VP, Paytm',
    roleOrOrg: 'Paytm',
    dateLabel: 'Leader Talk Archive',
    city: 'National Live',
    summary:
      'Practical lessons on high-velocity product execution, stakeholder alignment, and building resilience as an early-career builder.',
    isUpcoming: false,
    actionLabel: 'Join Community for Next Talk',
    actionUrl: OFFICIAL_LINKS.whatsappCommunity,
  },
  {
    id: 'evt-lt-volvo',
    title: 'What Enterprise HR Looks For Beyond Resumes',
    kind: 'leader-talk',
    speakerOrHost: 'HR Lead, Volvo India',
    roleOrOrg: 'Volvo India',
    dateLabel: 'Leader Talk Archive',
    city: 'National Live',
    summary:
      'Candid breakdown of communication signals, cultural adaptability, and interview confidence from an enterprise talent leader.',
    isUpcoming: false,
    actionLabel: 'Join Community for Next Talk',
    actionUrl: OFFICIAL_LINKS.whatsappCommunity,
  },
  {
    id: 'evt-lt-agam',
    title: 'Founder Mindset & High-Agency Communication',
    kind: 'leader-talk',
    speakerOrHost: 'Agam Agarwal',
    roleOrOrg: 'Industry Leader & Speaker',
    dateLabel: 'Leader Talk Archive',
    city: 'National Live',
    summary:
      'How students can transition from passive learners to high-agency builders through deliberate public speaking and peer accountability.',
    isUpcoming: false,
    actionLabel: 'Join Community for Next Talk',
    actionUrl: OFFICIAL_LINKS.whatsappCommunity,
  },
  {
    id: 'evt-lt-rajeev',
    title: 'Career Navigation & Strategic Storytelling',
    kind: 'leader-talk',
    speakerOrHost: 'Rajeev Tiwari',
    roleOrOrg: 'Leadership Mentor',
    dateLabel: 'Leader Talk Archive',
    city: 'National Live',
    summary:
      'Crafting an authentic personal narrative for placements, leadership roles, and cross-functional teams.',
    isUpcoming: false,
    actionLabel: 'Join Community for Next Talk',
    actionUrl: OFFICIAL_LINKS.whatsappCommunity,
  },
  {
    id: 'evt-lt-darpan',
    title: 'Building Momentum From Campus to Industry',
    kind: 'leader-talk',
    speakerOrHost: 'Darpan Vashishtha',
    roleOrOrg: 'Industry Leader & Speaker',
    dateLabel: 'Leader Talk Archive',
    city: 'National Live',
    summary:
      'Actionable frameworks for turning campus initiatives and community leadership into long-term career leverage.',
    isUpcoming: false,
    actionLabel: 'Join Community for Next Talk',
    actionUrl: OFFICIAL_LINKS.whatsappCommunity,
  },
  {
    id: 'evt-lt-ca-cfa',
    title: 'Finance, Markets & Analytical Rigor Panel',
    kind: 'leader-talk',
    speakerOrHost: 'CA & CFA Elite Panel',
    roleOrOrg: 'Finance & Advisory Leaders',
    dateLabel: 'Leader Talk Archive',
    city: 'National Live',
    summary:
      'Demystifying finance careers, analytical communication, and high-stakes presentation skills with chartered and CFA charterholders.',
    isUpcoming: false,
    actionLabel: 'Join Community for Next Talk',
    actionUrl: OFFICIAL_LINKS.whatsappCommunity,
  },

  // Debates, Mock Press & JAM 2.0
  {
    id: 'evt-mock-press-samay',
    title: 'Mock Press: Samay Raina Edition',
    kind: 'reel',
    speakerOrHost: 'InteractUp Stage Collective',
    roleOrOrg: 'Mock Press Showcase',
    dateLabel: 'Featured Reel & Clip',
    city: 'Live Showcase',
    summary:
      'Rapid-fire press conference simulation testing wit, composure under pressure, and spontaneous audience engagement.',
    isUpcoming: false,
    actionLabel: 'Join Next Showcase',
    actionUrl: OFFICIAL_LINKS.whatsappCommunity,
  },
  {
    id: 'evt-mock-press-rahul',
    title: 'Mock Press: Rahul Gandhi Edition',
    kind: 'reel',
    speakerOrHost: 'InteractUp Stage Collective',
    roleOrOrg: 'Mock Press Showcase',
    dateLabel: 'Featured Reel & Clip',
    city: 'Live Showcase',
    summary:
      'Policy and public-discourse press simulation challenging speakers to defend positions with poise and structured arguments.',
    isUpcoming: false,
    actionLabel: 'Join Next Showcase',
    actionUrl: OFFICIAL_LINKS.whatsappCommunity,
  },
  {
    id: 'evt-jam-1',
    title: 'JAM 2.0 Speaking Clash — Round 1',
    kind: 'debate',
    speakerOrHost: 'InteractUp Debate Arena',
    roleOrOrg: 'Just-A-Minute Clash',
    dateLabel: 'Debate & Battle Archive',
    city: 'Online & Chapters',
    summary:
      '60-second non-stop speaking battle with live interruptions for hesitation, repetition, or deviation—sharpening rapid fluency.',
    isUpcoming: false,
    actionLabel: 'Compete in Next JAM',
    actionUrl: OFFICIAL_LINKS.whatsappCommunity,
  },
  {
    id: 'evt-jam-2',
    title: 'JAM 2.0 Speaking Clash — Round 2',
    kind: 'debate',
    speakerOrHost: 'InteractUp Debate Arena',
    roleOrOrg: 'Just-A-Minute Clash',
    dateLabel: 'Debate & Battle Archive',
    city: 'Online & Chapters',
    summary:
      'Championship-round JAM 2.0 clash featuring top streak-ladder speakers battling for Bronze-to-Gold recognition.',
    isUpcoming: false,
    actionLabel: 'Compete in Next JAM',
    actionUrl: OFFICIAL_LINKS.whatsappCommunity,
  },
];

export const MIND_GAMES_STUB: MindGameArena[] = [
  {
    id: 'mg-build-pressure',
    title: 'Build Under Pressure',
    track: 'Technical & Market',
    summary:
      'Timed product and prototype sprint where student teams scope, design, and pitch a working solution under shifting constraints.',
    competencyOutcome: 'Rapid execution & structured technical storytelling',
  },
  {
    id: 'mg-market-pulse',
    title: 'The Market Pulse',
    track: 'Technical & Market',
    summary:
      'Live market-simulation arena where cohorts react to macroeconomic shocks, pricing shifts, and competitor moves in real time.',
    competencyOutcome: 'Commercial acumen & data-backed decision making',
  },
  {
    id: 'mg-digital-sprint',
    title: 'Digital & Tech Sprint',
    track: 'Technical & Market',
    summary:
      'Cross-functional digital transformation challenge solving real distribution, growth, and user-adoption bottlenecks.',
    competencyOutcome: 'Product thinking & digital go-to-market fluency',
  },
  {
    id: 'mg-resource-matrix',
    title: 'Resource Allocation Matrix',
    track: 'Strategy & Logic',
    summary:
      'Multi-round capital and time allocation simulation testing prioritization when every team faces competing high-value targets.',
    competencyOutcome: 'Strategic prioritization & analytical clarity',
  },
  {
    id: 'mg-crisis-negotiation',
    title: 'Crisis Negotiation Table',
    track: 'Strategy & Logic',
    summary:
      'High-stakes multi-party negotiation simulation where cohorts must broker durable agreements without leaking leverage.',
    competencyOutcome: 'Persuasion, active listening & conflict resolution',
  },
  {
    id: 'mg-game-theory',
    title: 'Game Theory & Tradeoffs',
    track: 'Strategy & Logic',
    summary:
      'Iterative strategy arena exploring cooperation, signaling, and competitive equilibrium across campus teams.',
    competencyOutcome: 'Second-order thinking & structured logic',
  },
  {
    id: 'mg-case-sprint',
    title: 'Analytical Case Sprint',
    track: 'Strategy & Logic',
    summary:
      'Condensed consulting-style case breakdown moving from raw problem statement to executive recommendation in 45 minutes.',
    competencyOutcome: 'MECE structuring & crisp executive delivery',
  },
  {
    id: 'mg-boardroom-dilemma',
    title: 'Boardroom Dilemma Lab',
    track: 'Leadership & Ethics',
    summary:
      'Executive role-play confronting realistic governance, stakeholder trust, and ethical tradeoffs with live peer questioning.',
    competencyOutcome: 'Ethical judgment & composed leadership presence',
  },
  {
    id: 'mg-civic-impact',
    title: 'Civic & Community Impact Pitch',
    track: 'Leadership & Ethics',
    summary:
      'Teams design measurable social-impact interventions grounded in New Delhi’s civic and institutional landscape.',
    competencyOutcome: 'Empathy-driven leadership & public articulation',
  },
  {
    id: 'mg-campus-alliance',
    title: 'Cross-Campus Alliance Challenge',
    track: 'Leadership & Ethics',
    summary:
      'Collaborative leadership finale uniting mixed student squads to coordinate roles, manage dissent, and deliver on stage.',
    competencyOutcome: 'Team cohesion & high-trust delegation',
  },
];

export const SIGHTSEEING_STUB: SightseeingDestination[] = [
  // Core Destinations
  {
    id: 'dest-india-gate',
    name: 'India Gate & Kartavya Path',
    zone: 'Central Delhi',
    learningHighlight: 'Evening civic walk, national heritage context & cohort reflection circle.',
    isExtended: false,
  },
  {
    id: 'dest-qutub',
    name: 'Qutub Minar Heritage Complex',
    zone: 'South Delhi',
    learningHighlight: 'Architectural history immersion & group storytelling exercises.',
    isExtended: false,
  },
  {
    id: 'dest-red-fort',
    name: 'Red Fort & Old Delhi Heritage',
    zone: 'Old Delhi',
    learningHighlight: 'Cultural immersion through historic trade corridors and heritage landmarks.',
    isExtended: false,
  },
  // 7 Expandable Destinations (Verified from original site)
  {
    id: 'dest-connaught-place',
    name: 'Connaught Place',
    zone: 'Central Business District',
    learningHighlight: 'Commercial hub exploration, retail observation & urban brand study.',
    isExtended: true,
  },
  {
    id: 'dest-janpath',
    name: 'Janpath Market',
    zone: 'Central Delhi',
    learningHighlight: 'Street-level negotiation, micro-entrepreneurship & cultural craft.',
    isExtended: true,
  },
  {
    id: 'dest-sangrahalaya',
    name: 'Pradhanmantri Sangrahalaya',
    zone: 'Teen Murti Marg',
    learningHighlight: 'Interactive governance & post-independence leadership museum experience.',
    isExtended: true,
  },
  {
    id: 'dest-national-museum',
    name: 'National Museum',
    zone: 'Janpath',
    learningHighlight: 'Curated civilizational exhibits connecting history to modern Indian identity.',
    isExtended: true,
  },
  {
    id: 'dest-dilli-haat',
    name: 'Dilli Haat',
    zone: 'INA, South Delhi',
    learningHighlight: 'Pan-India artisan showcase, regional cuisines & cultural exchange.',
    isExtended: true,
  },
  {
    id: 'dest-lodhi-garden',
    name: 'Lodhi Garden',
    zone: 'Lutyens’ Delhi',
    learningHighlight: 'Outdoor peer mindfulness walk & informal founder/mentor fireside.',
    isExtended: true,
  },
  {
    id: 'dest-purana-qila',
    name: 'Purana Qila & Rajghat',
    zone: 'Central / Yamuna Corridor',
    learningHighlight: 'Reflective leadership walk grounding ethics and civic purpose.',
    isExtended: true,
  },
];

export const ITINERARY_STUB: ItineraryDay[] = [
  {
    dayNumber: 1,
    label: 'Day 1',
    title: 'Day 1 — Arrival, Pedagogy Orientation & Ice-Breaker Simulations',
    focus: 'Establishing cohort trust, baseline communication diagnostics, and Delhi orientation.',
    modules: [
      'Cohort check-in, welcome briefing & institutional expectations alignment',
      'Experiential communication workshop & stage-fear diagnostic rounds',
      'Strategy & Logic Mind Games opener (Resource Allocation & Crisis Table)',
      'Evening Central Delhi heritage walk & peer reflection circle',
    ],
  },
  {
    dayNumber: 2,
    label: 'Day 2',
    title: 'Day 2 — Market Mastery, Mind Games & Grand Finale',
    focus: 'High-intensity Technical & Market simulations, leadership labs, and stage finale.',
    modules: [
      'Technical & Market Mind Games (Build Under Pressure, The Market Pulse, Digital & Tech Sprint)',
      'Leadership & Ethics Boardroom Dilemma Lab with live jury feedback',
      'Grand Finale team pitches, streak recognition & institutional debrief',
      'Cultural evening exposure at Dilli Haat or Connaught Place',
    ],
  },
  {
    dayNumber: 3,
    label: 'Day 3 (Standard Check-Out)',
    title: 'Day 3 — Synthesis, Certification & Standard Check-Out',
    focus: 'Consolidating learning outcomes, peer feedback, and formal cohort wrap-up.',
    modules: [
      'Morning reflection roundtable & personal action-plan mapping',
      'Participation certification & institutional outcome summary handover',
      'Standard check-out and coordinated departure logistics',
    ],
  },
  {
    dayNumber: 4,
    label: 'Extendable Days (Day 3–7+)',
    title: 'Extendable Days (Day 3–7+) — Corporate Exposure & Deep Delhi Trail',
    focus: 'Optional multi-day institutional extension tailored to university academic goals.',
    modules: [
      'Pradhanmantri Sangrahalaya & National Museum guided leadership trail',
      'Industry / startup ecosystem visits & practitioner Q&A sessions',
      'Extended Lodhi Garden, Purana Qila & Rajghat reflective modules',
      'Custom faculty-aligned capstone presentations & cohort showcase',
    ],
  },
];

export const IMMERSION_PEDAGOGY = [
  {
    id: 'ped-experiential',
    title: 'Experiential Simulation-First',
    detail:
      'Students learn by navigating live market shocks, boardroom dilemmas, and timed stage pitches—never passive slide lectures.',
  },
  {
    id: 'ped-communication',
    title: 'Stage Command & Fluency',
    detail:
      'Every participant practices structured articulation, rebuttal poise, and executive presence in supportive peer cohorts.',
  },
  {
    id: 'ped-exposure',
    title: 'New Delhi Institutional Exposure',
    detail:
      'Combines national heritage, governance museums, and commercial hubs into a cohesive, faculty-friendly academic immersion.',
  },
];

export const IMMERSION_COVERAGE = [
  'Structured Mind Games facilitation & simulation materials',
  'Guided New Delhi academic & cultural exposure circuits',
  'Cohort accommodation & local transit coordination',
  'Institutional learning-outcome summary & certificates',
  'Dedicated cohort coordinator & safety oversight',
  'Custom pre-departure faculty briefing & schedule alignment',
];

export const IMMERSION_OUTCOMES = [
  'Measurable reduction in stage anxiety and impromptu speaking hesitation',
  'Stronger cross-team collaboration under time and resource constraints',
  'Practical exposure to market dynamics, ethical tradeoffs, and civic leadership',
  'Verifiable portfolio artifacts and cohort-level engagement reporting for faculty',
];

export const PARTNERSHIP_TRACKS_STUB: PartnershipTrack[] = [
  {
    id: 'track-casing',
    title: 'Sponsored Soft Skills & Casing Challenges',
    audienceFit: 'Consulting, Fintech, Consumer & Enterprise Talent Teams',
    deliverables: [
      'Co-branded problem statement across 5,000+ active student builders',
      'Multi-round structured pitch evaluation & live finale showcase',
      'Direct visibility into top performers on the Certificate Streak Ladder',
    ],
    ctaLabel: 'Sponsor a Challenge',
  },
  {
    id: 'track-leader-talks',
    title: 'Leader Talks & Executive Firesides',
    audienceFit: 'VPs, HR Leads, Founders & Domain Experts',
    deliverables: [
      'Moderated national live session alongside Bain, Paytm & Volvo India caliber peers',
      'Curated Q&A with ambitious undergraduates and MBA/Non-MBA professionals',
      'Post-session highlight distribution across InteractUp Event Vault & WhatsApp',
    ],
    ctaLabel: 'Host a Leader Talk',
  },
  {
    id: 'track-chapters',
    title: 'Campus & City Chapter Activations',
    audienceFit: 'Youth Brands, EdTech, Communities & Ecosystem Enablers',
    deliverables: [
      'On-ground integration across 45+ campus and city chapters (including Bengaluru & Delhi)',
      'Custom workshops, Connect Circle mixers, or JAM 2.0 speaking battles',
      'Authentic peer-led community distribution with zero spam',
    ],
    ctaLabel: 'Activate Chapters',
  },
  {
    id: 'track-blueprint',
    title: 'Blueprint Syndicate & Venture Partnerships',
    audienceFit: 'Accelerators, Angels, Startup Studios & Early-Stage Founders',
    deliverables: [
      'Access to Startup Launchpad cohorts for MVP testing & early user feedback',
      'Co-founder matchmaking and venture pitch deck reviews',
      'Direct submission pipeline via Blueprint Syndicate Partners',
    ],
    ctaLabel: 'Partner With Syndicate',
  },
];

export const STARTUP_CHECKIN_GUIDELINES = [
  {
    id: 'sc-mvp',
    title: 'MVP Testing',
    detail:
      'Put early product builds in front of 5,000+ candid student builders for rapid usability, positioning, and pricing feedback.',
  },
  {
    id: 'sc-cofounder',
    title: 'Co-Founder Matchmaking',
    detail:
      'Connect with complementary operators—tech, growth, storytelling, and operations—vetted through active community participation.',
  },
  {
    id: 'sc-pitching',
    title: 'Venture Pitching',
    detail:
      'Refine your narrative and submit your pitch deck through Blueprint Syndicate Partners for structured mentor and syndicate review.',
  },
];

export const COMMITTEE_MEMBERS_STUB: CommitteeMember[] = [
  {
    id: 'cm-megha',
    name: 'Megha',
    role: 'President',
    tenure: 'Tenure 2026–2027',
    isPresident: true,
    focusArea: 'National Strategy, Governance & Institutional Partnerships',
  },
  {
    id: 'cm-farahan',
    name: 'Farahan',
    role: 'Core Member',
    tenure: 'Tenure 2026–2027',
    focusArea: 'Chapter Operations & Builder Engagement',
  },
  {
    id: 'cm-nishita',
    name: 'Nishita',
    role: 'Core Member',
    tenure: 'Tenure 2026–2027',
    focusArea: 'Fluency Chapters & Speaker Programs',
  },
  {
    id: 'cm-indhuja',
    name: 'Indhuja',
    role: 'Core Member',
    tenure: 'Tenure 2026–2027',
    focusArea: 'Community Wellness & Connect Circle',
  },
  {
    id: 'cm-deven',
    name: 'Deven',
    role: 'Core Member',
    tenure: 'Tenure 2026–2027',
    focusArea: 'Startup Launchpad & Venture Initiatives',
  },
  {
    id: 'cm-sai',
    name: 'Sai',
    role: 'Core Member',
    tenure: 'Tenure 2026–2027',
    focusArea: 'Campus Outreach & Regional Chapters',
  },
  {
    id: 'cm-ananya',
    name: 'Ananya',
    role: 'Core Member',
    tenure: 'Tenure 2026–2027',
    focusArea: 'Content, Editorial & Showcases',
  },
  {
    id: 'cm-somyaditya',
    name: 'Somyaditya',
    role: 'Core Member',
    tenure: 'Tenure 2026–2027',
    focusArea: 'Debates, JAM 2.0 & Competitive Formats',
  },
  {
    id: 'cm-vedika',
    name: 'Vedika',
    role: 'Core Member',
    tenure: 'Tenure 2026–2027',
    focusArea: 'Events, Partnerships & Member Experience',
  },
];

export const COMMITTEE_PRIVILEGES_STUB: CommitteePrivilege[] = [
  {
    id: 'priv-offer',
    title: 'Official Executive Offer Letter',
    summary:
      'Formal appointment documentation recognizing your national leadership mandate for the 2026–2027 tenure.',
  },
  {
    id: 'priv-cert',
    title: 'Certificate of Tenure Completion',
    summary:
      'Verified credential documenting end-to-end execution across national student programs and chapters.',
  },
  {
    id: 'priv-lor',
    title: 'Letter of Recommendation',
    summary:
      'Merit-based executive recommendation supporting higher education, fellowships, and leadership roles.',
  },
  {
    id: 'priv-guild',
    title: 'InteractUp Executive Alum Guild',
    summary:
      'Lifetime entry into the alumni network of past national committee leaders, founders, and mentors.',
  },
  {
    id: 'priv-endowment',
    title: 'Board Share & 20-Year Profit Endowment',
    summary:
      'Long-term governance alignment and endowment participation reserved for committed National Core Committee stewards.',
  },
  {
    id: 'priv-fund',
    title: 'Community Fund',
    summary:
      'Dedicated operational backing to launch high-impact student initiatives, city meetups, and zero-cost programs.',
  },
  {
    id: 'priv-sovereign',
    title: 'Many More Sovereign Privileges',
    summary:
      'Priority access to Leader Talks, institutional immersion hosting, and national ecosystem decision-making.',
  },
];

export const GOODWILL_FOUNDATIONS = [
  {
    id: 'gf-free-access',
    title: '100% Free Core Student Access',
    detail:
      'Every core fluency chapter, debate arena, and peer circle remains free so financial background never gates confidence.',
  },
  {
    id: 'gf-wellness',
    title: 'Mental Clarity & Safe Stages',
    detail:
      'Constructive, anxiety-reducing environments where 98% of active members report measurable stage-fear reduction.',
  },
  {
    id: 'gf-peer-led',
    title: 'Peer-Led Accountability',
    detail:
      'Students grow faster alongside peers—through 6–7 member Mind Nutrients pods, MBA/Non-MBA groups, and city chapters.',
  },
  {
    id: 'gf-verifiable',
    title: 'Verifiable Momentum Over Hype',
    detail:
      'Structured progression from Bronze 2 to Gold 1, real casing challenges, and authentic industry mentorship.',
  },
];

export const LANDMARK_MILESTONES = [
  {
    id: 'lm-5000',
    metric: '5,000+ Builders',
    title: 'National Community Scale',
    detail:
      'Crossed 5,000+ active students and young professionals collaborating across 45+ campus and city chapters.',
  },
  {
    id: 'lm-120',
    metric: '120+ Showcases',
    title: 'Live Stages & Leader Talks',
    detail:
      'Delivered over 120 live debates, Mock Press simulations, JAM 2.0 clashes, and executive talks from Bain, Paytm & Volvo India.',
  },
  {
    id: 'lm-15000',
    metric: '15,000+ Connections',
    title: 'Organic Peer & Mentor Graph',
    detail:
      'Facilitated 15,000+ meaningful peer-to-peer and mentor connections across fluency, wellness, theatre, and startup tracks.',
  },
];

export const TESTIMONIALS_STUB: Testimonial[] = [
  {
    id: 'test-1',
    quote:
      'Walking into my first Impromptu Debate I could barely finish 20 seconds without freezing. After three weeks of Mon/Wed Fluency Chapters, I led our college case presentation.',
    author: 'Undergraduate Builder',
    context: 'Fluency Chapters & Debate Arena Participant',
  },
  {
    id: 'test-2',
    quote:
      'Connect Circle and the Bangalore chapter meetup gave me a genuinely supportive peer group—no awkward networking, just real builders helping each other grow.',
    author: 'Early-Career Professional',
    context: 'Connect Circle • City Chapter Member',
  },
  {
    id: 'test-3',
    quote:
      'Hearing directly from leaders at Bain & Company and Volvo India alongside hands-on Mock Press rounds changed how I structure every interview answer.',
    author: 'MBA & Launchpad Member',
    context: 'Leader Talks & Professionals Group',
  },
];
