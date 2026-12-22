import { calculateDayPillar } from "./day-pillar";
import { getTemperamentKeyFromGapja } from "@/data/temperament/gapja-temperament-map";
import { FORCES, FORCE_OF_TEMPERAMENT } from "@/data/forces/forces";
import { BirthInput, ForceResult } from "@/types/saju";

function toBirthDateString({ year, month, day }: BirthInput): string {
  const mm = month.padStart(2, "0");
  const dd = day.padStart(2, "0");
  return `${year}-${mm}-${dd}`;
}

function toBirthTimeString(input: BirthInput): string | null {
  if (input.timeUnknown || !input.birthHour) return null;
  const hh = input.birthHour.padStart(2, "0");
  const mm = (input.birthMinute || "0").padStart(2, "0");
  return `${hh}:${mm}`;
}

export function getForceFromBirth(input: BirthInput): ForceResult {
  const birthDate = toBirthDateString(input);
  const birthTime = toBirthTimeString(input);

  const { gapjaLabel } = calculateDayPillar({ birthDate, birthTime });
  const temperamentKey = getTemperamentKeyFromGapja(gapjaLabel);

  return { force: FORCES[FORCE_OF_TEMPERAMENT[temperamentKey]] };
}
