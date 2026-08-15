import { TemperamentType } from "@/data/temperament/temperament-types";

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

export interface TemperamentResult {
  gapjaLabel: string;
  temperament: TemperamentType;
}
