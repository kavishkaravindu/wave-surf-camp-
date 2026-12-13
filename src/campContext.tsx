import { createContext, useContext } from 'react';
import { CampCohort, RoomTypeId, SkillLevelId } from './data/campData';

export interface OpenBookingOptions {
  cohortId?: string;
  roomTypeId?: RoomTypeId;
  skillLevelId?: SkillLevelId;
  guests?: number;
}

/** App-wide camp state and actions shared by every page. */
export interface CampContextValue {
  cohorts: CampCohort[];
  activeCohort: CampCohort;
  selectedCohortId: string;
  setSelectedCohortId: (id: string) => void;
  selectedLevel: SkillLevelId;
  setSelectedLevel: (level: SkillLevelId) => void;
  surferCount: number;
  openBooking: (options?: OpenBookingOptions) => void;
  openProgram: () => void;
  openStory: () => void;
}

export const CampContext = createContext<CampContextValue | null>(null);

export function useCamp(): CampContextValue {
  const value = useContext(CampContext);
  if (!value) throw new Error('useCamp must be used inside CampContext.Provider');
  return value;
}
