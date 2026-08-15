import { TEMPERAMENT_ORDER, TEMPERAMENT_TYPES } from "@/data/temperament/temperament-types";

export function TemperamentDots({ animated = false }: { animated?: boolean }) {
  return (
    <div style={{ display: "flex", justifyContent: "center", gap: 10 }}>
      {TEMPERAMENT_ORDER.map((key, i) => {
        const type = TEMPERAMENT_TYPES[key];
        return (
          <div
            key={key}
            style={{
              width: 14,
              height: 14,
              borderRadius: "50%",
              background: type.color.circle,
              animation: animated ? `bounce 1.5s ease-in-out ${i * 0.15}s infinite` : undefined,
            }}
          />
        );
      })}
    </div>
  );
}
