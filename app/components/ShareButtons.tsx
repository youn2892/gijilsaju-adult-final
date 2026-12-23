"use client";

import { useState } from "react";

interface Props {
  shareText: string;
  shareUrl: string;
}

/**
 * 카카오톡: 별도 JS SDK/앱 키 연동 전까지는 공유용 텍스트+링크를 클립보드에 복사하는 방식으로 동작한다.
 *   (실제 "카카오톡 공유하기" 버튼으로 만들려면 Kakao Developers에서 JS 키를 발급받아
 *    Kakao.Share.sendDefault(...) 로 교체하면 된다.)
 * 인스타그램: 웹에서 다이렉트 공유 API가 없어 동일하게 클립보드 복사로 대체한다.
 */
export function ShareButtons({ shareText, shareUrl }: Props) {
  const [toast, setToast] = useState("");

  async function copyToClipboard(label: string) {
    try {
      await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
      setToast(`${label} 공유용 링크가 복사되었습니다.`);
    } catch {
      setToast("복사에 실패했습니다. 브라우저 권한을 확인해주세요.");
    }
    setTimeout(() => setToast(""), 2500);
  }

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        <button
          type="button"
          onClick={() => copyToClipboard("카카오톡")}
          style={{ background: "#FEE500", borderColor: "#FEE500", color: "#3C1E1E" }}
        >
          카카오톡
        </button>
        <button
          type="button"
          onClick={() => copyToClipboard("인스타그램")}
          style={{
            background: "linear-gradient(45deg, #F58529 0%, #DD2A7B 50%, #8134AF 100%) border-box",
            borderColor: "transparent",
            color: "#fff",
            fontWeight: 600,
          }}
        >
          인스타그램
        </button>
      </div>
      {toast && (
        <p style={{ fontSize: 12, color: "var(--text-secondary)", textAlign: "center", margin: "8px 0 0" }}>
          {toast}
        </p>
      )}
    </div>
  );
}
