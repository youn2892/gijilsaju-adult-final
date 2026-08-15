export type TemperamentKey = "sun" | "hiddenLeader" | "wind" | "lead" | "care";

/**
 * 60갑자 → 기질유형 매핑
 * 출처: 60갑자_기질분류_작성양식.xlsx
 */
export const GAPJA_TEMPERAMENT_MAP: Record<string, TemperamentKey> = {
  갑자: "sun",
  을축: "hiddenLeader",
  병인: "sun",
  정묘: "sun",
  무진: "wind",
  기사: "sun",
  경오: "lead",
  신미: "sun",
  임신: "sun",
  계유: "sun",
  갑술: "hiddenLeader",
  을해: "sun",
  병자: "lead",
  정축: "care",
  무인: "lead",
  기묘: "lead",
  경진: "sun",
  신사: "lead",
  임오: "hiddenLeader",
  계미: "lead",
  갑신: "lead",
  을유: "lead",
  병술: "care",
  정해: "lead",
  무자: "hiddenLeader",
  기축: "wind",
  경인: "hiddenLeader",
  신묘: "hiddenLeader",
  임진: "lead",
  계사: "hiddenLeader",
  갑오: "care",
  을미: "hiddenLeader",
  병신: "hiddenLeader",
  정유: "hiddenLeader",
  무술: "wind",
  기해: "hiddenLeader",
  경자: "care",
  신축: "sun",
  임인: "care",
  계묘: "care",
  갑진: "hiddenLeader",
  을사: "care",
  병오: "wind",
  정미: "care",
  무신: "care",
  기유: "care",
  경술: "sun",
  신해: "care",
  임자: "wind",
  계축: "lead",
  갑인: "wind",
  을묘: "wind",
  병진: "care",
  정사: "wind",
  무오: "sun",
  기미: "wind",
  경신: "wind",
  신유: "wind",
  임술: "lead",
  계해: "wind",
};

export function getTemperamentKeyFromGapja(gapjaLabel: string): TemperamentKey {
  const key = GAPJA_TEMPERAMENT_MAP[gapjaLabel];
  if (!key) {
    throw new Error(`알 수 없는 일주입니다: ${gapjaLabel}`);
  }
  return key;
}
