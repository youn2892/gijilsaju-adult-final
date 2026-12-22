import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { FORCES, FORCE_ORDER } from "@/data/forces/forces";

export const runtime = "nodejs";
export const alt = "기질등대연구소 | 나의 대표 힘";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const [regular, bold] = await Promise.all([
    readFile(join(process.cwd(), "app/fonts/NotoSansKR-regular.ttf")),
    readFile(join(process.cwd(), "app/fonts/NotoSansKR-bold.ttf")),
  ]);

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
        <div style={{ display: "flex", gap: 14, marginBottom: 28 }}>
          {FORCE_ORDER.map((key) => (
            <div
              key={key}
              style={{
                width: 20,
                height: 20,
                borderRadius: "50%",
                background: FORCES[key].color,
                display: "flex",
              }}
            />
          ))}
        </div>
        <div style={{ fontSize: 28, color: "#8a8378", fontFamily: "NotoSansKR", display: "flex" }}>
          기질등대연구소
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
          나의 대표 힘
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
