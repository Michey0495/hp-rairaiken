import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "店舗情報 | 来々軒 - 弘前市",
  description:
    "来々軒の店舗情報。住所、電話番号、営業時間、アクセス方法など。青森県弘前市大字茂森町16。",
};

const infoItems = [
  { label: "店名", value: "来々軒" },
  { label: "住所", value: "〒036-8214 青森県弘前市大字茂森町16" },
  { label: "電話番号", value: "0172-32-4828", href: "tel:0172-32-4828" },
  {
    label: "営業時間",
    value:
      "月・火・金・土: 11:00〜14:00 / 17:30〜19:30\n水・日: 11:00〜14:00",
  },
  { label: "定休日", value: "木曜日" },
  { label: "座席数", value: "18席" },
  { label: "個室", value: "なし" },
  { label: "予約", value: "不可" },
  { label: "お支払い", value: "現金のみ" },
  { label: "駐車場", value: "あり（店前2台・裏5台 計7台）" },
];

export default function InfoPage() {
  return (
    <>
      <Navigation />
      <main className="pt-16">
        {/* Header */}
        <section className="py-20 md:py-28 text-center">
          <span className="inline-block w-8 h-px bg-accent-red mb-4" />
          <h1 className="font-[family-name:var(--font-shippori-mincho)] text-3xl md:text-4xl tracking-widest mb-2">
            店舗情報
          </h1>
          <p className="text-text-muted text-sm tracking-wider">
            Shop Information
          </p>
        </section>

        {/* Info table */}
        <section className="pb-20 md:pb-28">
          <div className="max-w-3xl mx-auto px-4">
            <ScrollReveal>
              <div className="bg-bg-card border border-border rounded-lg overflow-hidden">
                <dl>
                  {infoItems.map((item, i) => (
                    <div
                      key={item.label}
                      className={`grid grid-cols-[100px_1fr] md:grid-cols-[140px_1fr] gap-4 p-4 md:p-5 ${
                        i < infoItems.length - 1 ? "border-b border-border" : ""
                      }`}
                    >
                      <dt className="text-text-muted text-sm">{item.label}</dt>
                      <dd className="text-sm whitespace-pre-line">
                        {item.href ? (
                          <a
                            href={item.href}
                            className="text-accent-gold hover:text-accent-gold-light transition-colors"
                          >
                            {item.value}
                          </a>
                        ) : (
                          item.value
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Map */}
        <section className="pb-20 md:pb-28">
          <div className="max-w-4xl mx-auto px-4">
            <ScrollReveal>
              <h2 className="font-[family-name:var(--font-shippori-mincho)] text-xl tracking-widest mb-6 text-center">
                地図
              </h2>
              <div className="aspect-[16/9] rounded-lg overflow-hidden border border-border">
                <iframe
                  src="https://maps.google.com/maps?q=%E9%9D%92%E6%A3%AE%E7%9C%8C%E5%BC%98%E5%89%8D%E5%B8%82%E5%A4%A7%E5%AD%97%E8%8C%82%E6%A3%AE%E7%94%BA16+%E6%9D%A5%E3%80%85%E8%BB%92&t=m&z=16&output=embed&hl=ja"
                  width="100%"
                  height="100%"
                  style={{
                    border: 0,
                    filter: "invert(0.9) hue-rotate(180deg)",
                  }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="来々軒の地図"
                />
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
