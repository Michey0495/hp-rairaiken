import ScrollReveal from "@/components/ScrollReveal";

export default function PhoneCTA() {
  return (
    <section className="py-20 bg-bg-secondary">
      <div className="max-w-md mx-auto px-4 text-center">
        <ScrollReveal>
          <p className="text-text-muted text-sm mb-4 tracking-wider">
            ご予約は承っておりません。直接ご来店ください。
          </p>
          <p className="text-text-muted text-xs mb-6">
            お問い合わせはお電話にて
          </p>
          <a
            href="tel:0172-32-4828"
            className="inline-flex items-center gap-3 bg-accent-red/90 hover:bg-accent-red text-white px-8 py-4 rounded-lg text-lg font-medium tracking-wider transition-all duration-200 cursor-pointer animate-pulse-cta"
          >
            <svg
              width="20"
              height="20"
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
          <p className="text-text-muted text-xs mt-4">
            営業時間内にお願いいたします
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
