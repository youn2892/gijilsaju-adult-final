import { toJulianDayNumber } from "./calendar";
import { gapjaLabelFromIndex } from "@/data/ganji/gapja";

/**
 * 기준 오프셋 (offset = 49)
 * - 2026-07-10 = 을유일(乙酉日) 실제 결과값으로 역산
 * - 1999-12-31 = 정사일 / 2000-01-01 = 무오일 (밀레니엄 베이비 사례)로 교차 검증 완료
 */
const DAY_PILLAR_OFFSET = 49;

/**
 * 자시(子時) 경계 정책: 단일자시설
 * 원광만세력의 "23시 30분 이후부터 다음날 일주 적용" 업데이트 내역을 기준으로 채택
 */
const ZI_BOUNDARY_HOUR = 23;
const ZI_BOUNDARY_MINUTE = 30;

export interface DayPillarInput {
  /** "YYYY-MM-DD" 형식의 양력 생년월일 */
  birthDate: string;
  /** "HH:mm" 형식의 출생시간, 모르면 null */
  birthTime: string | null;
}

export interface DayPillarResult {
  gapjaLabel: string;
  gapjaIndex: number;
  /** 23:00~00:59 사이 출생으로, 자시 경계 정책에 따라 결과가 달라질 수 있는 케이스 */
  isAmbiguousBoundary: boolean;
}

function parseDate(dateStr: string): { year: number; month: number; day: number } {
  const [year, month, day] = dateStr.split("-").map(Number);
  return { year, month, day };
}

function addOneDay(year: number, month: number, day: number): { year: number; month: number; day: number } {
  const date = new Date(Date.UTC(year, month - 1, day));
  date.setUTCDate(date.getUTCDate() + 1);
  return {
    year: date.getUTCFullYear(),
    month: date.getUTCMonth() + 1,
    day: date.getUTCDate(),
  };
}

/**
 * 자시 경계 정책을 적용해, 일주 계산에 사용할 "실제 날짜"를 반환한다.
 * - 출생시간을 모르면(null) 보정하지 않는다 (임의로 특정 시간으로 추정하지 않음)
 * - 23:30 이후 출생이면 다음날 날짜를 기준으로 일주를 계산한다
 */
function applyDayBoundaryPolicy(birthDate: string, birthTime: string | null) {
  const { year, month, day } = parseDate(birthDate);

  if (!birthTime) {
    return { year, month, day };
  }

  const [hour, minute] = birthTime.split(":").map(Number);
  const isAfterBoundary = hour > ZI_BOUNDARY_HOUR || (hour === ZI_BOUNDARY_HOUR && minute >= ZI_BOUNDARY_MINUTE);

  if (isAfterBoundary) {
    return addOneDay(year, month, day);
  }
  return { year, month, day };
}

function checkAmbiguousBoundary(birthTime: string | null): boolean {
  if (!birthTime) return false;
  const [hour] = birthTime.split(":").map(Number);
  // 23시대 또는 0시대(자정~새벽 1시 이전) 출생은 정책에 따라 결과가 갈릴 수 있는 구간
  return hour === 23 || hour === 0;
}

export function calculateDayPillar({ birthDate, birthTime }: DayPillarInput): DayPillarResult {
  const effectiveDate = applyDayBoundaryPolicy(birthDate, birthTime);
  const jdn = toJulianDayNumber(effectiveDate.year, effectiveDate.month, effectiveDate.day);
  const gapjaIndex = ((jdn + DAY_PILLAR_OFFSET) % 60 + 60) % 60;

  return {
    gapjaLabel: gapjaLabelFromIndex(gapjaIndex),
    gapjaIndex,
    isAmbiguousBoundary: checkAmbiguousBoundary(birthTime),
  };
}
