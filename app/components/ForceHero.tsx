import type { Force } from "@/data/forces/forces";

/** 결과 맨 위 카드: 힘 이름 + 두 가지 모습 (정의문을 ", 또는 " 앞뒤로 나누어 나란히 보여 줍니다) */
export function ForceHero({ force, label }: { force: Force; label: string }) {
  const parts = force.definition.split(", 또는 ");

  return (
    <div className="hero">
      <span className="hero-label">{label}</span>
      <p className="hero-name" style={{ color: force.color }}>
        {force.name}
      </p>
      <div className="hero-parts">
        <p>{parts[0]}</p>
        <span className="hero-or">or</span>
        <p>{parts[1]}</p>
      </div>
    </div>
  );
}
