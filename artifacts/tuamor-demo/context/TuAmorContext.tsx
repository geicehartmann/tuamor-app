import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { TuAmorLetter } from '@/constants/colors';
import {
  DAY_TO_LETTER,
  DIMENSIONS,
  FeelingOption,
  GestureItem,
} from '@/data/tuamorData';

const STORAGE_KEY = '@tuamor_demo_state_v2';
export const INITIAL_DEMO_DAY = 4;
export const MAX_FREE_MONTHS_PER_YEAR = 3;

export interface CompletedGestureRecord {
  id: string;
  day: number;
  letter: TuAmorLetter;
  title: string;
  feeling?: FeelingOption;
}

interface PersistedState {
  day: number;
  streakDays: number;
  affectionPoints: number;
  completedToday: boolean;
  gestureIndices: Record<TuAmorLetter, number>;
  lastFeeling: FeelingOption;
  completedHistory: CompletedGestureRecord[];
  selectedPlan: 'premium' | 'free' | null;
  neighborsReady: number;
  earnedMonthsThisYear: number;
}

const INITIAL_STATE: PersistedState = {
  day: INITIAL_DEMO_DAY,
  streakDays: INITIAL_DEMO_DAY,
  affectionPoints: 120,
  completedToday: false,
  gestureIndices: { T: 0, U: 0, A: 0, M: 0, O: 0, R: 0 },
  lastFeeling: 'Gostoso',
  completedHistory: [
    {
      id: 'hist-1',
      day: 1,
      letter: 'T',
      title: DIMENSIONS.T.gestures[0].title,
      feeling: 'Leve',
    },
    {
      id: 'hist-2',
      day: 2,
      letter: 'U',
      title: DIMENSIONS.U.gestures[0].title,
      feeling: 'Gostoso',
    },
    {
      id: 'hist-3',
      day: 3,
      letter: 'A',
      title: DIMENSIONS.A.gestures[1].title,
      feeling: 'Gostoso',
    },
  ],
  selectedPlan: null,
  neighborsReady: 1,
  earnedMonthsThisYear: 0,
};

interface TuAmorContextValue {
  userName: string;
  day: number;
  streakDays: number;
  affectionPoints: number;
  completedToday: boolean;
  currentLetter: TuAmorLetter;
  currentGesture: GestureItem;
  litLettersCount: number;
  lastFeeling: FeelingOption;
  completedHistory: CompletedGestureRecord[];
  selectedPlan: 'premium' | 'free' | null;
  lastPointsEarned: number;
  neighborsReady: number;
  earnedMonthsThisYear: number;
  swapGesture: (letter?: TuAmorLetter) => void;
  completeCurrentGesture: () => void;
  setLastFeeling: (feeling: FeelingOption) => void;
  setSelectedPlan: (plan: 'premium' | 'free') => void;
  setDemoDay: (newDay: number) => void;
  addSimulatedNeighbor: () => {
    completedRound: boolean;
    reachedLimit: boolean;
  };
  resetNeighborsAfterCelebration: () => void;
  resetDemo: () => void;
  getGestureForLetter: (letter: TuAmorLetter) => GestureItem;
}

const TuAmorContext = createContext<TuAmorContextValue | null>(null);

export function TuAmorProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(INITIAL_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (!active || !raw) return;
        const parsed = JSON.parse(raw) as Partial<PersistedState>;
        setState((prev) => ({
          ...prev,
          ...parsed,
          gestureIndices: {
            ...prev.gestureIndices,
            ...(parsed.gestureIndices ?? {}),
          },
        }));
      })
      .catch(() => {
        // Fallback silently to initial demo state
      })
      .finally(() => {
        if (active) setHydrated(true);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state)).catch(() => {});
  }, [state, hydrated]);

  const currentLetter: TuAmorLetter = DAY_TO_LETTER[state.day] ?? 'A';

  const getGestureForLetter = (letter: TuAmorLetter): GestureItem => {
    const dim = DIMENSIONS[letter];
    const idx = (state.gestureIndices[letter] ?? 0) % dim.gestures.length;
    return dim.gestures[idx];
  };

  const currentGesture = getGestureForLetter(currentLetter);

  const litLettersCount = useMemo(() => {
    if (state.day <= 1) return 1;
    if (state.day === 2) return 2;
    if (state.day === 3 || state.day === 4) return 3;
    if (state.day === 5) return 4;
    if (state.day === 6) return 5;
    return 6;
  }, [state.day]);

  const swapGesture = (letter?: TuAmorLetter) => {
    const target = letter ?? currentLetter;
    setState((prev) => {
      const listLen = DIMENSIONS[target].gestures.length;
      const nextIdx = ((prev.gestureIndices[target] ?? 0) + 1) % listLen;
      return {
        ...prev,
        gestureIndices: {
          ...prev.gestureIndices,
          [target]: nextIdx,
        },
      };
    });
  };

  const completeCurrentGesture = () => {
    setState((prev) => {
      const activeLetter = DAY_TO_LETTER[prev.day] ?? 'A';
      const dim = DIMENSIONS[activeLetter];
      const idx = (prev.gestureIndices[activeLetter] ?? 0) % dim.gestures.length;
      const doneGesture = dim.gestures[idx];
      const nextDay = Math.min(7, prev.day + 1);
      const nextStreak = prev.streakDays + 1;
      const nextPoints = prev.affectionPoints + 15;

      const record: CompletedGestureRecord = {
        id: `hist-${Date.now().toString()}-${Math.random().toString(36).slice(2, 6)}`,
        day: prev.day,
        letter: activeLetter,
        title: doneGesture.title,
        feeling: prev.lastFeeling,
      };

      return {
        ...prev,
        day: nextDay,
        streakDays: nextStreak,
        affectionPoints: nextPoints,
        completedToday: true,
        completedHistory: [record, ...prev.completedHistory],
      };
    });
  };

  const setLastFeeling = (feeling: FeelingOption) => {
    setState((prev) => {
      const updatedHistory = prev.completedHistory.map((item, idx) =>
        idx === 0 ? { ...item, feeling } : item
      );
      return {
        ...prev,
        lastFeeling: feeling,
        completedHistory: updatedHistory,
      };
    });
  };

  const setSelectedPlan = (plan: 'premium' | 'free') => {
    setState((prev) => ({
      ...prev,
      selectedPlan: plan,
    }));
  };

  const setDemoDay = (newDay: number) => {
    const clamped = Math.max(1, Math.min(7, newDay));
    setState((prev) => ({
      ...prev,
      day: clamped,
      streakDays: clamped,
      affectionPoints: 60 + clamped * 15,
      completedToday: false,
    }));
  };

  const addSimulatedNeighbor = () => {
    if (state.earnedMonthsThisYear >= MAX_FREE_MONTHS_PER_YEAR) {
      return { completedRound: false, reachedLimit: true };
    }
    const nextNeighbors = Math.min(3, state.neighborsReady + 1);
    const completedRound = nextNeighbors >= 3;
    const nextMonths = completedRound
      ? Math.min(MAX_FREE_MONTHS_PER_YEAR, state.earnedMonthsThisYear + 1)
      : state.earnedMonthsThisYear;
    const reachedLimit = nextMonths >= MAX_FREE_MONTHS_PER_YEAR;

    setState((prev) => {
      if (prev.earnedMonthsThisYear >= MAX_FREE_MONTHS_PER_YEAR) return prev;
      const updatedNeighbors = Math.min(3, prev.neighborsReady + 1);
      const finished = updatedNeighbors >= 3;
      const updatedMonths = finished
        ? Math.min(MAX_FREE_MONTHS_PER_YEAR, prev.earnedMonthsThisYear + 1)
        : prev.earnedMonthsThisYear;
      return {
        ...prev,
        neighborsReady: updatedNeighbors,
        earnedMonthsThisYear: updatedMonths,
      };
    });

    return { completedRound, reachedLimit };
  };

  const resetNeighborsAfterCelebration = () => {
    setState((prev) => {
      if (prev.earnedMonthsThisYear >= MAX_FREE_MONTHS_PER_YEAR) {
        return prev;
      }
      return {
        ...prev,
        neighborsReady: 0,
      };
    });
  };

  const resetDemo = () => {
    setState(INITIAL_STATE);
    AsyncStorage.removeItem(STORAGE_KEY).catch(() => {});
  };

  const value: TuAmorContextValue = {
    userName: 'Ana',
    day: state.day,
    streakDays: state.streakDays,
    affectionPoints: state.affectionPoints,
    completedToday: state.completedToday,
    currentLetter,
    currentGesture,
    litLettersCount,
    lastFeeling: state.lastFeeling,
    completedHistory: state.completedHistory,
    selectedPlan: state.selectedPlan,
    lastPointsEarned: 15,
    neighborsReady: state.neighborsReady,
    earnedMonthsThisYear: state.earnedMonthsThisYear,
    swapGesture,
    completeCurrentGesture,
    setLastFeeling,
    setSelectedPlan,
    setDemoDay,
    addSimulatedNeighbor,
    resetNeighborsAfterCelebration,
    resetDemo,
    getGestureForLetter,
  };

  return <TuAmorContext.Provider value={value}>{children}</TuAmorContext.Provider>;
}

export function useTuAmor(): TuAmorContextValue {
  const ctx = useContext(TuAmorContext);
  if (!ctx) {
    throw new Error('useTuAmor must be used within a TuAmorProvider');
  }
  return ctx;
}
