import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
metadataBase: new URL("https://gijilsaju-adult-final.vercel.app"),
  title: "기질등대연구소 | 나의 대표 힘",
  description: "생년월일을 입력하면 나의 대표 힘을 확인할 수 있습니다.",
  openGraph: {
    title: "기질등대연구소 | 나의 대표 힘",
    description: "생년월일을 입력하면 나의 대표 힘을 확인할 수 있습니다.",
    type: "website",
    locale: "ko_KR",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
