import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "조두현 | 풀스택 개발자 포트폴리오",
  description: "11년 차 풀스택 개발자 조두현의 포트폴리오 — Java, Spring, NestJS, 인프라 자동화, AI 서비스, iOS 앱",
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
  other: {
    "Cache-Control": "no-cache, no-store, must-revalidate",
    "Pragma": "no-cache",
    "Expires": "0",
    "build-version": "202603280948",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="bg-[#f7f4ee] text-slate-900">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
