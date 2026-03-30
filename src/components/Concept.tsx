import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";

export default function Concept() {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-5xl mx-auto px-4">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="inline-block w-8 h-px bg-accent-red mb-4" />
            <h2 className="font-[family-name:var(--font-shippori-mincho)] text-2xl md:text-3xl tracking-widest mb-2">
              百年の味
            </h2>
            <p className="text-text-muted text-sm tracking-wider">
              A Century of Flavor
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <ScrollReveal>
            <div className="relative aspect-[4/3] rounded overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1557872943-16a5ac26437e?w=800&h=600&fit=crop&q=80"
                alt="中華そばイメージ"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/40 to-transparent" />
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="space-y-6">
              <p className="text-base md:text-lg leading-[1.9] text-text-primary/90">
                大正時代末期、ここ弘前の地に小さなラーメン店が誕生しました。
              </p>
              <p className="text-base md:text-lg leading-[1.9] text-text-primary/90">
                以来百年、来々軒は津軽ラーメンの元祖として、
                変わらぬ味を守り続けています。
                煮干しの効いた澄んだスープに、
                ちぢれ麺がよく絡む一杯。
              </p>
              <p className="text-base md:text-lg leading-[1.9] text-text-primary/90">
                「100年食堂」として青森県内最古級の歴史を持つ当店は、
                地元の方々はもちろん、全国からお客様をお迎えしております。
              </p>
              <div className="pt-4">
                <span className="inline-block w-12 h-px bg-accent-gold/40" />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
