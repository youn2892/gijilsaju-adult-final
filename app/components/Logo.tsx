/** 기질등대연구소 로고 (등대 + 빛줄기). 정식 로고 파일이 정해지면 이 파일만 바꾸면 됩니다. */
export function Logo({ size = 96, animated = false }: { size?: number; animated?: boolean }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role="img"
      aria-label="기질등대연구소"
      style={animated ? { animation: "glow 2.4s ease-in-out infinite" } : undefined}
    >
      <defs>
        <linearGradient id="lg-ring" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#F2A24B" />
          <stop offset="0.5" stopColor="#E1527F" />
          <stop offset="1" stopColor="#8F55C9" />
        </linearGradient>
        <linearGradient id="lg-beam" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#F6C25B" stopOpacity="0.9" />
          <stop offset="1" stopColor="#F6C25B" stopOpacity="0" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="46" fill="#FBF7EF" stroke="url(#lg-ring)" strokeWidth="3.5" />
      <polygon points="50,33 92,18 92,48" fill="url(#lg-beam)" />
      <polygon points="50,33 8,20 8,46" fill="url(#lg-beam)" transform="translate(100,0) scale(-1,1)" />
      <rect x="42" y="30" width="16" height="9" rx="2" fill="#3E2E1C" />
      <circle cx="50" cy="34.5" r="3" fill="#F6C25B" />
      <polygon points="43,39 57,39 61,76 39,76" fill="#FBF7EF" stroke="#3E2E1C" strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="41.5,52 58.5,52 59.7,61 40.3,61" fill="#C4553A" />
      <rect x="34" y="76" width="32" height="6" rx="2" fill="#3E2E1C" />
      <polygon points="50,24 44,30 56,30" fill="#3E2E1C" />
    </svg>
  );
}
