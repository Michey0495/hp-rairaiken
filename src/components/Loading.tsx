"use client";

import { useState, useEffect } from "react";

export default function Loading() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHidden(true), 2800);
    return () => clearTimeout(timer);
  }, []);

  if (hidden) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-bg-primary flex flex-col items-center justify-center animate-loading-out">
      {/* Steam effect */}
      <div className="relative mb-6">
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 flex gap-2">
          <span className="block w-px h-6 bg-accent-gold/30 rounded-full animate-steam" />
          <span className="block w-px h-6 bg-accent-gold/20 rounded-full animate-steam delay-300" />
          <span className="block w-px h-6 bg-accent-gold/30 rounded-full animate-steam delay-500" />
        </div>
      </div>
      <h1 className="font-[family-name:var(--font-shippori-mincho)] text-3xl md:text-4xl text-accent-gold tracking-[0.3em] animate-fade-in">
        来々軒
      </h1>
      <p className="mt-3 text-text-muted text-xs tracking-[0.2em] animate-fade-in delay-300">
        大正創業 — 津軽ラーメンの元祖
      </p>
      <div className="mt-8 w-12 h-px bg-accent-red/50 animate-fade-in delay-500" />
    </div>
  );
}
