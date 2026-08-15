import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { TEMPERAMENT_TYPES, TemperamentType } from "@/data/temperament/temperament-types";
import { TemperamentKey } from "@/data/temperament/gapja-temperament-map";

export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

function getTemperament(type: string): TemperamentType | null {
  return TEMPERAMENT_TYPES[type as TemperamentKey] ?? null;
}

export function generateStaticParams() {
  return Object.keys(TEMPERAMENT_TYPES).map((type) => ({ type }));
}

export default async function Image({ params }: { params: { type: string } }) {
  const temperament = getTemperament(params.type);

  const [regular, bold] = await Promise.all([
    readFile(join(process.cwd(), "app/fonts/NotoSansKR-regular.otf")),
    readFile(join(process.cwd(), "app/fonts/NotoSansKR-bold.otf")),
  ]);

  if (!temperament) {
    return new ImageResponse(<div style={{ width: "100%", height: "100%", background: "#F7EEE8", display: "flex" }} />, size);
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: temperament.color.badgeBg,
        }}
      >
        <div
          style={{
            width: 96,
            height: 96,
            borderRadius: "50%",
            background: temperament.color.circle,
            marginBottom: 32,
            display: "flex",
          }}
        />
        <div style={{ fontSize: 28, color: temperament.color.badgeText, fontFamily: "NotoSansKR", display: "flex" }}>
          기질사주
        </div>
        <div
          style={{
            fontSize: 64,
            fontWeight: 700,
            color: "#1f1e1c",
            fontFamily: "NotoSansKR",
            marginTop: 12,
            display: "flex",
          }}
        >
          나는 {temperament.name}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "NotoSansKR", data: regular, weight: 400, style: "normal" },
        { name: "NotoSansKR", data: bold, weight: 700, style: "normal" },
      ],
    }
  );
}
