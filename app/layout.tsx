import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://yucheng-systems-portfolio.nagaoapi.chatgpt.site"
).replace(/\/$/, "");
const socialPreviewUrl = `${siteUrl}/resume-social-preview.png`;

export const metadata: Metadata = {
  title: "鄭宇呈｜系統分析 × 架構設計 × 工程實作",
  description: "鄭宇呈的個人履歷網站。七年以上軟體開發經驗，專注系統分析、架構設計、全端工程與 AI 協作交付。",
  metadataBase: new URL(siteUrl),
  openGraph: {
    title: "鄭宇呈｜讓複雜需求成為可以實作與驗證的系統",
    description: "系統分析、架構設計與工程實作。",
    type: "website",
    locale: "zh_TW",
    images: [{ url: socialPreviewUrl, width: 1200, height: 630, alt: "鄭宇呈個人履歷網站" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "鄭宇呈｜系統分析 × 架構設計 × 工程實作",
    description: "讓複雜需求成為可以實作、驗證與持續演進的系統。",
    images: [socialPreviewUrl],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-Hant"><body className={`${geist.variable} ${geistMono.variable}`}>{children}</body></html>;
}
