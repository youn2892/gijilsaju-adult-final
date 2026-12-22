/** 기질등대연구소 정식 로고 (public/logo.png). 상호가 로고 안에 있어 글자를 따로 적지 않습니다. */
export function Logo({ width = 170, animated = false }: { width?: number; animated?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/logo.png"
      alt="기질등대연구소"
      width={width}
      height={Math.round((width * 428) / 720)}
      style={{ display: "block", margin: "0 auto", animation: animated ? "glow 2.4s ease-in-out infinite" : undefined }}
    />
  );
}
