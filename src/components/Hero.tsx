"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 2600);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=1920&h=1080&fit=crop&q=80"
        alt="ラーメンイメージ"
        fill
        className="object-cover"
        priority
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-bg-primary/70 via-bg-primary/50 to-bg-primary" />

      <div
        className={`relative z-10 text-center px-4 transition-all duration-1000 ${
          loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <div className="mb-6">
          <span className="inline-block w-8 h-px bg-accent-gold mb-4" />
          <p className="text-accent-gold text-xs tracking-[0.3em] mb-2">
            大正創業
          </p>
        </div>
        <h1 className="font-[family-name:var(--font-shippori-mincho)] text-5xl md:text-7xl font-bold tracking-[0.15em] mb-6">
          来々軒
        </h1>
        <p className="font-[family-name:var(--font-shippori-mincho)] text-lg md:text-xl text-text-primary/80 tracking-widest mb-2">
          津軽ラーメンの元祖
        </p>
        <p className="text-text-muted text-sm tracking-wider mt-4">
          百年の歴史が紡ぐ、一杯の物語
        </p>
        <div className="mt-10">
          <span className="inline-block w-px h-12 bg-accent-gold/40 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
