import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI_THUC_CHIEN_2026 Team — Hồ sơ năng lực & Đội ngũ",
  description:
    "Website giới thiệu đội ngũ 4 thành viên PM, BA, FE, BE phối hợp theo quy trình SDLC hiện đại.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className="scroll-smooth">
      <body className="bg-slate-950 font-sans text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
