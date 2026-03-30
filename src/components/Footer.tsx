import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-bg-secondary border-t border-border">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <p className="font-[family-name:var(--font-shippori-mincho)] text-accent-gold text-lg tracking-widest mb-2">
              来々軒
            </p>
            <p className="text-text-muted text-xs leading-relaxed">
              〒036-8214 青森県弘前市大字茂森町16
              <br />
              TEL: 0172-32-4828
            </p>
          </div>
          <div className="flex gap-6 text-xs text-text-muted">
            <Link href="/" className="hover:text-text-primary transition-colors">トップ</Link>
            <Link href="/menu" className="hover:text-text-primary transition-colors">メニュー</Link>
            <Link href="/info" className="hover:text-text-primary transition-colors">店舗情報</Link>
            <Link href="/contact" className="hover:text-text-primary transition-colors">お問い合わせ</Link>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border text-center">
          <p className="text-text-muted text-[10px] leading-relaxed mb-2">
            ※掲載写真はイメージです。実際の料理・店内とは異なります。
          </p>
          <p className="text-text-muted text-[10px]">
            本サイトはEZOAIによるデモ制作です
          </p>
        </div>
      </div>
    </footer>
  );
}
