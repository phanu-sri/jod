import { formatDate } from "./date";
import { Expense } from "./types";

export function frequentItems(expenses: Expense[], today: string): Expense[] {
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
    if (a.count !== b.count) {
      return b.count - a.count;
    }
    if (a.latest.date + a.latest.time > b.latest.date + b.latest.time) {
      return -1;
    }
    return 1;
  });

  return sorted.slice(0, 4).map((g) => g.latest);
}
