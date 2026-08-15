import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { TEMPERAMENT_ORDER, TEMPERAMENT_TYPES } from "@/data/temperament/temperament-types";

export const runtime = "nodejs";
export const alt = "기질사주 | 나의 기질 확인";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const [regular, bold] = await Promise.all([
    readFile(join(process.cwd(), "app/fonts/NotoSansKR-regular.otf")),
    readFile(join(process.cwd(), "app/fonts/NotoSansKR-bold.otf")),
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
          background: "#F7EEE8",
        }}
      >
        <div style={{ display: "flex", gap: 14, marginBottom: 28 }}>
          {TEMPERAMENT_ORDER.map((key) => (
            <div
              key={key}
              style={{
                width: 20,
                height: 20,
                borderRadius: "50%",
                background: TEMPERAMENT_TYPES[key].color.circle,
                display: "flex",
              }}
            />
          ))}
        </div>
        <div style={{ fontSize: 28, color: "#8a8378", fontFamily: "NotoSansKR", display: "flex" }}>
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
          나의 기질 확인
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
