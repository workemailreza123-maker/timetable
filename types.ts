
export interface Period {
  start: string;
  end: string;
  code: string;
  name: string;
  teacher: string;
  room: string;
  type: string;
}

export type Timetable = Record<number, Period[]>;

export enum Tab {
  OVERVIEW = 'overview',
  SCHEDULE = 'schedule'
}

export interface CurrentStatus {
  currentPeriod: Period | null;
  nextPeriod: Period | null;
  status: 'before' | 'during' | 'after' | 'weekend';
  progress: number;
  remainingMinutes: number;
}
