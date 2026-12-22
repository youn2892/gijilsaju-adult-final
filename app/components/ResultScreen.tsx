"use client";

import { GRAPH_INTRO_URL, GRAPH_STORE_URL } from "@/data/forces/forces";
import type { ForceResult } from "@/types/saju";
import { ShareButtons } from "./ShareButtons";

interface Props {
  result: ForceResult;
  onReset: () => void;
}

export function ResultScreen({ result, onReset }: Props) {
  const { force } = result;
  // 정의문은 ", 또는 " 앞뒤로 두 줄로 나누어 보여 줍니다 (글은 그대로)
  const [first, second] = force.definition.split(", 또는 ");
  const definitionLines = [`${first},`, "or", second];

  return (
    <div>
      <p style={{ fontSize: 12, color: "var(--text-muted)", textAlign: "center", margin: 0 }}>나의 대표 힘</p>

      <p
        style={{
          fontSize: 38,
          fontWeight: 700,
          margin: "14px 0 4px",
          textAlign: "center",
          color: force.color,
          lineHeight: 1.2,
        }}
      >
        {force.name}
      </p>
      <p style={{ fontSize: 12, color: "var(--text-muted)", lineHeight: 1.7, margin: "0 0 16px", textAlign: "center" }}>
        {definitionLines[0]}
        <br />
        <span style={{ display: "inline-block", fontSize: 11, letterSpacing: 2, color: force.color, opacity: 0.8, fontWeight: 700 }}>
          {definitionLines[1]}
        </span>
        <br />
        {definitionLines[2]}
      </p>

      <div
        style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius-lg)",
          padding: 16,
        }}
      >
        <p style={{ fontSize: 15, lineHeight: 1.7, margin: 0 }}>{force.oneLiner}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 12 }}>
          {force.keywords.map((keyword) => (
            <span
              key={keyword}
              style={{
                fontSize: 12,
                padding: "5px 10px",
                borderRadius: "var(--radius)",
                background: "var(--accent-bg)",
                color: force.color,
              }}
            >
              {keyword}
            </span>
          ))}
        </div>
      </div>

      <p style={{ fontSize: 12, color: "var(--text-secondary)", lineHeight: 1.7, margin: "12px 2px 0" }}>
        대표 힘은 나를 나타내는 여러 힘 가운데 하나입니다. 한 가지 힘만으로 사람을 다 설명할 수는 없습니다. 다섯 가지 힘이
        어떤 모양으로 놓였는지는{" "}
        <span style={{ color: force.color, fontWeight: 500 }}>기질등대 그래프</span>에서 볼 수 있습니다.
      </p>

      <a href={force.blogUrl} target="_blank" rel="noopener noreferrer" style={{ display: "block", marginTop: 16 }}>
        <button className="primary" style={{ width: "100%" }}>
          나의 대표 힘 자세히 보기
        </button>
      </a>

      <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: 8, marginTop: 8 }}>
        <a href={GRAPH_INTRO_URL} target="_blank" rel="noopener noreferrer" style={{ display: "block" }}>
          <button style={{ width: "100%", fontSize: 13, padding: "11px 4px" }}>그래프 자세히 보기</button>
        </a>
        <a href={GRAPH_STORE_URL} target="_blank" rel="noopener noreferrer" style={{ display: "block" }}>
          <button style={{ width: "100%", fontSize: 13, padding: "11px 4px" }}>그래프 구매하기</button>
        </a>
      </div>
      <p style={{ fontSize: 11, color: "var(--text-muted)", textAlign: "center", margin: "6px 0 0" }}>
        만 16세부터 구매할 수 있습니다.
      </p>

      <p style={{ fontSize: 12, color: "var(--text-muted)", textAlign: "center", margin: "24px 0 12px" }}>
        결과 간직하기
      </p>
      <ShareButtons
        shareText={`나의 대표 힘은 ${force.name}입니다. 당신은?`}
        shareUrl={typeof window !== "undefined" ? `${window.location.origin}/result/${force.key}` : ""}
      />

      <button style={{ width: "100%", marginTop: 12 }} onClick={onReset}>
        다른 생년월일로 다시 보기
      </button>

      <p style={{ fontSize: 12, color: "var(--text-muted)", textAlign: "center", margin: "24px 0 0" }}>
        기질등대연구소
      </p>
    </div>
  );
}
