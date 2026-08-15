import { CHEONGAN } from "./cheongan";
import { JIJI } from "./jiji";

/**
 * index: 0~59 범위의 60갑자 인덱스
 * 갑자(index 0) 부터 계해(index 59)까지 순환
 */
export function gapjaLabelFromIndex(index: number): string {
  const normalized = ((index % 60) + 60) % 60;
  const cheongan = CHEONGAN[normalized % 10];
  const jiji = JIJI[normalized % 12];
  return `${cheongan}${jiji}`;
}

export const GAPJA_60: string[] = Array.from({ length: 60 }, (_, i) => gapjaLabelFromIndex(i));
