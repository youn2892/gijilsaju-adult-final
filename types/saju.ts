import type { Force } from "@/data/forces/forces";

export type Gender = "male" | "female";

export interface BirthInput {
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
