import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "클리닉노트 | 포트폴리오 데모",
  description: "치과 신규개원 데이터 수집",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full">
      <body className="min-h-full flex flex-col bg-[#F8FAFC]">
        <aside className="bg-blue-950 px-3 py-2 text-center text-xs text-white">
          데모 · 이 브라우저에 저장됩니다. 가상 정보만 사용하세요.
        </aside>
        {children}
      </body>
    </html>
  );
}
