"use client";

import { useSyncExternalStore } from "react";
import {
  getExpensesServerSnapshot,
  getExpensesSnapshot,
  saveExpenses,
  subscribeExpenses,
} from "@/lib/storage";
import { Expense } from "@/types/expense";

export function useExpenses() {
  const items = useSyncExternalStore(
    subscribeExpenses,
    getExpensesSnapshot,
    getExpensesServerSnapshot,
  );

  function addExpense(newItem: Expense) {
    saveExpenses([...items, newItem]);
  }

  function updateExpense(updatedItem: Expense) {
    saveExpenses(
      items.map((x) => (x.id === updatedItem.id ? updatedItem : x)),
    );
  }

  function deleteExpense(id: string) {
    saveExpenses(items.filter((x) => x.id !== id));
  }

  return {
    items,
    addExpense,
    updateExpense,
    deleteExpense,
  };
}
