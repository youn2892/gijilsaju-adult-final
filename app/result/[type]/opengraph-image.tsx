import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { FORCES, getForce } from "@/data/forces/forces";

export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return Object.keys(FORCES).map((type) => ({ type }));
}

export default async function Image({ params }: { params: { type: string } }) {
  const force = getForce(params.type);

  const [regular, bold] = await Promise.all([
    readFile(join(process.cwd(), "app/fonts/NotoSansKR-regular.ttf")),
    readFile(join(process.cwd(), "app/fonts/NotoSansKR-bold.ttf")),
  ]);

  if (!force) {
    return new ImageResponse(<div style={{ width: "100%", height: "100%", background: "#F8F2E7", display: "flex" }} />, size);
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
          background: "#F8F2E7",
        }}
      >
        <div
          style={{
            width: 96,
            height: 96,
            borderRadius: "50%",
            background: force.color,
            marginBottom: 32,
            display: "flex",
          }}
        />
        <div style={{ fontSize: 28, color: "#8B6B3F", fontFamily: "NotoSansKR", display: "flex" }}>
          기질등대연구소
        </div>
        <div
          style={{
            fontSize: 64,
            fontWeight: 700,
            color: force.color,
            fontFamily: "NotoSansKR",
            marginTop: 12,
            display: "flex",
          }}
        >
          나의 대표 힘은 {force.name}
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
