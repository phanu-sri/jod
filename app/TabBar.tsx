import Link from "next/link";

export default function TabBar() {
    return (
        <nav aria-label="เมนูหลัก">
            <Link href="/">วันนี้</Link>
            <Link href="/history">ประวัติ</Link>
        </nav>
    )
}