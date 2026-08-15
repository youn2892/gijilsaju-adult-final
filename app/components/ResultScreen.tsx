"use client";

import { TemperamentResult } from "@/types/saju";
import { ShareButtons } from "./ShareButtons";

interface Props {
  result: TemperamentResult;
  onReset: () => void;
}

export function ResultScreen({ result, onReset }: Props) {
  const { temperament } = result;

  return (
    <div>
      <p style={{ fontSize: 12, color: "var(--text-muted)", textAlign: "center", margin: 0 }}>
        기질 확인 결과
      </p>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "20px 0 16px" }}>
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: "50%",
            background: temperament.color.circle,
            marginBottom: 16,
          }}
        />
        <p style={{ fontSize: 24, fontWeight: 500, margin: 0, textAlign: "center" }}>
          당신은 {temperament.name}입니다
        </p>
      </div>

      <div
        style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius-lg)",
          padding: 20,
        }}
      >
        <p style={{ fontSize: 16, lineHeight: 1.7, margin: 0 }}>{temperament.oneLiner}</p>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 16, justifyContent: "center" }}>
        {temperament.keywords.map((keyword) => (
          <span
            key={keyword}
            style={{
              fontSize: 13,
              padding: "6px 12px",
              borderRadius: "var(--radius)",
              background: temperament.color.badgeBg,
              color: temperament.color.badgeText,
            }}
          >
            {keyword}
          </span>
        ))}
      </div>

      <a href={temperament.blogUrl} target="_blank" rel="noopener noreferrer" style={{ display: "block", marginTop: 24 }}>
        <button className="primary" style={{ width: "100%" }}>
          당신의 기질유형 더 자세히 알아보기
        </button>
      </a>

      <p style={{ fontSize: 12, color: "var(--text-muted)", textAlign: "center", margin: "24px 0 12px" }}>
        결과 간직하기
      </p>
      <ShareButtons
        shareText={`나는 ${temperament.name}! 나의 타고난 기질을 확인해보세요.`}
        shareUrl={typeof window !== "undefined" ? `${window.location.origin}/result/${temperament.key}` : ""}
      />

      <button style={{ width: "100%", marginTop: 12 }} onClick={onReset}>
        다른 생년월일로 다시 확인하기
      </button>

      <p style={{ fontSize: 12, color: "var(--text-muted)", textAlign: "center", margin: "24px 0 0" }}>
        기질사주 | 위례등대사주
      </p>
    </div>
  );
}
