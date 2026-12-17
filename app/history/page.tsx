"use client";

import { useEffect, useState } from "react";
import { Expense } from "../types";
import { groupByDay } from "../history";
import { CATEGORIES } from "../categories";
import { dayLabel, todayString, shiftMonth, monthLabel } from "../date";
import { ChevronLeft, ChevronRight } from "@tailgrids/icons";
import TotalCard from "../TotalCard";
import { money } from "../format";

export default function HistoryPage() {
  const [items, setItems] = useState<Expense[]>([]);
  const [today, setToday] = useState("");
  const [month, setMonth] = useState("");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("expenses") || "[]");
    setItems(saved);
    setToday(todayString());
    setMonth(todayString().slice(0, 7));
  }, []);

  useEffect(() => {
    function onVisible() {
      if (document.visibilityState === "visible") {
        setToday(todayString());
      }
    }

    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, []);

  const groups = groupByDay(items, month);
  const monthItems = groups.flatMap((g) => g.items);
  const thisMonth = today.slice(0, 7);

  return (
    <main className="px-4 pt-6 pb-2.5">
      <h1 className="text-[34px] font-bold">ประวัติ</h1>

      <div className="mt-2 flex items-center gap-1">
        <button
          type="button"
          aria-label="เดือนก่อนหน้า"
          onClick={() => setMonth(shiftMonth(month, -1))}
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
          onClick={() => setMonth(shiftMonth(month, +1))}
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
                  <div
                    key={item.id}
                    className="flex items-center gap-3 px-3.5 py-3"
                  >
                    <div className="flex items-center flex-1 gap-3">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center ${CATEGORIES[item.type].soft}`}
                      >
                        <div
                          className={`w-3 h-3 rounded-full ${CATEGORIES[item.type].color}`}
                        ></div>
                      </div>
                      <div>
                        <p className="text-[17px] font-medium">
                          {item.name}{" "}
                          <span className="text-[15px] font-rounded text-ink/60">
                            x{item.count}
                          </span>
                        </p>
                        <p className="text-[14px] text-ink/65">
                          {CATEGORIES[item.type].label}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[17px] font-rounded font-semibold">
                        ฿{money(item.price * item.count)}
                      </p>
                      <p className="text-[13px] font-rounded text-ink/60">
                        {item.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </>
      )}
    </main>
  );
}
