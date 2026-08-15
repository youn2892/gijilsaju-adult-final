import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
metadataBase: new URL("https://gijilsaju-adult-final.vercel.app"),
  title: "기질사주 | 나의 기질 확인",
  description: "생년월일을 입력하면 타고난 기질 유형을 확인할 수 있습니다.",
  openGraph: {
    title: "기질사주 | 나의 기질 확인",
    description: "생년월일을 입력하면 타고난 기질 유형을 확인할 수 있습니다.",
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
