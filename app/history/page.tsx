"use client";

import { useEffect } from "react";
import { groupByDay } from "../history";

export default function HistoryPage() {
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("expenses") || "[]");
    console.log(groupByDay(saved, "2026-12"));
  }, []);

  return (
    <main className="px-4 pt-6 pb-2.5">
      <h1 className="text-[34px] font-bold">ประวัติ</h1>
    </main>
  );
}
