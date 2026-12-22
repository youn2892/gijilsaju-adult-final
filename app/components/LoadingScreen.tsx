import { ForceDots } from "./ForceDots";
import { Logo } from "./Logo";

export function LoadingScreen() {
  return (
    <div style={{ padding: "48px 0", textAlign: "center" }}>
      <div style={{ marginBottom: 32 }}>
        <Logo width={220} animated />
      </div>
      <div style={{ marginBottom: 24 }}>
        <ForceDots animated />
      </div>
      <p style={{ fontSize: 16, margin: 0 }}>
        입력하신 생년월일로
        <br />
        대표 힘을 확인하고 있습니다
      </p>
      <p style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 8 }}>잠시만 기다려주세요</p>
    </div>
  );
}
