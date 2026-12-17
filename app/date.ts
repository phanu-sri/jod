export function formatDate(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function nowTime() {
  const t = new Date();
  const h = String(t.getHours()).padStart(2, "0");
  const m = String(t.getMinutes()).padStart(2, "0");
  return `${h}:${m}`;
}

export function thaiDateLabel() {
  return new Date().toLocaleDateString("th-TH", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

export function todayString() {
  return formatDate(new Date());
}

export function whenLabel(date: string, time: string, today: string) {
  if (date === today) return `วันนี้ ${time}`;

  const yesterday = new Date(`${today}T00:00`);
  yesterday.setDate(yesterday.getDate() - 1);

  if (date === formatDate(yesterday)) return `เมื่อวาน ${time}`;

  const d = new Date(`${date}T00:00`);
  const short = d.toLocaleDateString("th-TH", {
    day: "numeric",
    month: "short",
  });
  return `${short} ${time}`;
}

export function dayLabel(date: string, today: string) {
  const d = new Date(`${date}T00:00`);
  const short = d.toLocaleDateString("th-TH", {
    day: "numeric",
    month: "short",
  });

  if (date === today) return `วันนี้ · ${short}`;

  const yesterday = new Date(`${today}T00:00`);
  yesterday.setDate(yesterday.getDate() - 1);
  if (date === formatDate(yesterday)) return `เมื่อวาน · ${short}`;

  return short;
}

export function shiftMonth(month: string, delta: number) {
  const [y, m] = month.split("-").map(Number);
  const d = new Date(y, m - 1 + delta, 1);
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  return `${d.getFullYear()}-${mm}`;
}

export function monthLabel(month: string) {
  const [y, m] = month.split("-").map(Number);
  const d = new Date(y, m - 1, 1);
  return d.toLocaleDateString("th-TH", { month: "long", year: "numeric" });
}
