import { calculateDayPillar } from "./day-pillar";
import { getTemperamentKeyFromGapja } from "@/data/temperament/gapja-temperament-map";
import { FORCES, FORCE_OF_TEMPERAMENT } from "@/data/forces/forces";
import { lunarToSolar } from "@/lib/lunar";
import { BirthInput, ForceResult } from "@/types/saju";

/** 입력한 날짜를 양력 "YYYY-MM-DD"로 맞춥니다 (음력이면 양력으로 바꿉니다) */
function toBirthDateString(input: BirthInput): string {
  let y = Number(input.year);
  let m = Number(input.month);
  let d = Number(input.day);
  if (input.calendar === "lunar") {
    [y, m, d] = lunarToSolar(y, m, d, input.isLeapMonth);
  }
  return `${String(y).padStart(4, "0")}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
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
