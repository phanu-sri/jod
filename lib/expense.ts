import { formatDate } from "@/lib/date";
import { CategoryKey, Expense } from "@/types/expense";

export type DayGroup = {
  date: string;
  total: number;
  items: Expense[];
};

export type ExpenseFormValues = {
  name: string;
  price: string;
  count: number;
  type: CategoryKey | "";
  date: string;
  time: string;
};

export function getTodayExpenses(
  expenses: Expense[],
  today: string,
): Expense[] {
  return expenses
    .filter((item) => item.date === today)
    .sort((a, b) => (a.time > b.time ? -1 : 1));
}

export function getFrequentItems(
  expenses: Expense[],
  today: string,
): Expense[] {
  const d = new Date(`${today}T00:00`);
  d.setDate(d.getDate() - 30);
  const cutoff = formatDate(d);

  const recent = expenses.filter((e) => e.date >= cutoff);
  const groups = new Map<string, { count: number; latest: Expense }>();

  for (const e of recent) {
    const key = e.name.trim().toUpperCase();
    const g = groups.get(key);

    if (!g) {
      groups.set(key, { count: 1, latest: e });
    } else {
      g.count += 1;
      if (e.date + e.time > g.latest.date + g.latest.time) {
        g.latest = e;
      }
    }
  }

  const sorted = [...groups.values()].sort((a, b) => {
    if (a.count !== b.count) return b.count - a.count;
    return a.latest.date + a.latest.time > b.latest.date + b.latest.time
      ? -1
      : 1;
  });

  return sorted.slice(0, 4).map((g) => g.latest);
}

export function groupExpensesByDay(
  expenses: Expense[],
  month: string,
): DayGroup[] {
  const inMonth = expenses.filter((e) => e.date.startsWith(month));
  const groups = new Map<string, DayGroup>();

  for (const e of inMonth) {
    const g = groups.get(e.date);
    if (!g) {
      groups.set(e.date, {
        date: e.date,
        total: e.price * e.count,
        items: [e],
      });
    } else {
      g.total += e.price * e.count;
      g.items.push(e);
    }
  }

  for (const g of groups.values()) {
    g.items.sort((a, b) => (a.time > b.time ? -1 : 1));
  }

  return [...groups.values()].sort((a, b) => (a.date > b.date ? -1 : 1));
}

export function validateExpenseForm(
  values: ExpenseFormValues,
  today: string,
): Record<string, string> {
  const errors: Record<string, string> = {};

  if (values.name.trim() === "") errors.name = "กรุณาใส่ชื่อรายการ";
  if (Number(values.price) <= 0) errors.price = "ราคาต้องมากกว่า 0";
  if (values.count < 1) errors.count = "กรุณาใส่จำนวนสิ่งที่ซื้อ";
  if (values.type === "") errors.type = "กรุณาใส่หมวดหมู่ของสิ่งที่ซื้อ";
  if (values.date === "") errors.date = "กรุณาใส่วันที่";
  if (values.date > today) errors.date = "เลือกวันในอนาคตไม่ได้";
  if (values.time === "") errors.time = "กรุณาใส่เวลา";

  return errors;
}
