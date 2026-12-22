import { CATEGORIES } from "@/constants/categories";
import { money } from "@/lib/format";
import { Expense } from "@/types/expense";

export default function ExpenseItem({
  item,
  onClick,
}: {
  item: Expense;
  onClick?: () => void;
}) {
  const category = CATEGORIES[item.type];

  const content = (
    <>
      <div className="flex items-center flex-1 gap-3">
        <div
          className={`w-10 h-10 rounded-full flex items-center justify-center ${category.soft}`}
        >
          <div className={`w-3 h-3 rounded-full ${category.color}`} />
        </div>
        <div>
          <p className="text-[17px] font-medium">
            {item.name}{" "}
            <span className="text-[15px] font-rounded text-ink/60">
              x{item.count}
            </span>
          </p>
          <p className="text-[14px] text-ink/65">{category.label}</p>
        </div>
      </div>

      <div className="text-right">
        <p className="text-[17px] font-rounded font-semibold">
          ฿{money(item.price * item.count)}
        </p>
        <p className="text-[13px] font-rounded text-ink/60">{item.time}</p>
      </div>
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="w-full text-left flex items-center gap-3 px-3.5 py-3"
      >
        {content}
      </button>
    );
  }

  return <div className="flex items-center gap-3 px-3.5 py-3">{content}</div>;
}
