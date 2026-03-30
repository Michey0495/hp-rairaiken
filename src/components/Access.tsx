import ScrollReveal from "@/components/ScrollReveal";

export default function Access() {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-5xl mx-auto px-4">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="inline-block w-8 h-px bg-accent-red mb-4" />
            <h2 className="font-[family-name:var(--font-shippori-mincho)] text-2xl md:text-3xl tracking-widest mb-2">
              アクセス
            </h2>
            <p className="text-text-muted text-sm tracking-wider">Access</p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-10">
          <ScrollReveal>
            <div className="space-y-5 text-sm">
              <dl className="space-y-4">
                <div>
                  <dt className="text-text-muted text-xs mb-1">住所</dt>
                  <dd>〒036-8214 青森県弘前市大字茂森町16</dd>
                </div>
                <div>
                  <dt className="text-text-muted text-xs mb-1">電話番号</dt>
                  <dd>
                    <a
                      href="tel:0172-32-4828"
                      className="text-accent-gold hover:text-accent-gold-light transition-colors"
                    >
                      0172-32-4828
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-text-muted text-xs mb-1">駐車場</dt>
                  <dd>あり（店前2台・裏5台）</dd>
                </div>
                <div>
                  <dt className="text-text-muted text-xs mb-1">予約</dt>
                  <dd>不可</dd>
                </div>
                <div>
                  <dt className="text-text-muted text-xs mb-1">座席数</dt>
                  <dd>18席</dd>
                </div>
              </dl>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="aspect-[4/3] rounded overflow-hidden border border-border">
              <iframe
                src="https://maps.google.com/maps?q=%E9%9D%92%E6%A3%AE%E7%9C%8C%E5%BC%98%E5%89%8D%E5%B8%82%E5%A4%A7%E5%AD%97%E8%8C%82%E6%A3%AE%E7%94%BA16+%E6%9D%A5%E3%80%85%E8%BB%92&t=m&z=16&output=embed&hl=ja"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(0.9) hue-rotate(180deg)" }}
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
  );
}
