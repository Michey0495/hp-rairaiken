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
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3088.5!2d140.46!3d40.59!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2z5p2l44CF6LuS!5e0!3m2!1sja!2sjp!4v1"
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
