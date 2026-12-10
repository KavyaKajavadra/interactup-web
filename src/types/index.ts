/**
 * Shared TypeScript contracts for the InteractUp ecosystem.
 * Maintained by Kavya (Product & Frontend Lead).
 * Neel and Yash import from '@/types' to ensure strict cross-module consistency.
 */

export type OwnerId = 'kavya' | 'neel' | 'yash';

export type AudienceId = 'students' | 'colleges' | 'brands' | 'communities';

export type RoutePath =
  | '/'
  | '/opportunities'
  | '/events'
  | '/passport'
  | '/campus'
  | '/partners'
  | '/impact';

export interface RouteMeta {
  path: RoutePath;
  label: string;
  shortLabel: string;
  description: string;
  owner: OwnerId;
  audiences: AudienceId[];
  filePath: string;
}

/* ============================================================================
 * KAVYA — Homepage, Audience Pathways, Ecosystem Visualization & Command Palette
 * ========================================================================== */

export interface AudiencePathway {
  id: AudienceId;
  label: string;
  headline: string;
  summary: string;
  primaryCtaLabel: string;
  primaryRoute: RoutePath;
  secondaryCtaLabel: string;
  secondaryUrl: string;
  keyHighlights: string[];
  accentTone: 'indigo' | 'emerald' | 'amber' | 'neutral';
}

export type EcosystemNodeKind = 'audience' | 'core' | 'initiative';

export interface EcosystemNode {
  id: string;
  kind: EcosystemNodeKind;
  label: string;
  shortTag: string;
  summary: string;
  metricBadge: string;
  targetRoute: RoutePath;
  connectedIds: string[];
  audiences: AudienceId[];
  externalUrl?: string;
}

export interface CommandAction {
  id: string;
  title: string;
  subtitle: string;
  group: 'Navigation' | 'Audiences' | 'Initiatives' | 'Quick Actions';
  route?: RoutePath;
  externalUrl?: string;
  keywords: string[];
}

/* ============================================================================
 * NEEL — Opportunity Hub, Circle Finder, Growth Passport & Speaker Booth
 * ========================================================================== */

export type InitiativeCategory =
  | 'fluency'
  | 'wellness'
  | 'leadership'
  | 'startup'
  | 'theatre'
  | 'professionals'
  | 'immersion';

export interface Initiative {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: InitiativeCategory;
  targetAudiences: AudienceId[];
  cadence: string;
  format: 'Free Community' | 'Invite-Only' | 'Institutional';
  status: 'active' | 'open-slots' | 'invite-only';
  highlights: string[];
  externalUrl: string;
  ctaLabel: string;
  recommendedRoute: RoutePath;
}

export interface CircleQuizOption {
  id: string;
  label: string;
  description?: string;
}

export interface CircleQuizStep {
  id: 'profile' | 'priority' | 'commitment';
  question: string;
  options: CircleQuizOption[];
}

export interface CircleFinderSelection {
  profile: string;
  priority: string;
  commitment: string;
}

export type StreakTier =
  | 'NEWCOMER'
  | 'BRONZE 2'
  | 'BRONZE 1'
  | 'SILVER 2'
  | 'SILVER 1'
  | 'GOLD 2'
  | 'GOLD 1';

export interface SpeechSelfEvaluation {
  checkedIds: string[];
  score: number;
  total: number;
  manualNotes?: string;
  submittedAt: string;
}

export interface SpeechSessionResult {
  id: string;
  promptTopic: string;
  durationSec: number;
  wordCount: number;
  wpm: number;
  fillerCount: number;
  transcript: string;
  usedFallbackTimer: boolean;
  completedAt: string;
  selfEvaluation?: SpeechSelfEvaluation;
}

export interface StreakWinEntry {
  id: string;
  category: string;
  details: string;
  proofLink?: string;
  loggedAt: string;
  dateKey: string;
  tierAwarded: StreakTier;
}

export interface PassportState {
  streakCount: number;
  currentTier: StreakTier;
  savedInitiativeIds: string[];
  boothSessions: SpeechSessionResult[];
  completedMilestones: string[];
  lastWinDate?: string;
  lastWinTimestamp?: number;
  winHistory?: StreakWinEntry[];
}

/* ============================================================================
 * YASH — Events, Campus Connect, Partnerships, Impact & Core Committee
 * ========================================================================== */

export type EventKind =
  | 'leader-talk'
  | 'debate'
  | 'workshop'
  | 'announcement'
  | 'reel';

export interface EventItem {
  id: string;
  title: string;
  kind: EventKind;
  speakerOrHost: string;
  roleOrOrg: string;
  dateLabel: string;
  city: string;
  summary: string;
  isUpcoming: boolean;
  actionLabel: string;
  actionUrl: string;
}

export type MindGameTrack =
  | 'Strategy & Logic'
  | 'Technical & Market'
  | 'Leadership & Ethics';

export interface MindGameArena {
  id: string;
  title: string;
  track: MindGameTrack;
  summary: string;
  competencyOutcome: string;
}

export interface SightseeingDestination {
  id: string;
  name: string;
  zone: string;
  learningHighlight: string;
  isExtended: boolean;
}

export interface ItineraryDay {
  dayNumber: number;
  label: string;
  title: string;
  focus: string;
  modules: string[];
}

export interface CohortBudgetInput {
  cohortSize: number; // 15 to 120
  durationDays: number; // 2 to 7
}

export interface ProposalBriefForm {
  institutionName: string;
  coordinatorName: string;
  officialEmail: string;
  phoneOrWhatsApp: string;
  cohortSize: number;
  preferredMonth: string;
}

export interface PartnershipTrack {
  id: string;
  title: string;
  audienceFit: string;
  deliverables: string[];
  ctaLabel: string;
}

export interface CommitteeMember {
  id: string;
  name: string;
  role: string;
  tenure: string;
  isPresident?: boolean;
  focusArea: string;
}

export interface CommitteePrivilege {
  id: string;
  title: string;
  summary: string;
}

export interface ImpactMetric {
  id: string;
  value: string;
  label: string;
  detail: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  context: string;
}
