import { Expense } from "@/types/expense";

const STORAGE_KEY = "expenses";
const EMPTY: Expense[] = [];

let cachedRaw: string | null = null;
let cachedList: Expense[] = EMPTY;
const listeners = new Set<() => void>();

export function subscribeExpenses(callback: () => void) {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

export function getExpensesSnapshot(): Expense[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw !== cachedRaw) {
      cachedRaw = raw;
      cachedList = raw ? JSON.parse(raw) : EMPTY;
    }
    return cachedList;
  } catch {
    return EMPTY;
  }
}

export function getExpensesServerSnapshot(): Expense[] {
  return EMPTY;
}

export function saveExpenses(expenses: Expense[]) {
  const old = localStorage.getItem("expenses");
  if (old !== null) {
    try {
      JSON.parse(old);
    } catch {
      localStorage.setItem("expenses_backup", old);
    }
  }
  const raw = JSON.stringify(expenses);
  localStorage.setItem(STORAGE_KEY, raw);
  cachedRaw = raw;
  cachedList = expenses;
  listeners.forEach((fn) => fn());
}
