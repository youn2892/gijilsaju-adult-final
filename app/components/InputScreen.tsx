"use client";

import { useState } from "react";
import { BirthInput, Calendar, Gender } from "@/types/saju";
import { lunarToSolar } from "@/lib/lunar";
import { ForceDots } from "./ForceDots";
import { Logo } from "./Logo";
import { ShareButtons } from "./ShareButtons";

interface Props {
  onSubmit: (input: BirthInput) => void;
}

const currentYear = new Date().getFullYear();

const SELECTED = { borderColor: "#6B4423", color: "#6B4423", background: "#EFE6D3" } as const;

function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate();
}

export function InputScreen({ onSubmit }: Props) {
  const [calendar, setCalendar] = useState<Calendar>("solar");
  const [isLeapMonth, setIsLeapMonth] = useState(false);
  const [year, setYear] = useState("");
  const [month, setMonth] = useState("");
  const [day, setDay] = useState("");
  const [gender, setGender] = useState<Gender | null>(null);
  const [birthHour, setBirthHour] = useState("");
  const [birthMinute, setBirthMinute] = useState("");
  const [timeUnknown, setTimeUnknown] = useState(false);
  const [error, setError] = useState("");

  function validate(): string | null {
    const y = Number(year);
    const m = Number(month);
    const d = Number(day);

    if (!year || year.length !== 4 || Number.isNaN(y) || y < 1900 || y > currentYear) {
      return "년도를 정확히 입력해주세요 (예: 1990).";
    }
    if (!month || Number.isNaN(m) || m < 1 || m > 12) {
      return "월을 1~12 사이로 입력해주세요.";
    }
    if (calendar === "solar") {
      if (!day || Number.isNaN(d) || d < 1 || d > getDaysInMonth(y, m)) {
        return "일을 정확히 입력해주세요.";
      }
    } else {
      if (!day || Number.isNaN(d) || d < 1 || d > 30) {
        return "일을 정확히 입력해주세요.";
      }
      try {
        lunarToSolar(y, m, d, isLeapMonth);
      } catch {
        return isLeapMonth
          ? "입력하신 해에는 해당 윤달이 없거나 날짜가 맞지 않습니다. 윤달 체크를 확인해 주세요."
          : "음력 날짜를 확인해 주세요. 해당 달에 없는 날짜입니다.";
      }
    }
    if (!gender) {
      return "성별을 선택해주세요.";
    }
    if (!timeUnknown && (birthHour || birthMinute)) {
      const h = Number(birthHour);
      const mi = Number(birthMinute || "0");
      if (Number.isNaN(h) || h < 0 || h > 23) {
        return "출생 시간을 정확히 입력해주세요 (0~23시).";
      }
      if (Number.isNaN(mi) || mi < 0 || mi > 59) {
        return "출생 분을 정확히 입력해주세요 (0~59분).";
      }
    }
    return null;
  }

  function handleSubmit() {
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }
    setError("");
    onSubmit({
      calendar,
      isLeapMonth: calendar === "lunar" && isLeapMonth,
      year,
      month,
      day,
      gender: gender as Gender,
      birthHour: timeUnknown ? "" : birthHour,
      birthMinute: timeUnknown ? "" : birthMinute,
      timeUnknown,
    });
  }

  return (
    <div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, margin: "0 0 14px" }}>
        <Logo size={64} />
        <p style={{ fontSize: 13, color: "var(--text-muted)", margin: 0, letterSpacing: 1 }}>기질등대연구소</p>
      </div>

      <p
        style={{
          fontSize: 18,
          fontWeight: 500,
          textAlign: "center",
          margin: "0 0 4px",
          lineHeight: 1.5,
        }}
      >
        생년월일을 입력하면
        <br />
        나의 대표 힘을 확인할 수 있습니다.
      </p>

      <div style={{ margin: "16px 0 24px" }}>
        <ForceDots />
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={{ display: "block", marginBottom: 6 }}>생년월일</label>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 8 }}>
          <button type="button" onClick={() => setCalendar("solar")} style={calendar === "solar" ? SELECTED : undefined}>
            양력
          </button>
          <button type="button" onClick={() => setCalendar("lunar")} style={calendar === "lunar" ? SELECTED : undefined}>
            음력
          </button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr 1fr", gap: 8 }}>
          <input
            type="text"
            inputMode="numeric"
            placeholder="년도(4자리)"
            maxLength={4}
            value={year}
            onChange={(e) => setYear(e.target.value.replace(/\D/g, ""))}
          />
          <input
            type="text"
            inputMode="numeric"
            placeholder="월"
            maxLength={2}
            value={month}
            onChange={(e) => setMonth(e.target.value.replace(/\D/g, ""))}
          />
          <input
            type="text"
            inputMode="numeric"
            placeholder="일"
            maxLength={2}
            value={day}
            onChange={(e) => setDay(e.target.value.replace(/\D/g, ""))}
          />
        </div>
        {calendar === "lunar" && (
          <label style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 8 }}>
            <input type="checkbox" checked={isLeapMonth} onChange={(e) => setIsLeapMonth(e.target.checked)} />
            윤달입니다
          </label>
        )}
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={{ display: "block", marginBottom: 6 }}>성별</label>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          <button
            type="button"
            onClick={() => setGender("male")}
            style={
              gender === "male"
                ? SELECTED
                : undefined
            }
          >
            남성
          </button>
          <button
            type="button"
            onClick={() => setGender("female")}
            style={
              gender === "female"
                ? SELECTED
                : undefined
            }
          >
            여성
          </button>
        </div>
      </div>

      <div style={{ marginBottom: 8 }}>
        <label style={{ display: "block", marginBottom: 6 }}>출생시간 (선택)</label>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          <input
            type="text"
            inputMode="numeric"
            placeholder="시"
            maxLength={2}
            value={birthHour}
            disabled={timeUnknown}
            onChange={(e) => setBirthHour(e.target.value.replace(/\D/g, ""))}
            style={timeUnknown ? { opacity: 0.5 } : undefined}
          />
          <input
            type="text"
            inputMode="numeric"
            placeholder="분"
            maxLength={2}
            value={birthMinute}
            disabled={timeUnknown}
            onChange={(e) => setBirthMinute(e.target.value.replace(/\D/g, ""))}
            style={timeUnknown ? { opacity: 0.5 } : undefined}
          />
        </div>
      </div>

      <label style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 16 }}>
        <input
          type="checkbox"
          checked={timeUnknown}
          onChange={(e) => setTimeUnknown(e.target.checked)}
        />
        출생시간을 모릅니다
      </label>

      <div
        style={{
          background: "var(--accent-bg)",
          borderRadius: "var(--radius)",
          padding: "10px 12px",
          marginBottom: 8,
        }}
      >
        <p style={{ fontSize: 12, color: "var(--accent-text)", margin: 0, lineHeight: 1.7 }}>
          밤 11시~새벽 1시생은 결과가 다를 수 있습니다. &apos;출생시간을 모릅니다&apos;를 체크해 주세요.
        </p>
        <p style={{ fontSize: 12, color: "var(--accent-text)", margin: "6px 0 0", lineHeight: 1.7 }}>
          결과에서 &apos;나의 대표 힘 자세히 보기&apos;를 눌러{" "}
          <span style={{ fontWeight: 700, textDecoration: "underline", textUnderlineOffset: 3 }}>
            비밀댓글
          </span>
          로 생년월일·출생시간을 남겨 주세요.
        </p>
      </div>

      <p style={{ fontSize: 12, color: "var(--text-muted)", textAlign: "center", margin: "0 0 20px" }}>
        입력하신 정보는 확인에만 사용되며 저장되지 않습니다.
      </p>

      {error && <p className="error-text" style={{ textAlign: "center", marginBottom: 12 }}>{error}</p>}

      <button className="primary" style={{ width: "100%" }} onClick={handleSubmit}>
        대표 힘 보기
      </button>

      <p style={{ fontSize: 12, color: "var(--text-muted)", textAlign: "center", margin: "20px 0 12px" }}>
        다른 사람들과 공유해보세요
      </p>
      <ShareButtons
        shareText="생년월일로 나의 대표 힘을 확인해 보세요."
        shareUrl={typeof window !== "undefined" ? window.location.href : ""}
      />
    </div>
  );
}
