import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TEMPERAMENT_TYPES, TemperamentType } from "@/data/temperament/temperament-types";
import { TemperamentKey } from "@/data/temperament/gapja-temperament-map";

interface Props {
  params: { type: string };
}

function getTemperament(type: string): TemperamentType | null {
  return TEMPERAMENT_TYPES[type as TemperamentKey] ?? null;
}

export function generateStaticParams() {
  return Object.keys(TEMPERAMENT_TYPES).map((type) => ({ type }));
}

export function generateMetadata({ params }: Props): Metadata {
  const temperament = getTemperament(params.type);
  if (!temperament) return {};

  const title = `나는 ${temperament.name}! | 기질사주`;
  const description = temperament.oneLiner;

  return {
    metadataBase: new URL("https://gijilsaju-adult-final.vercel.app"),
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      locale: "ko_KR",
    },
  };
}

export default function SharedResultPage({ params }: Props) {
  const temperament = getTemperament(params.type);
  if (!temperament) notFound();

  return (
    <main>
      <p style={{ fontSize: 12, color: "var(--text-muted)", textAlign: "center", margin: 0 }}>
        친구가 공유한 기질 확인 결과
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
          {temperament.name}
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

      <Link href="/" style={{ display: "block", marginTop: 24 }}>
        <button className="primary" style={{ width: "100%" }}>
          나도 내 기질 확인하기
        </button>
      </Link>
    </main>
  );
}
