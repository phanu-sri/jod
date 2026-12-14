"use client";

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
        className={`h-14.5 px-6.5 rounded-[27px] flex items-center text-[12px] ${pathname === "/" ? "bg-mango font-semibold text-ink" : "bg-transparent font-medium text-ink/70"}`}
      >
        วันนี้
      </Link>
      <Link
        href="/history"
        className={`h-14.5 px-6.5 rounded-[27px] flex items-center text-[12px] ${pathname === "/history" ? "bg-mango font-semibold text-ink" : "bg-transparent font-medium text-ink/70"}`}
      >
        ประวัติ
      </Link>
    </nav>
  );
}
