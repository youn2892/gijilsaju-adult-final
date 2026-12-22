import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FORCES, getForce } from "@/data/forces/forces";

interface Props {
  params: { type: string };
}

export function generateStaticParams() {
  return Object.keys(FORCES).map((type) => ({ type }));
}

export function generateMetadata({ params }: Props): Metadata {
  const force = getForce(params.type);
  if (!force) return {};

  const title = `나의 대표 힘은 ${force.name}입니다 | 기질등대연구소`;
  const description = force.oneLiner;

  return {
    metadataBase: new URL("https://gijilsaju-adult-final.vercel.app"),
    title,
    description,
    openGraph: { title, description, type: "website", locale: "ko_KR" },
  };
}

export default function SharedResultPage({ params }: Props) {
  const force = getForce(params.type);
  if (!force) notFound();

  return (
    <main>
      <p style={{ fontSize: 12, color: "var(--text-muted)", textAlign: "center", margin: 0 }}>
        친구가 공유한 대표 힘
      </p>

      <p style={{ fontSize: 40, fontWeight: 700, margin: "28px 0 20px", textAlign: "center", color: force.color }}>
        {force.name}
      </p>

      <div
        style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius-lg)",
          padding: 20,
        }}
      >
        <p style={{ fontSize: 16, lineHeight: 1.7, margin: 0 }}>{force.oneLiner}</p>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 16, justifyContent: "center" }}>
        {force.keywords.map((keyword) => (
          <span
            key={keyword}
            style={{
              fontSize: 13,
              padding: "6px 12px",
              borderRadius: "var(--radius)",
              background: "var(--accent-bg)",
              color: force.color,
            }}
          >
            {keyword}
          </span>
        ))}
      </div>

      <Link href="/" style={{ display: "block", marginTop: 24 }}>
        <button className="primary" style={{ width: "100%" }}>
          나도 대표 힘 보기
        </button>
      </Link>
    </main>
  );
}
