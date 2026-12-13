"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function TabBar() {
  const pathname = usePathname();
  return (
    <nav aria-label="เมนูหลัก">
      <Link href="/" className={pathname === "/" ? "font-bold" : ""}>
        วันนี้
      </Link>
      <Link
        href="/history"
        className={pathname === "/history" ? "font-bold" : ""}
      >
        ประวัติ
      </Link>
    </nav>
  );
}
