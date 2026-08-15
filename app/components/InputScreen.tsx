"use client";

import { useState } from "react";
import { BirthInput, Gender } from "@/types/saju";
import { TemperamentDots } from "./TemperamentDots";
import { ShareButtons } from "./ShareButtons";

interface Props {
  onSubmit: (input: BirthInput) => void;
}

const currentYear = new Date().getFullYear();

function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate();
}

export function InputScreen({ onSubmit }: Props) {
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
    if (!day || Number.isNaN(d) || d < 1 || d > getDaysInMonth(y, m)) {
      return "일을 정확히 입력해주세요.";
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
      <p style={{ fontSize: 14, color: "var(--text-muted)", textAlign: "center", margin: "0 0 12px" }}>기질사주</p>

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
        타고난 기질 유형을 확인할 수 있습니다.
      </p>

      <div style={{ margin: "16px 0 24px" }}>
        <TemperamentDots />
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={{ display: "block", marginBottom: 6 }}>생년월일 (양력)</label>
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
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={{ display: "block", marginBottom: 6 }}>성별</label>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          <button
            type="button"
            onClick={() => setGender("male")}
            style={
              gender === "male"
                ? { borderColor: "#378ADD", color: "#0C447C", background: "#E6F1FB" }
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
                ? { borderColor: "#378ADD", color: "#0C447C", background: "#E6F1FB" }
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
        <p style={{ fontSize: 12, color: "var(--accent-text)", margin: 0, lineHeight: 1.6 }}>
          밤 11시~새벽 1시는 날짜가 바뀌는 시간대라 결과가 다르게 나올 수 있습니다. 이 시간대에
          태어나셨다면 &apos;출생시간을 모릅니다&apos;를 체크하여 먼저 결과를 확인해 주시기
          바랍니다. 이후 해당 기질 글에 생년월일과 출생시간을 댓글로 남겨주시면 정확한 기질을
          다시 확인해 드리겠습니다.
        </p>
      </div>

      <p style={{ fontSize: 12, color: "var(--text-muted)", textAlign: "center", margin: "0 0 20px" }}>
        입력하신 정보는 기질 확인에만 사용되며 저장되지 않습니다.
      </p>

      {error && <p className="error-text" style={{ textAlign: "center", marginBottom: 12 }}>{error}</p>}

      <button className="primary" style={{ width: "100%" }} onClick={handleSubmit}>
        기질 확인하기
      </button>

      <p style={{ fontSize: 12, color: "var(--text-muted)", textAlign: "center", margin: "20px 0 12px" }}>
        다른 사람들과 공유해보세요
      </p>
      <ShareButtons
        shareText="생년월일로 나의 타고난 기질을 확인해보세요."
        shareUrl={typeof window !== "undefined" ? window.location.href : ""}
      />
    </div>
  );
}
