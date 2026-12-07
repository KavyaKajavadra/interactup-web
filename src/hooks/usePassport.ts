import { useCallback, useEffect, useState } from 'react';
import { STREAK_TIERS } from '@/data/initiatives';
import type { PassportState, SpeechSessionResult, StreakTier } from '@/types';

const STORAGE_KEY = 'interactup_growth_passport_v1';
const SYNC_EVENT = 'interactup:passport-sync';

const DEFAULT_PASSPORT: PassportState = {
  streakCount: 0,
  currentTier: 'NEWCOMER',
  savedInitiativeIds: [],
  boothSessions: [],
  completedMilestones: [],
};

function readPassportFromStorage(): PassportState {
  if (typeof window === 'undefined') return DEFAULT_PASSPORT;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PASSPORT;
    const parsed = JSON.parse(raw) as Partial<PassportState>;
    const validTier = STREAK_TIERS.includes(parsed.currentTier as StreakTier)
      ? (parsed.currentTier as StreakTier)
      : 'NEWCOMER';
    return {
      streakCount:
        typeof parsed.streakCount === 'number' && parsed.streakCount >= 0
          ? parsed.streakCount
          : 0,
      currentTier: validTier,
      savedInitiativeIds: Array.isArray(parsed.savedInitiativeIds)
        ? parsed.savedInitiativeIds.filter((id): id is string => typeof id === 'string')
        : [],
      boothSessions: Array.isArray(parsed.boothSessions)
        ? parsed.boothSessions
        : [],
      completedMilestones: Array.isArray(parsed.completedMilestones)
        ? parsed.completedMilestones.filter((m): m is string => typeof m === 'string')
        : [],
    };
  } catch {
    return DEFAULT_PASSPORT;
  }
}

function writePassportToStorage(state: PassportState) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    window.dispatchEvent(new CustomEvent(SYNC_EVENT));
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}

function deriveMilestones(state: PassportState): string[] {
  const milestones = new Set(state.completedMilestones);
  if (state.boothSessions.length >= 1) milestones.add('First 30s Speaker Lab Session');
  if (state.boothSessions.length >= 3) milestones.add('3+ Speaker Booth Drills');
  if (state.savedInitiativeIds.length >= 1) milestones.add('Shortlisted a Circle');
  if (state.currentTier !== 'NEWCOMER') milestones.add('Bronze Ladder Unlocked');
  if (
    state.currentTier === 'SILVER 2' ||
    state.currentTier === 'SILVER 1' ||
    state.currentTier === 'GOLD 2' ||
    state.currentTier === 'GOLD 1'
  ) {
    milestones.add('Silver Contender Unlocked');
  }
  if (state.currentTier === 'GOLD 2' || state.currentTier === 'GOLD 1') {
    milestones.add('Gold Leader Tier Unlocked');
  }
  return Array.from(milestones);
}

export function usePassport() {
  const [passport, setPassport] = useState<PassportState>(readPassportFromStorage);

  useEffect(() => {
    function handleSync() {
      setPassport(readPassportFromStorage());
    }
    window.addEventListener(SYNC_EVENT, handleSync);
    window.addEventListener('storage', handleSync);
    return () => {
      window.removeEventListener(SYNC_EVENT, handleSync);
      window.removeEventListener('storage', handleSync);
    };
  }, []);

  const updatePassport = useCallback(
    (updater: (prev: PassportState) => PassportState) => {
      const current = readPassportFromStorage();
      const nextRaw = updater(current);
      const next: PassportState = {
        ...nextRaw,
        completedMilestones: deriveMilestones(nextRaw),
      };
      writePassportToStorage(next);
      setPassport(next);
      return next;
    },
    [],
  );

  const toggleSaveInitiative = useCallback(
    (initiativeId: string) => {
      updatePassport((prev) => {
        const exists = prev.savedInitiativeIds.includes(initiativeId);
        const savedInitiativeIds = exists
          ? prev.savedInitiativeIds.filter((id) => id !== initiativeId)
          : [...prev.savedInitiativeIds, initiativeId];
        return { ...prev, savedInitiativeIds };
      });
    },
    [updatePassport],
  );

  const recordBoothSession = useCallback(
    (session: SpeechSessionResult) => {
      updatePassport((prev) => ({
        ...prev,
        boothSessions: [session, ...prev.boothSessions].slice(0, 20),
      }));
    },
    [updatePassport],
  );

  const recordStreakWin = useCallback(() => {
    let message = '';
    updatePassport((prev) => {
      const nextStreak = prev.streakCount + 1;
      const currentIdx = STREAK_TIERS.indexOf(prev.currentTier);
      const nextIdx = Math.min(currentIdx + 1, STREAK_TIERS.length - 1);
      const nextTier = STREAK_TIERS[nextIdx];
      message =
        nextTier === prev.currentTier
          ? `Win recorded! Max rank ${nextTier} defended. Active Streak: ${nextStreak}.`
          : `Win recorded! Promoted to ${nextTier}. Active Streak: ${nextStreak}.`;
      return {
        ...prev,
        streakCount: nextStreak,
        currentTier: nextTier,
      };
    });
    return message;
  }, [updatePassport]);

  const recordStreakLoss = useCallback(() => {
    let message = '';
    updatePassport((prev) => {
      message =
        prev.currentTier === 'NEWCOMER'
          ? 'Showcase logged as loss. Streak paused at 0—your next win promotes you to BRONZE 2.'
          : `Streak paused at 0—your achieved rank (${prev.currentTier}) stays safely locked! Win next to resume.`;
      return {
        ...prev,
        streakCount: 0,
      };
    });
    return message;
  }, [updatePassport]);

  const markMilestone = useCallback(
    (milestone: string) => {
      updatePassport((prev) => {
        if (prev.completedMilestones.includes(milestone)) return prev;
        return {
          ...prev,
          completedMilestones: [...prev.completedMilestones, milestone],
        };
      });
    },
    [updatePassport],
  );

  const resetLadderOnly = useCallback(() => {
    updatePassport((prev) => ({
      ...prev,
      streakCount: 0,
      currentTier: 'NEWCOMER',
    }));
  }, [updatePassport]);

  const clearBoothHistory = useCallback(() => {
    updatePassport((prev) => ({
      ...prev,
      boothSessions: [],
    }));
  }, [updatePassport]);

  return {
    passport,
    toggleSaveInitiative,
    recordBoothSession,
    recordStreakWin,
    recordStreakLoss,
    markMilestone,
    resetLadderOnly,
    clearBoothHistory,
  };
}
