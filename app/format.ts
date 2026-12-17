export function money(n: number) {
  return n.toLocaleString("en-US");
}

// shortcut: แก้ตัวเลขตรงกลางแล้วเคอร์เซอร์จะกระโดดไปท้ายสุด ถ้ารำคาญค่อยคำนวณตำแหน่งเคอร์เซอร์ใหม่
export function moneyInput(raw: string) {
  const [int, dec] = raw.split(".");                                     // แยกส่วนหน้า/หลังจุด
  const intPart = int ? Number(int).toLocaleString("en-US") : "";        // ใส่ลูกน้ำเฉพาะส่วนหน้า
  return dec === undefined ? intPart : `${intPart}.${dec}`;              // ถ้ามีจุด ต่อส่วนหลังกลับเข้าไป
}