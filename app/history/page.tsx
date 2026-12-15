"use client";

import { useEffect, useState } from "react";
import { Expense } from "../types";
import { groupByDay } from "../history";

export default function HistoryPage() {
  const [items, setItems] = useState<Expense[]>([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("expenses") || "[]");
    setItems(saved);
  }, []);

  const groups = groupByDay(items, "2026-12");

  return (
    <main className="px-4 pt-6 pb-2.5">
      <h1 className="text-[34px] font-bold">ประวัติ</h1>

      {groups.map((g) => (
        <div key={g.date} className="mt-7 flex items-baseline justify-between">
          <h2 className="font-semibold text-[20px]">{g.date}</h2>
          <p className="font-semibold font-rounded text-[17px]">฿{g.total}</p>
        </div>
      ))}
    </main>
  );
}
