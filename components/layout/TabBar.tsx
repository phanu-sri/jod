"use client";

import { CalendarTime, Home } from "@tailgrids/icons";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function TabBar() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="เมนูหลัก"
      className="fixed bottom-5 left-1/2 -translate-x-1/2 flex p-1.25 bg-white rounded-4xl border border-ink/7 shadow-[0_8px_24px_rgba(0,0,0,0.14)]"
    >
      <Link
        href="/"
        className={`h-14.5 px-6.5 rounded-[27px] flex flex-col justify-center gap-0.5 items-center text-[12px] ${
          pathname === "/"
            ? "bg-mango font-semibold text-ink"
            : "bg-transparent font-medium text-ink/70"
        }`}
      >
        <Home size={22} aria-hidden="true" />
        <span>วันนี้</span>
      </Link>
      <Link
        href="/history"
        className={`h-14.5 px-6.5 rounded-[27px] flex flex-col justify-center gap-0.5 items-center text-[12px] ${
          pathname === "/history"
            ? "bg-mango font-semibold text-ink"
            : "bg-transparent font-medium text-ink/70"
        }`}
      >
        <CalendarTime size={22} aria-hidden="true" />
        <span>ประวัติ</span>
      </Link>
    </nav>
  );
}
