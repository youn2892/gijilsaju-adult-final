import { TemperamentDots } from "./TemperamentDots";

export function LoadingScreen() {
  return (
    <div style={{ padding: "48px 0", textAlign: "center" }}>
      <div style={{ marginBottom: 24 }}>
        <TemperamentDots animated />
      </div>
      <p style={{ fontSize: 16, margin: 0 }}>
        입력하신 생년월일로
        <br />
        기질 유형을 확인하고 있습니다
      </p>
      <p style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 8 }}>잠시만 기다려주세요</p>
    </div>
  );
}
