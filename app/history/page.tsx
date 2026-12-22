"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "@tailgrids/icons";
import ExpenseItem from "@/components/expense/ExpenseItem";
import TotalCard from "@/components/expense/TotalCard";
import { useExpenses } from "@/hooks/useExpenses";
import { useToday } from "@/hooks/useToday";
import { dayLabel, monthLabel, shiftMonth } from "@/lib/date";
import { groupExpensesByDay } from "@/lib/expense";
import { money } from "@/lib/format";

export default function HistoryPage() {
  const { items } = useExpenses();
  const { today } = useToday();
  const [selectedMonth, setSelectedMonth] = useState<string | null>(null);

  const thisMonth = today.slice(0, 7);
  const month = selectedMonth ?? thisMonth;

  const groups = groupExpensesByDay(items, month);
  const monthItems = groups.flatMap((g) => g.items);

  return (
    <main className="px-4 pt-6 pb-2.5">
      <h1 className="text-[34px] font-bold">ประวัติ</h1>

      <div className="mt-2 flex items-center gap-1">
        <button
          type="button"
          aria-label="เดือนก่อนหน้า"
          onClick={() => setSelectedMonth(shiftMonth(month, -1))}
          className="w-11 h-11 flex items-center justify-center rounded-full text-ink/65"
        >
          <ChevronLeft size={22} aria-hidden="true" />
        </button>
        <p className="text-[17px] font-semibold">
          {month ? monthLabel(month) : ""}
        </p>
        <button
          type="button"
          aria-label="เดือนถัดไป"
          disabled={month === thisMonth}
          onClick={() => setSelectedMonth(shiftMonth(month, +1))}
          className="w-11 h-11 flex items-center justify-center rounded-full text-ink/65 disabled:opacity-25"
        >
          <ChevronRight size={22} aria-hidden="true" />
        </button>
      </div>

      {groups.length === 0 ? (
        <p className="mt-10 text-center text-[15px] text-ink/65">
          ยังไม่มีรายการในเดือนนี้
        </p>
      ) : (
        <>
          <TotalCard title="ใช้ไปเดือนนี้" items={monthItems} />
          {groups.map((g) => (
            <section key={g.date} className="mt-7">
              <div className="flex items-baseline justify-between">
                <h2 className="font-semibold text-[20px]">
                  {dayLabel(g.date, today)}
                </h2>
                <p className="font-semibold font-rounded text-[17px]">
                  ฿{money(g.total)}
                </p>
              </div>

              <div className="mt-2.5 bg-white rounded-[26px] border border-ink/5 overflow-hidden divide-y divide-line">
                {g.items.map((item) => (
                  <ExpenseItem key={item.id} item={item} />
                ))}
              </div>
            </section>
          ))}
        </>
      )}
    </main>
  );
}
