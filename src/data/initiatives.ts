import { OFFICIAL_LINKS } from '@/data/ecosystem';
import type {
  CircleFinderSelection,
  CircleQuizStep,
  Initiative,
  InitiativeCategory,
  StreakTier,
} from '@/types';

/**
 * Verified certificate streak ladder tiers (preserves rank on loss).
 */
export const STREAK_TIERS: StreakTier[] = [
  'NEWCOMER',
  'BRONZE 2',
  'BRONZE 1',
  'SILVER 2',
  'SILVER 1',
  'GOLD 2',
  'GOLD 1',
];

export interface StreakTierMeta {
  tier: StreakTier;
  subtitle: string;
  minWinsHint: string;
  accent: 'neutral' | 'amber' | 'indigo' | 'emerald';
}

export const STREAK_TIER_META: Record<StreakTier, StreakTierMeta> = {
  NEWCOMER: {
    tier: 'NEWCOMER',
    subtitle: 'Starting line — complete your first showcase or speaking challenge',
    minWinsHint: '0 wins',
    accent: 'neutral',
  },
  'BRONZE 2': {
    tier: 'BRONZE 2',
    subtitle: 'Bronze Medal Level 2 — stage ice broken',
    minWinsHint: '1 win',
    accent: 'amber',
  },
  'BRONZE 1': {
    tier: 'BRONZE 1',
    subtitle: 'Bronze Medal Level 1 — consistent communicator',
    minWinsHint: '2 wins',
    accent: 'amber',
  },
  'SILVER 2': {
    tier: 'SILVER 2',
    subtitle: 'Silver Medal Level 2 — confident impromptu speaker',
    minWinsHint: '3 wins',
    accent: 'indigo',
  },
  'SILVER 1': {
    tier: 'SILVER 1',
    subtitle: 'Silver Medal Level 1 — debate & casing contender',
    minWinsHint: '4 wins',
    accent: 'indigo',
  },
  'GOLD 2': {
    tier: 'GOLD 2',
    subtitle: 'Gold Medal Level 2 — Inner Circle showcase leader',
    minWinsHint: '5 wins',
    accent: 'emerald',
  },
  'GOLD 1': {
    tier: 'GOLD 1',
    subtitle: 'Gold Medal Level 1 (Max) — verified ecosystem champion',
    minWinsHint: '6+ wins',
    accent: 'emerald',
  },
};

export const INITIATIVE_CATEGORY_LABELS: Record<'all' | InitiativeCategory, string> = {
  all: 'All Tracks',
  fluency: 'Fluency & Speaking',
  wellness: 'Wellness & Circles',
  leadership: 'Casing & Mind Nutrients',
  startup: 'Startups & Syndicate',
  theatre: 'Theatre & Arts',
  professionals: 'MBA & Pro Groups',
  immersion: 'Campus Immersion',
};

/**
 * Verified InteractUp initiatives replacing the legacy 9-card Application Portal,
 * /nutrients, and /matchmaker static links.
 */
export const INITIATIVES: Initiative[] = [
  {
    id: 'fluency-coaching',
    title: 'Certified Fluency Coaching',
    tagline: "Mrs. Shweta Shukla's weekly 4-person small-group fluency chapters",
    description:
      'Interactive, small-group sessions led by certified trainer Mrs. Shweta Shukla to eliminate public speaking anxiety and stage fear. Batches are capped at 4 peers so every speaker receives direct, actionable coaching.',
    category: 'fluency',
    targetAudiences: ['students'],
    cadence: 'Mon / Wed open slots · Weekly batches',
    format: 'Free Community',
    status: 'open-slots',
    highlights: [
      '4-peer micro-batches for personal feedback',
      'Led by certified trainer Mrs. Shweta Shukla',
      'Zero stage-fright environment for students & freshers',
    ],
    externalUrl: OFFICIAL_LINKS.fluencyCoachingForm,
    ctaLabel: 'Apply for Mon/Wed Batch',
    recommendedRoute: '/opportunities',
  },
  {
    id: 'impromptu-debates-jam',
    title: 'Impromptu Debates, JAM 2.0 & Stage Presence',
    tagline: 'Weekend active showcases, Mock Press clashes, and 2-minute challenges',
    description:
      'Get a surprise prompt, structure your point in 2 minutes, and claim verified Streak Ladder progress. Includes JAM 2.0 speaking clashes and Mock Press panels across active chapters.',
    category: 'fluency',
    targetAudiences: ['students', 'communities'],
    cadence: 'Every Weekend · Live Showcases',
    format: 'Free Community',
    status: 'active',
    highlights: [
      'Direct gateway to Certificate Streak Ladder promotions',
      'Supportive peer scoring and constructive feedback',
      'Rehearse beforehand in the 30-Second Speaker Booth',
    ],
    externalUrl: OFFICIAL_LINKS.whatsappCommunity,
    ctaLabel: 'Join Weekend Showcase',
    recommendedRoute: '/passport',
  },
  {
    id: 'connect-circle',
    title: 'Connect Circle Wellness Mixer',
    tagline: 'Curated 10–12 peer circles for emotional support & authentic friendships',
    description:
      'Virtual and chapter wellness circles where peers share university bottlenecks, career anxieties, and real milestones in a judgment-free environment with bonding games and genuine support.',
    category: 'wellness',
    targetAudiences: ['students', 'communities'],
    cadence: 'Weekly curated mixers · 10–12 peers',
    format: 'Free Community',
    status: 'active',
    highlights: [
      'Safe, non-transactional 10–12 peer wellness pods',
      'Guided bonding activities and open check-ins',
      'Part of the 98% member confidence-gain footprint',
    ],
    externalUrl: OFFICIAL_LINKS.connectCircleForm,
    ctaLabel: 'Register for Connect Circle',
    recommendedRoute: '/opportunities',
  },
  {
    id: 'mind-nutrients',
    title: 'Mind Nutrients Peer Network',
    tagline: 'Invite-only 6–7 peer intellectual hub for 10-minute framework teaching',
    description:
      'Every week, groups of 6–7 student builders pick complex modern topics (operations, casing frameworks, startup models, valuation) to study independently and teach peers in 10 minutes.',
    category: 'leadership',
    targetAudiences: ['students', 'communities'],
    cadence: 'Weekly 6–7 peer micro-sharing pods',
    format: 'Invite-Only',
    status: 'invite-only',
    highlights: [
      'Refines rapid thought structuring under strict timers',
      'Accelerates upskilling by teaching others what you learn',
      'Builds lasting, zero-jealousy professional networks',
    ],
    externalUrl: OFFICIAL_LINKS.mindNutrientsForm,
    ctaLabel: 'Apply for Invite Allocation',
    recommendedRoute: '/opportunities',
  },
  {
    id: 'soft-skills-casing',
    title: 'Collaborative Soft Skills Casing Challenge',
    tagline: 'Solve real business & social case studies in friendly teams of 3',
    description:
      'Collaborate in balanced 3-member teams to tackle practical business, operations, and social case challenges—sharpening executive communication and team leadership.',
    category: 'leadership',
    targetAudiences: ['students', 'brands'],
    cadence: 'Ongoing · Friendly 3-person pods',
    format: 'Free Community',
    status: 'active',
    highlights: [
      'Hands-on business and social problem solving',
      'Build active communication & structured case delivery',
      'Great prep for MBA, consulting, and product roles',
    ],
    externalUrl: OFFICIAL_LINKS.whatsappCommunity,
    ctaLabel: 'Enter Casing Challenge',
    recommendedRoute: '/events',
  },
  {
    id: 'startup-blueprint-syndicate',
    title: 'Startup Launchpad & Blueprint Syndicate',
    tagline: 'Co-create venture ideas, test MVPs, and match with co-founders',
    description:
      'Early-stage founder check-ins and the Blueprint Syndicate partner track for MVP validation, marketing strategy checks, co-founder matchmaking, and venture pitch deck submissions.',
    category: 'startup',
    targetAudiences: ['communities', 'brands', 'students'],
    cadence: 'Weekly venture check-ins & pitch reviews',
    format: 'Free Community',
    status: 'active',
    highlights: [
      'Co-founder matchmaking with vetted student builders',
      'Structured MVP & go-to-market peer critiques',
      'Direct pitch deck intake via Blueprint Syndicate',
    ],
    externalUrl: OFFICIAL_LINKS.blueprintSyndicateForm,
    ctaLabel: 'Submit Pitch / Apply',
    recommendedRoute: '/partners',
  },
  {
    id: 'weirdo-theatre',
    title: 'Weirdo Theatre Collective',
    tagline: 'Script-reading, improv, and live acting meetups for fearless expression',
    description:
      'Our creative theatre collective built for scriptwriters, actors, and curious builders to expand vocal projection, emotional range, and spontaneous stage presence.',
    category: 'theatre',
    targetAudiences: ['students', 'communities'],
    cadence: 'Weekend script-reading & acting meetups',
    format: 'Free Community',
    status: 'active',
    highlights: [
      'Volunteer for writing, script-reading & live acting',
      'Improv exercises that eliminate speaking stiffness',
      'Open to beginners and experienced creatives alike',
    ],
    externalUrl: OFFICIAL_LINKS.weirdoTheatreForm,
    ctaLabel: 'Join Theatre Collective',
    recommendedRoute: '/opportunities',
  },
  {
    id: 'professionals-mba',
    title: 'Professionals Group (MBA & Finance)',
    tagline: 'City networking meetups for MBA, CA, CFA, and finance peers',
    description:
      'Connect with MBA candidates, CAs, and finance professionals across local city chapters for CV directories, valuation discussions, and organic career referrals.',
    category: 'professionals',
    targetAudiences: ['students', 'communities'],
    cadence: 'Bi-weekly city meetups & panels',
    format: 'Free Community',
    status: 'active',
    highlights: [
      'City chapter meetups (including Bangalore & Delhi NCR)',
      'Peer CV reviews, finance casing & career strategy',
      'Ego-free networking beyond LinkedIn cold DMs',
    ],
    externalUrl: OFFICIAL_LINKS.professionalsMbaForm,
    ctaLabel: 'Join MBA / Finance Circle',
    recommendedRoute: '/events',
  },
  {
    id: 'professionals-non-mba',
    title: 'Professionals Group (Non-MBA)',
    tagline: 'Cross-functional builders in tech, design, operations & early careers',
    description:
      'Dedicated peer network for non-MBA working professionals and final-year builders across engineering, product, marketing, and operations.',
    category: 'professionals',
    targetAudiences: ['students', 'communities'],
    cadence: 'Bi-weekly peer circles & city mixers',
    format: 'Free Community',
    status: 'active',
    highlights: [
      'Cross-industry peer mentorship across tech & ops',
      'Practical soft-skills and leadership progression',
      'Access to 45+ active InteractUp chapters',
    ],
    externalUrl: OFFICIAL_LINKS.professionalsNonMbaForm,
    ctaLabel: 'Join Non-MBA Circle',
    recommendedRoute: '/events',
  },
  {
    id: 'linkedin-branding',
    title: 'LinkedIn Personal Branding Accelerator',
    tagline: 'Structured reach & selfless networking program (Paid Lifetime Access)',
    description:
      'For builders ready to go beyond free community circles with a structured personal branding playbook to accelerate LinkedIn reach and authentic inbound connections. Note: Unlike our 100% free student initiatives, this external track offers paid lifetime access.',
    category: 'professionals',
    targetAudiences: ['students', 'communities'],
    cadence: 'Self-paced · Lifetime access track',
    format: 'Institutional',
    status: 'active',
    highlights: [
      'External personal branding & content growth playbook',
      'Pairs directly with your Passport LinkedIn Post Builder',
      'Transparently marked as paid lifetime access',
    ],
    externalUrl: OFFICIAL_LINKS.linkedInBranding,
    ctaLabel: 'Explore Branding Program',
    recommendedRoute: '/passport',
  },
  {
    id: 'whatsapp-official',
    title: 'InteractUp Official WhatsApp Lounge',
    tagline: 'Central hub for 5,000+ builders, debate slots & city meetups',
    description:
      'The main real-time entry point of the InteractUp ecosystem—get instant announcements for Mon/Wed fluency batches, weekend debates, Leader Talks, and city chapter meetups.',
    category: 'fluency',
    targetAudiences: ['students', 'communities'],
    cadence: 'Daily updates · Weekend live rounds',
    format: 'Free Community',
    status: 'active',
    highlights: [
      '5,000+ active student & young professional builders',
      'First access to weekend debate & Mock Press slots',
      '100% free entry point to every core circle',
    ],
    externalUrl: OFFICIAL_LINKS.whatsappCommunity,
    ctaLabel: 'Join Official WhatsApp',
    recommendedRoute: '/opportunities',
  },
  {
    id: 'university-immersion',
    title: 'University Immersion Program (New Delhi)',
    tagline: '2–7+ day institutional cohorts with 10 Mind Games & corporate exposure',
    description:
      'Flagship institutional immersion in New Delhi combining soft-skills pedagogy, 10 Mind Games simulations across Strategy, Tech & Leadership, cultural sightseeing, and transparent cohort budgeting.',
    category: 'immersion',
    targetAudiences: ['colleges', 'students'],
    cadence: 'Modular 2–7+ day university cohorts',
    format: 'Institutional',
    status: 'active',
    highlights: [
      '10 Mind Games arenas for cohorts of 15–120 students',
      'Interactive Cohort Budget Estimator on Campus Connect',
      'Tailored proposals for colleges & student councils',
    ],
    externalUrl: OFFICIAL_LINKS.partnershipWhatsApp,
    ctaLabel: 'Connect on WhatsApp Desk',
    recommendedRoute: '/campus',
  },
];

/**
 * Exact 3-step Circle Finder quiz matching https://www.interactup.in/matchmaker.
 */
export const CIRCLE_QUIZ_STEPS: CircleQuizStep[] = [
  {
    id: 'profile',
    question: '1. What is your current profile?',
    options: [
      { id: 'student', label: 'College / University Student' },
      { id: 'mba-ca', label: 'MBA Student, CA, or Finance Professional' },
      { id: 'founder', label: 'Early Stage Founder or Entrepreneur' },
      { id: 'corporate', label: 'General Corporate Working Professional' },
      { id: 'creative', label: 'Creative Writer, Actor, or Artist' },
    ],
  },
  {
    id: 'priority',
    question: '2. What is your highest upskilling priority?',
    options: [
      { id: 'speaking', label: 'Impromptu Speaking, Stage Fear & Fluency' },
      { id: 'branding', label: 'Personal Branding & LinkedIn Networks' },
      { id: 'wellness', label: 'Mental Wellness, Support & True Friends' },
      { id: 'casing', label: 'Corporate Casing, Excel & Valuation Modelling' },
      { id: 'startup', label: 'Pitching Startups & Raising Venture Funding' },
    ],
  },
  {
    id: 'commitment',
    question: '3. What is your weekly commitment capability?',
    options: [
      { id: 'consistent', label: 'Highly consistent: Active weekly meetings' },
      { id: 'flexible', label: 'Flexible: Bi-weekly workshops & panels' },
      { id: 'casual', label: 'Casual: Weekend debates & open DMs' },
    ],
  },
];

export interface CircleRecommendation {
  initiative: Initiative;
  matchScore: number;
  rationale: string;
}

/**
 * Deterministic scoring engine mapping the 3-step Circle Finder answers
 * to the top 3 verified InteractUp initiatives with clear rationales.
 */
export function getCircleRecommendations(
  selection: CircleFinderSelection,
): CircleRecommendation[] {
  const scores: Record<string, { score: number; reasons: string[] }> = {};
  for (const item of INITIATIVES) {
    scores[item.id] = { score: 0, reasons: [] };
  }

  const boost = (id: string, points: number, reason: string) => {
    if (!scores[id]) return;
    scores[id].score += points;
    if (reason && !scores[id].reasons.includes(reason)) {
      scores[id].reasons.push(reason);
    }
  };

  // Profile weights
  switch (selection.profile) {
    case 'student':
      boost('fluency-coaching', 4, 'Tailored for students conquering stage anxiety');
      boost('impromptu-debates-jam', 3, 'Built for campus speakers & weekend showcases');
      boost('connect-circle', 2, 'Strong peer support network for university life');
      break;
    case 'mba-ca':
      boost('professionals-mba', 5, 'Direct peer fit for MBA, CA & finance professionals');
      boost('mind-nutrients', 4, 'Covers valuation, operations & casing frameworks');
      boost('soft-skills-casing', 3, 'Team case studies sharpen executive delivery');
      break;
    case 'founder':
      boost('startup-blueprint-syndicate', 5, 'Designed for early-stage founders & MVP pitches');
      boost('mind-nutrients', 3, 'Peer teaching on startup models & strategy');
      boost('professionals-non-mba', 2, 'Cross-functional builder network');
      break;
    case 'corporate':
      boost('professionals-non-mba', 5, 'Peer circle for corporate builders across functions');
      boost('soft-skills-casing', 3, 'Collaborative business problem solving');
      boost('linkedin-branding', 2, 'Accelerate career reach and industry visibility');
      break;
    case 'creative':
      boost('weirdo-theatre', 5, 'Creative home for writers, actors & performers');
      boost('impromptu-debates-jam', 3, 'Expressive stage showcases & Mock Press');
      boost('connect-circle', 2, 'Supportive circle for authentic expression');
      break;
  }

  // Priority weights
  switch (selection.priority) {
    case 'speaking':
      boost('fluency-coaching', 6, 'Small 4-person batches target fluency & stage fear');
      boost('impromptu-debates-jam', 5, 'Weekend 2-minute rounds build real stage poise');
      boost('weirdo-theatre', 3, 'Theatre improv strengthens vocal confidence');
      break;
    case 'branding':
      boost('linkedin-branding', 6, 'Directly focused on LinkedIn growth & networking');
      boost('whatsapp-official', 3, 'Active community for organic collaborations');
      boost('professionals-mba', 2, 'City chapter visibility with peers');
      boost('professionals-non-mba', 2, 'Cross-industry peer visibility');
      break;
    case 'wellness':
      boost('connect-circle', 7, 'Curated 10–12 peer emotional wellness circles');
      boost('weirdo-theatre', 3, 'Expressive group bonding and creative release');
      boost('whatsapp-official', 2, 'Friendly, zero-ego daily community check-ins');
      break;
    case 'casing':
      boost('mind-nutrients', 6, 'Weekly peer teaching on casing & valuation models');
      boost('soft-skills-casing', 6, '3-person pods solving real business case challenges');
      boost('professionals-mba', 3, 'Peer group for finance & consulting prep');
      break;
    case 'startup':
      boost('startup-blueprint-syndicate', 7, 'MVP validation, co-founder match & pitch deck track');
      boost('mind-nutrients', 3, 'Study and teach startup models in 10 minutes');
      boost('soft-skills-casing', 2, 'Practice pitching structured business solutions');
      break;
  }

  // Commitment weights
  switch (selection.commitment) {
    case 'consistent':
      boost('fluency-coaching', 3, 'Matches weekly Mon/Wed batch cadence');
      boost('mind-nutrients', 3, 'Fits weekly 6–7 peer micro-sharing schedule');
      boost('connect-circle', 2, 'Weekly recurring wellness pods');
      break;
    case 'flexible':
      boost('professionals-mba', 3, 'Bi-weekly panels & city meetups fit flexible schedules');
      boost('professionals-non-mba', 3, 'Bi-weekly mixers fit busy work weeks');
      boost('soft-skills-casing', 2, 'Ongoing 3-person pods with flexible coordination');
      break;
    case 'casual':
      boost('impromptu-debates-jam', 4, 'Drop into weekend debates whenever available');
      boost('whatsapp-official', 4, 'Open daily DMs and weekend announcements');
      boost('weirdo-theatre', 3, 'Casual weekend script & improv meetups');
      break;
  }

  return INITIATIVES.filter((item) => item.id !== 'university-immersion')
    .map((initiative) => {
      const entry = scores[initiative.id];
      const rationale =
        entry.reasons.slice(0, 2).join(' · ') ||
        'Balanced match across InteractUp’s free builder tracks.';
      return {
        initiative,
        matchScore: entry.score,
        rationale,
      };
    })
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 3);
}

/**
 * Curated impromptu prompts for the 30-Second Speaker Booth.
 */
export const SPEAKER_PROMPTS: string[] = [
  'If you could add one mandatory practical course to every college degree in India, what would it be and why?',
  'Is networking on LinkedIn overrated compared to small, honest peer circles? Take a clear side in 30 seconds.',
  'Pitch a micro-startup that solves one annoying daily problem on your campus in under 30 seconds.',
  'What is one mistake you made in public speaking or teamwork that actually made you sharper?',
  'AI can write essays and slides in seconds—what human communication skill becomes 10x more valuable now?',
  'Convince a skeptical teammate in 30 seconds to join a weekend debate even though they have stage fear.',
  'Should early-stage founders optimize for viral hype first or 10 deeply loyal users? Defend your stance.',
  'Describe a leader or mentor whose feedback changed how you carry yourself in a room.',
];

export type LinkedInAccomplishmentId =
  | 'fluency'
  | 'streak'
  | 'casing'
  | 'wellness'
  | 'startup';

export interface LinkedInAccomplishmentOption {
  id: LinkedInAccomplishmentId;
  label: string;
  buildPost: (winSentence: string, tierLabel: string) => string;
}

export const LINKEDIN_ACCOMPLISHMENT_OPTIONS: LinkedInAccomplishmentOption[] = [
  {
    id: 'fluency',
    label: 'Completed weekly Fluency Debate Session',
    buildPost: (win) =>
      [
        'UNLOCKED: Impromptu Speaking Milestone at InteractUp!',
        '',
        'I used to feel real stage anxiety when handed a microphone. Today, I made a breakthrough:',
        `→ "${win}"`,
        '',
        'Weekly small-group fluency coaching batches with Mrs. Shweta Shukla are transforming my speaking confidence. With 4 peers in a batch, everyone gets focused, ego-free feedback.',
        '',
        'Best of all? Core student initiatives are 100% free and supportive for students, MBAs, CAs, and creatives.',
        '',
        'Consistent upskilling starts by showing up.',
        '',
        '#InteractUp #PublicSpeaking #StageFear #Confidence #StudentBuilders',
      ].join('\n'),
  },
  {
    id: 'streak',
    label: 'Unlocked verified Streak Rewards Certificate',
    buildPost: (win, tierLabel) =>
      [
        `SECURED: ${tierLabel} on the InteractUp Streak Ladder!`,
        '',
        'Consistency beats intensity. I just locked in a new milestone on the InteractUp Certificate Streak system:',
        `→ "${win}"`,
        '',
        'The best part of the ladder? Losses pause your streak without wiping out your achieved rank—removing the fear of failure and rewarding continuous practice.',
        '',
        'If you want an ego-free, supportive circle to practice impromptu speaking and case solving, let’s connect!',
        '',
        '#SoftSkills #CareerGrowth #Discipline #Networking #InteractUp',
      ].join('\n'),
  },
  {
    id: 'casing',
    label: 'Solved a corporate case study casing challenge',
    buildPost: (win) =>
      [
        'CASE STUDY CHALLENGE: Solved!',
        '',
        'Today, I collaborated in a 3-person team of student builders to crack a practical casing challenge inside InteractUp:',
        `→ "${win}"`,
        '',
        'No transactional networking here—just structured operations casework, active communication, and friendly peer feedback alongside peers from MBA, CA, and tech streams.',
        '',
        '#Casing #Operations #MBA #ProblemSolving #InteractUp',
      ].join('\n'),
  },
  {
    id: 'wellness',
    label: 'Shared a wellness milestone in Connect Circle',
    buildPost: (win) =>
      [
        'STRANGERS BECOME ALLIES: Inside Connect Circle',
        '',
        'We talk constantly about CVs and career sprints, but emotional resilience is the real foundation. Today inside Connect Circle:',
        `→ "${win}"`,
        '',
        'Curated circles of 10–12 peers discussing campus bottlenecks, career anxieties, and wins in a judgment-free space.',
        '',
        'No masks. Just real human support.',
        '',
        '#MentalHealth #SupportCircles #Wellness #StudentLife #InteractUp',
      ].join('\n'),
  },
  {
    id: 'startup',
    label: 'Pitched a co-created startup idea at Hub',
    buildPost: (win) =>
      [
        'PITCH INITIATED: InteractUp Startup Check-Ins',
        '',
        'We tested, iterated, and pitched our early-stage startup concept to fellow builders inside InteractUp Launchpad:',
        `→ "${win}"`,
        '',
        'From MVP strategy check-sheets to Blueprint Syndicate co-founder matchmaking, it is all about turning ideas into measurable execution.',
        '',
        '#Startup #Entrepreneurship #Builders #Launchpad #InteractUp',
      ].join('\n'),
  },
];
