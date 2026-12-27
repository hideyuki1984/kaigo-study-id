import type { Metadata, Viewport } from "next";
import "./globals.css";

const basePath = process.env.NODE_ENV === "production" ? "/kaigo-study-id" : "";

export const metadata: Metadata = {
  title: "Kaigo Study ID — 介護福祉士 受験対策アプリ",
  description:
    "インドネシア出身の特定技能スタッフ向け 介護福祉士国家試験 受験対策・学習努力管理アプリ",
  manifest: `${basePath}/manifest.json`,
  icons: {
    icon: `${basePath}/icon.svg`,
    apple: `${basePath}/icon.svg`,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f766e",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="min-h-screen bg-[#f6f9f8] text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
