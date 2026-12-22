/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // 옛 공유 링크(옛 이름 주소)는 같은 힘의 새 주소로 보냅니다.
  async redirects() {
    const OLD_TO_FORCE = { wind: "initiative", care: "expression", hiddenLeader: "completion", lead: "performance", sun: "thinking" };
    return Object.entries(OLD_TO_FORCE).map(([oldKey, force]) => ({
      source: `/result/${oldKey}`,
      destination: `/result/${force}`,
      permanent: false,
    }));
  },
};

module.exports = nextConfig;
