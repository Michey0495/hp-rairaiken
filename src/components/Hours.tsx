import ScrollReveal from "@/components/ScrollReveal";

const schedule = [
  { day: "月曜", lunch: "11:00〜14:00", dinner: "17:30〜19:30" },
  { day: "火曜", lunch: "11:00〜14:00", dinner: "17:30〜19:30" },
  { day: "水曜", lunch: "11:00〜14:00", dinner: "—" },
  { day: "木曜", lunch: "定休日", dinner: "" },
  { day: "金曜", lunch: "11:00〜14:00", dinner: "17:30〜19:30" },
  { day: "土曜", lunch: "11:00〜14:00", dinner: "17:30〜19:30" },
  { day: "日曜", lunch: "11:00〜14:00", dinner: "—" },
];

export default function Hours() {
  return (
    <section className="py-24 md:py-32 bg-bg-secondary">
      <div className="max-w-3xl mx-auto px-4">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="inline-block w-8 h-px bg-accent-red mb-4" />
            <h2 className="font-[family-name:var(--font-shippori-mincho)] text-2xl md:text-3xl tracking-widest mb-2">
              営業時間
            </h2>
            <p className="text-text-muted text-sm tracking-wider">
              Business Hours
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="bg-bg-card border border-border rounded-lg overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="py-3 px-4 text-left text-text-muted font-normal w-24">
                    曜日
                  </th>
                  <th className="py-3 px-4 text-left text-text-muted font-normal">
                    昼の部
                  </th>
                  <th className="py-3 px-4 text-left text-text-muted font-normal">
                    夜の部
                  </th>
                </tr>
              </thead>
              <tbody>
                {schedule.map((s) => (
                  <tr
                    key={s.day}
                    className={`border-b border-border last:border-0 ${
                      s.day === "木曜" ? "text-accent-red/70" : ""
                    }`}
                  >
                    <td className="py-3 px-4 font-medium">{s.day}</td>
                    <td className="py-3 px-4">{s.lunch}</td>
                    <td className="py-3 px-4">{s.dinner}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="mt-8 grid grid-cols-2 gap-4">
            <div className="bg-bg-card border border-border rounded-lg p-4 text-center">
              <p className="text-text-muted text-xs mb-1">定休日</p>
              <p className="font-[family-name:var(--font-shippori-mincho)] text-base">
                木曜日
              </p>
            </div>
            <div className="bg-bg-card border border-border rounded-lg p-4 text-center">
              <p className="text-text-muted text-xs mb-1">お支払い</p>
              <p className="font-[family-name:var(--font-shippori-mincho)] text-base">
                現金のみ
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
