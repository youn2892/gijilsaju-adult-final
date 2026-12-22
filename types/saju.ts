import type { Force } from "@/data/forces/forces";

export type Gender = "male" | "female";

export type Calendar = "solar" | "lunar";

export interface BirthInput {
  /** 양력 또는 음력 (입력한 날짜의 기준) */
  calendar: Calendar;
  /** 음력일 때 윤달 여부 */
  isLeapMonth: boolean;
  year: string;
  month: string;
  day: string;
  gender: Gender;
  birthHour: string;
  birthMinute: string;
  timeUnknown: boolean;
}

export interface ForceResult {
  force: Force;
}
