import Image from "next/image";
import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "メニュー | 来々軒 - 弘前市",
  description:
    "来々軒のメニュー。中華そば、ヂャヂャラーメン、塩焼きそば、餃子など。大正創業の味をお楽しみください。",
};

const featured = {
  name: "中華そば",
  description:
    "来々軒の看板メニュー。煮干しの効いた澄んだスープに、ちぢれ麺がよく絡む津軽ラーメンの原点。大正から変わらぬ一杯。",
  price: "〜999円",
  image:
    "https://images.unsplash.com/photo-1591814468924-caf88d1232e1?w=800&h=600&fit=crop&q=80",
};

const menuItems = [
  {
    category: "麺類",
    items: [
      {
        name: "ヂャヂャラーメン",
        description: "独特の味噌ダレが特徴の来々軒名物。",
        image:
          "https://images.unsplash.com/photo-1555126634-323283e090fa?w=600&h=400&fit=crop&q=80",
      },
      {
        name: "塩焼きそば",
        description: "あっさりとした塩味の焼きそば。香ばしい仕上がり。",
        image:
          "https://images.unsplash.com/photo-1553621042-f6e147245754?w=600&h=400&fit=crop&q=80",
      },
    ],
  },
  {
    category: "一品料理",
    items: [
      {
        name: "餃子",
        description: "手作りの焼き餃子。ラーメンのお供に。",
        image:
          "https://images.unsplash.com/photo-1496116218417-1a56f0dbf757?w=600&h=400&fit=crop&q=80",
      },
    ],
  },
];

export default function MenuPage() {
  return (
    <>
      <Navigation />
      <main className="pt-16">
        {/* Header */}
        <section className="py-20 md:py-28 text-center">
          <span className="inline-block w-8 h-px bg-accent-red mb-4" />
          <h1 className="font-[family-name:var(--font-shippori-mincho)] text-3xl md:text-4xl tracking-widest mb-2">
            メニュー
          </h1>
          <p className="text-text-muted text-sm tracking-wider">Menu</p>
        </section>

        {/* Featured */}
        <section className="pb-20 md:pb-28">
          <div className="max-w-5xl mx-auto px-4">
            <ScrollReveal>
              <div className="grid md:grid-cols-2 gap-10 items-center">
                <div className="relative aspect-[4/3] rounded overflow-hidden">
                  <Image
                    src={featured.image}
                    alt={featured.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority
                  />
                </div>
                <div>
                  <p className="text-accent-gold text-xs tracking-[0.2em] mb-3">
                    看板メニュー
                  </p>
                  <h2 className="font-[family-name:var(--font-shippori-mincho)] text-2xl md:text-3xl tracking-wider mb-4">
                    {featured.name}
                  </h2>
                  <p className="text-text-primary/80 text-base leading-[1.9] mb-4">
                    {featured.description}
                  </p>
                  <p className="text-accent-gold text-sm">{featured.price}</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Categories */}
        {menuItems.map((cat) => (
          <section
            key={cat.category}
            className="pb-20 md:pb-24"
          >
            <div className="max-w-5xl mx-auto px-4">
              <ScrollReveal>
                <h3 className="font-[family-name:var(--font-shippori-mincho)] text-xl tracking-widest mb-8 pb-3 border-b border-border">
                  {cat.category}
                </h3>
              </ScrollReveal>
              <div className="grid md:grid-cols-2 gap-8">
                {cat.items.map((item) => (
                  <ScrollReveal key={item.name}>
                    <div className="group bg-bg-card border border-border rounded-lg overflow-hidden hover:border-accent-gold/20 transition-all duration-200 cursor-pointer">
                      <div className="relative aspect-[3/2] overflow-hidden">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                      </div>
                      <div className="p-5">
                        <h4 className="font-[family-name:var(--font-shippori-mincho)] text-lg tracking-wider mb-2">
                          {item.name}
                        </h4>
                        <p className="text-text-muted text-sm leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </section>
        ))}

        {/* Price note */}
        <section className="pb-20">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <ScrollReveal>
              <div className="bg-bg-card border border-border rounded-lg p-6">
                <p className="text-text-muted text-sm leading-relaxed">
                  価格帯: 〜999円
                </p>
                <p className="text-text-muted text-xs mt-2">
                  ※メニュー内容は仕入れ状況等により変更になる場合があります
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
