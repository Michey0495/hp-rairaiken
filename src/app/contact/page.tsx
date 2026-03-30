import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "お問い合わせ | 来々軒 - 弘前市",
  description:
    "来々軒へのお問い合わせ。お電話にてお気軽にお問い合わせください。TEL: 0172-32-4828",
};

export default function ContactPage() {
  return (
    <>
      <Navigation />
      <main className="pt-16">
        {/* Header */}
        <section className="py-20 md:py-28 text-center">
          <span className="inline-block w-8 h-px bg-accent-red mb-4" />
          <h1 className="font-[family-name:var(--font-shippori-mincho)] text-3xl md:text-4xl tracking-widest mb-2">
            お問い合わせ
          </h1>
          <p className="text-text-muted text-sm tracking-wider">Contact</p>
        </section>

        {/* Phone */}
        <section className="pb-16">
          <div className="max-w-md mx-auto px-4 text-center">
            <ScrollReveal>
              <div className="bg-bg-card border border-border rounded-lg p-8 md:p-10">
                <p className="text-text-muted text-sm mb-6 leading-relaxed">
                  お問い合わせはお電話にてお願いいたします
                </p>
                <a
                  href="tel:0172-32-4828"
                  className="inline-flex items-center gap-3 bg-accent-red/90 hover:bg-accent-red text-white px-8 py-4 rounded-lg text-xl font-medium tracking-wider transition-all duration-200 cursor-pointer animate-pulse-cta"
                >
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  0172-32-4828
                </a>
                <p className="text-text-muted text-xs mt-6">
                  営業時間内にお願いいたします
                </p>
                <div className="mt-6 pt-6 border-t border-border text-left text-sm space-y-2">
                  <p>
                    <span className="text-text-muted">月火金土:</span>{" "}
                    11:00〜14:00 / 17:30〜19:30
                  </p>
                  <p>
                    <span className="text-text-muted">水・日:</span>{" "}
                    11:00〜14:00
                  </p>
                  <p className="text-accent-red/70">
                    <span className="text-text-muted">定休日:</span> 木曜日
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Access */}
        <section className="pb-20 md:pb-28">
          <div className="max-w-4xl mx-auto px-4">
            <ScrollReveal>
              <h2 className="font-[family-name:var(--font-shippori-mincho)] text-xl tracking-widest mb-6 text-center">
                アクセス
              </h2>
            </ScrollReveal>

            <div className="grid md:grid-cols-2 gap-8">
              <ScrollReveal>
                <div className="bg-bg-card border border-border rounded-lg p-6 space-y-4 text-sm">
                  <div>
                    <p className="text-text-muted text-xs mb-1">住所</p>
                    <p>〒036-8214 青森県弘前市大字茂森町16</p>
                  </div>
                  <div>
                    <p className="text-text-muted text-xs mb-1">駐車場</p>
                    <p>あり（店前2台・裏5台 計7台）</p>
                  </div>
                  <div>
                    <p className="text-text-muted text-xs mb-1">備考</p>
                    <p>予約不可・現金のみ</p>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal>
                <div className="aspect-[4/3] rounded-lg overflow-hidden border border-border">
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
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
