import { renderOgCard } from "@/app/components/OgCard";

export const runtime = "nodejs";
export const alt = "기질등대연구소 | 나의 대표 힘";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgCard({ title: "나의 대표 힘" });
}
