import { CATEGORIES } from "@/constants/categories";
import { money } from "@/lib/format";
import { CategoryKey, Expense } from "@/types/expense";

export default function TotalCard({
  title,
  items,
}: {
  title: string;
  items: Expense[];
}) {
  let total = 0;
  const byType: Partial<Record<CategoryKey, number>> = {};

  for (const item of items) {
    const sum = item.price * item.count;
    total += sum;
    byType[item.type] = (byType[item.type] || 0) + sum;
  }

  const entries = Object.entries(byType) as [CategoryKey, number][];

  return (
    <div className="bg-white rounded-[28px] p-5.5 mt-4 shadow-[0_2px_6px_rgba(43,31,23,0.06),0_12px_32px_-4px_rgba(43,31,23,0.10)]">
      <p className="text-[15px] font-medium text-ink/65">{title}</p>
      <p className="flex items-baseline gap-1.5">
        <span className="font-rounded text-[64px] font-bold leading-none">
          ฿{money(total)}
        </span>
        <span className="text-[20px] font-medium text-ink/80">บาท</span>
      </p>

      <div className="mt-3 flex h-3.5 gap-0.75 overflow-hidden rounded-full">
        {entries.map(([cat, sum]) => (
          <div
            key={cat}
            className={CATEGORIES[cat].color}
            style={{ width: total > 0 ? `${(sum / total) * 100}%` : "0%" }}
          />
        ))}
      </div>

      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 text-[13px]">
        {entries.map(([cat, sum]) => (
          <div key={cat} className="flex items-baseline gap-1.5">
            <div
              className={`w-2 h-2 rounded-full ${CATEGORIES[cat].color}`}
            />
            <span className="text-ink/65">{CATEGORIES[cat].label}</span>
            <span className="font-rounded font-semibold">{money(sum)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
