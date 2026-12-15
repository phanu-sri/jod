import { Expense } from "./types";

export type DayGroup = { date: string; total: number; items: Expense[] };

export function groupByDay(expenses: Expense[], month: string) {
  const inMonth = expenses.filter((e) => e.date.startsWith(month));

  const group = new Map<string, DayGroup>();

  for (const e of inMonth) {
    const g = group.get(e.date);
    if (!g) {
      group.set(e.date, { date: e.date, total: e.price * e.count, items: [e] });
    } else {
      g.total += e.price * e.count;
      g.items.push(e);
    }
  }

  for (const g of group.values()) {
    g.items.sort((a, b) => {
      if (a.time > b.time) return -1;
      return 1;
    });
  }

  return [...group.values()].sort((a, b) => {
    if (a.date > b.date) return -1;
    return 1;
  });
}
