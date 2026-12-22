import { FORCES, FORCE_ORDER } from "@/data/forces/forces";

export function ForceDots({ animated = false }: { animated?: boolean }) {
  return (
    <div style={{ display: "flex", justifyContent: "center", gap: 10 }}>
      {FORCE_ORDER.map((key, i) => (
        <div
          key={key}
          style={{
            width: 14,
            height: 14,
            borderRadius: "50%",
            background: FORCES[key].color,
            animation: animated ? `bounce 1.5s ease-in-out ${i * 0.15}s infinite` : undefined,
          }}
        />
      ))}
    </div>
  );
}
