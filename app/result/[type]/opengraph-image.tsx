import { renderOgCard } from "@/app/components/OgCard";
import { FORCES, getForce } from "@/data/forces/forces";

export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return Object.keys(FORCES).map((type) => ({ type }));
}

export default function Image({ params }: { params: { type: string } }) {
  const force = getForce(params.type);
  if (!force) return renderOgCard({ title: "나의 대표 힘" });
  return renderOgCard({ title: "나의 대표 힘은", highlight: force.name, color: force.color });
}
