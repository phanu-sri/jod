import { Expense } from "./types";

export function groupByDay(expenses: Expense[], month: string) {
  const inMonth = expenses.filter((e) => e.date.startsWith(month));

  return inMonth;
}
