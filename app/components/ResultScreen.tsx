"use client";

import { GRAPH_INTRO_URL, GRAPH_STORE_URL } from "@/data/forces/forces";
import type { ForceResult } from "@/types/saju";
import { ForceHero } from "./ForceHero";
import { ShareButtons } from "./ShareButtons";

interface Props {
  result: ForceResult;
  onReset: () => void;
}

export function ResultScreen({ result, onReset }: Props) {
  const { force } = result;

  return (
    <div>
      <ForceHero force={force} label="나의 대표 힘" />

      <div
        style={{
          background: "#FFFDF9",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius-lg)",
          padding: 16,
        }}
      >
        <p style={{ fontSize: 16, fontWeight: 500, lineHeight: 1.7, margin: 0 }}>{force.oneLiner}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 14 }}>
          {force.keywords.map((keyword) => (
            <span key={keyword} className="chip" style={{ color: force.color, borderColor: force.color }}>
              {keyword}
            </span>
          ))}
        </div>
      </div>

      <p style={{ fontSize: 12, color: "var(--text-secondary)", lineHeight: 1.7, margin: "12px 2px 0" }}>
        한 가지 힘만으로 나를 다 설명할 수는 없지만,{" "}
        <strong className="mark">대표 힘에서 나오는 나의 특징</strong>은 확인할 수 있습니다. 다섯 가지 힘이 어떻게
        어우러지는지는{" "}
        <strong style={{ color: force.color, textDecoration: "underline", textUnderlineOffset: 3 }}>기질등대 그래프</strong>
        에서 볼 수 있습니다.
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
