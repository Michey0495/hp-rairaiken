import type { Metadata } from "next";
import { Shippori_Mincho, Zen_Kaku_Gothic_New } from "next/font/google";
import "./globals.css";

const shipporiMincho = Shippori_Mincho({
  weight: ["400", "600", "700"],
  subsets: ["latin"],
  variable: "--font-shippori-mincho",
  display: "swap",
});

const zenKaku = Zen_Kaku_Gothic_New({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-zen-kaku",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rairaiken.ezoai.jp"),
  title: "来々軒 | 大正創業・津軽ラーメンの元祖 - 弘前市",
  description:
    "青森県弘前市、大正時代末期創業の老舗ラーメン店「来々軒」。100年以上愛され続ける津軽ラーメンの元祖。中華そば、ヂャヂャラーメン、塩焼きそばなど。",
  openGraph: {
    title: "来々軒 | 大正創業・津軽ラーメンの元祖",
    description:
      "青森県弘前市、大正時代末期創業。100年以上愛され続ける津軽ラーメンの元祖。",
    type: "website",
    locale: "ja_JP",
    siteName: "来々軒",
  },
  twitter: {
    card: "summary_large_image",
    title: "来々軒 | 大正創業・津軽ラーメンの元祖",
    description:
      "青森県弘前市、大正時代末期創業。100年以上愛され続ける津軽ラーメンの元祖。",
  },
  keywords: [
    "来々軒",
    "弘前",
    "ラーメン",
    "津軽ラーメン",
    "中華そば",
    "100年食堂",
    "大正創業",
    "青森",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${shipporiMincho.variable} ${zenKaku.variable}`}
    >
      <body className="font-[family-name:var(--font-zen-kaku)] antialiased">
        {children}
      </body>
    </html>
  );
}
