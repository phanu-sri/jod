"use client";

import { useState } from "react";
import { Plus } from "@tailgrids/icons";
import ExpenseItem from "@/components/expense/ExpenseItem";
import ExpenseSheet from "@/components/expense/ExpenseSheet";
import TotalCard from "@/components/expense/TotalCard";
import { useExpenses } from "@/hooks/useExpenses";
import { useToday } from "@/hooks/useToday";
import { getFrequentItems, getTodayExpenses } from "@/lib/expense";
import { Expense } from "@/types/expense";

export default function Home() {
  const { items, addExpense, updateExpense, deleteExpense } = useExpenses();
  const { today, todayLabel } = useToday();

  const [sheetOpen, setSheetOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Expense | null>(null);

  const todayItems = getTodayExpenses(items, today);
  const frequent = getFrequentItems(items, today);

  function openAddSheet() {
    setEditingItem(null);
    setSheetOpen(true);
  }

  function openEditSheet(item: Expense) {
    setEditingItem(item);
    setSheetOpen(true);
  }

  function closeSheet() {
    setSheetOpen(false);
    setEditingItem(null);
  }

  function handleSave(savedItem: Expense) {
    if (editingItem) {
      updateExpense(savedItem);
    } else {
      addExpense(savedItem);
    }
    closeSheet();
  }

  function handleDelete(id: string) {
    deleteExpense(id);
    closeSheet();
  }

  return (
    <main className="px-4 pt-6 pb-2.5">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-[34px] font-bold">วันนี้</h1>
          <p className="text-[15px] text-ink/65">{todayLabel}</p>
        </div>
        <button
          onClick={openAddSheet}
          aria-label="เพิ่มรายการ"
          type="button"
          className="w-12 h-12 bg-mango rounded-full flex items-center justify-center"
        >
          <Plus size={22} />
        </button>
      </header>

      <TotalCard title="ใช้ไปวันนี้" items={todayItems} />

      <section className="mt-7">
        <div className="flex items-baseline justify-between">
          <h2 className="font-semibold text-[20px]">รายการวันนี้</h2>
          <p className="text-[15px] text-ink/65 flex items-baseline gap-1.5">
            <span>{todayItems.length}</span>
            <span>รายการ</span>
          </p>
        </div>

        <div className="mt-2.5 bg-white rounded-[26px] border border-ink/5 overflow-hidden divide-y divide-line">
          {todayItems.map((item) => (
            <ExpenseItem
              key={item.id}
              item={item}
              onClick={() => openEditSheet(item)}
            />
          ))}
        </div>
      </section>

      {sheetOpen && (
        <ExpenseSheet
          today={today}
          editingItem={editingItem}
          frequentItems={frequent}
          onClose={closeSheet}
          onSave={handleSave}
          onDelete={handleDelete}
        />
      )}
    </main>
  );
}
