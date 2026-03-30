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
    images: [
      {
        url: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=1200&h=630&fit=crop&q=80",
        width: 1200,
        height: 630,
        alt: "来々軒 - 津軽ラーメンの元祖",
      },
    ],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Restaurant",
              name: "来々軒",
              description:
                "大正時代末期創業、青森県弘前市の津軽ラーメン元祖。100年食堂として知られる老舗ラーメン店。",
              url: "https://rairaiken.ezoai.jp",
              telephone: "0172-32-4828",
              address: {
                "@type": "PostalAddress",
                streetAddress: "大字茂森町16",
                addressLocality: "弘前市",
                addressRegion: "青森県",
                postalCode: "036-8214",
                addressCountry: "JP",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 40.59,
                longitude: 140.46,
              },
              servesCuisine: ["ラーメン", "中華"],
              priceRange: "~999円",
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Monday", "Tuesday", "Friday", "Saturday"],
                  opens: "11:00",
                  closes: "14:00",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Monday", "Tuesday", "Friday", "Saturday"],
                  opens: "17:30",
                  closes: "19:30",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Wednesday", "Sunday"],
                  opens: "11:00",
                  closes: "14:00",
                },
              ],
              paymentAccepted: "Cash",
              currenciesAccepted: "JPY",
              numberOfEmployees: { "@type": "QuantitativeValue" },
              maximumAttendeeCapacity: 18,
              acceptsReservations: false,
              hasParking: true,
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
