import { ForceDots } from "./ForceDots";
import { Logo } from "./Logo";

export function LoadingScreen() {
  return (
    <div style={{ padding: "48px 0", textAlign: "center" }}>
      <div style={{ marginBottom: 20 }}>
        <Logo size={112} animated />
      </div>
      <p style={{ fontSize: 14, color: "var(--text-muted)", margin: "0 0 24px", letterSpacing: 1 }}>기질등대연구소</p>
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
