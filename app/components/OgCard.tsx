import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { FORCES, FORCE_ORDER } from "@/data/forces/forces";

export const OG_SIZE = { width: 1200, height: 630 };

/** 카카오톡 등 공유 이미지 공통 틀 (로고 + 큰 글자). 글꼴이 필요한 글자만 담고 있어 새 문구를 쓰려면 글꼴도 다시 만들어야 합니다. */
export async function renderOgCard({ title, highlight, color }: { title: string; highlight?: string; color?: string }) {
  const root = process.cwd();
  const [bold, logo] = await Promise.all([
    readFile(join(root, "app/fonts/NotoSansKR-bold.ttf")),
    readFile(join(root, "public/logo.png")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          padding: 14,
          background: "linear-gradient(45deg, #F2A24B 0%, #E1527F 55%, #8F55C9 100%)",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 36,
            background: "#FFFDF9",
            fontFamily: "NotoSansKR",
            fontWeight: 700,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" src={`data:image/png;base64,${logo.toString("base64")}`} width={360} height={214} />
          <div style={{ display: "flex", fontSize: highlight ? 44 : 84, color: "#3E2E1C", marginTop: 28 }}>{title}</div>
          {highlight ? (
            <div style={{ display: "flex", fontSize: 136, lineHeight: 1.2, color }}>{highlight}</div>
          ) : (
            <div style={{ display: "flex", marginTop: 32 }}>
              {FORCE_ORDER.map((key) => (
                <div
                  key={key}
                  style={{ display: "flex", width: 28, height: 28, margin: "0 10px", borderRadius: 14, background: FORCES[key].color }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: [{ name: "NotoSansKR", data: bold, weight: 700, style: "normal" }] }
  );
}
