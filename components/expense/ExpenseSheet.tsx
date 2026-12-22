"use client";

import { useState } from "react";
import { ChevronRight, Minus, Plus } from "@tailgrids/icons";
import { CATEGORIES } from "@/constants/categories";
import { nowTime, whenLabel } from "@/lib/date";
import { validateExpenseForm } from "@/lib/expense";
import { money, moneyInput } from "@/lib/format";
import { CategoryKey, Expense } from "@/types/expense";

type ExpenseSheetProps = {
  today: string;
  editingItem: Expense | null;
  frequentItems: Expense[];
  onClose: () => void;
  onSave: (item: Expense) => void;
  onDelete: (id: string) => void;
};

export default function ExpenseSheet({
  today,
  editingItem,
  frequentItems,
  onClose,
  onSave,
  onDelete,
}: ExpenseSheetProps) {
  const isEditing = editingItem !== null;

  const [name, setName] = useState(editingItem?.name ?? "");
  const [price, setPrice] = useState(
    editingItem ? String(editingItem.price) : "",
  );
  const [count, setCount] = useState(editingItem?.count ?? 1);
  const [type, setType] = useState<CategoryKey | "">(editingItem?.type ?? "");
  const [date, setDate] = useState(editingItem?.date ?? today);
  const [time, setTime] = useState(editingItem?.time ?? nowTime());
  const [errors, setErrors] = useState<Record<string, string>>({});

  const formTotal = (Number(price) || 0) * count;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const newErrors = validateExpenseForm(
      { name, price, count, type, date, time },
      today,
    );

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSave({
      id: editingItem ? editingItem.id : crypto.randomUUID(),
      type: type as CategoryKey,
      name,
      price: Number(price),
      count,
      date,
      time,
    });
  }

  function handlePickFrequent(item: Expense) {
    setName(item.name.trim());
    setPrice(String(item.price));
    setType(item.type);
    setErrors({});
  }

  function handleDeleteClick() {
    if (!editingItem) return;
    if (confirm(`ลบ ${name} ใช่มั้ย?`)) {
      onDelete(editingItem.id);
    }
  }

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/35" onClick={onClose} />

      <div className="px-4 absolute inset-x-0 bottom-0 top-15 bg-page rounded-t-[38px] overflow-y-auto">
        <div className="mx-auto mt-1.5 w-9 h-1.25 rounded-full bg-ink/25 flex" />

        <div className="grid grid-cols-3 items-center mt-2 mb-3.5">
          <button
            type="button"
            className="justify-self-start h-11 px-4.5 rounded-full bg-ink/8 text-[17px] font-medium"
            onClick={onClose}
          >
            ยกเลิก
          </button>
          <h2 className="font-semibold text-[17px] text-center">
            {isEditing ? "แก้ไขรายการ" : "เพิ่มรายการ"}
          </h2>
          <button
            className="justify-self-end h-11 px-4.5 rounded-full bg-mango text-[17px] font-medium"
            type="submit"
            form="expense-form"
          >
            {isEditing ? "บันทึก" : "เพิ่ม"}
          </button>
        </div>

        <form
          id="expense-form"
          noValidate
          className="flex flex-col gap-7 mb-3"
          onSubmit={handleSubmit}
        >
          {/* ชื่อรายการ */}
          <div className="flex flex-col gap-3">
            <div className="bg-white rounded-3xl border border-ink/5 px-4.5 py-4 focus-within:border-ink/40">
              <label
                htmlFor="name"
                className="text-[13px] font-medium text-ink/65"
              >
                ชื่อรายการ
              </label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                id="name"
                className="w-full py-2 text-[22px] font-medium outline-none bg-transparent placeholder:text-ink/35"
                type="text"
                placeholder="วันนี้ซื้ออะไร"
                autoFocus
              />
            </div>
            {errors.name && (
              <p className="text-sm text-red-600">{errors.name}</p>
            )}
          </div>

          {/* รายการที่ใช้บ่อย */}
          {!isEditing && frequentItems.length > 0 && (
            <div className="flex flex-col gap-3">
              <p className="text-[15px] font-semibold text-ink/65 px-1">
                ใช้บ่อย
              </p>
              <div className="flex flex-wrap gap-2">
                {frequentItems.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    className="h-10 px-3.5 rounded-full border flex items-center gap-2 text-[15px] bg-white border-ink/10 font-medium"
                    onClick={() => handlePickFrequent(f)}
                  >
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${CATEGORIES[f.type].color}`}
                    />
                    {f.name.trim()}
                    <span className="text-ink/65 font-rounded">
                      ฿{money(f.price)}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* ราคาและจำนวน */}
          <div className="flex flex-col gap-3">
            <div className="bg-white rounded-3xl border border-ink/5 px-4.5 py-4 focus-within:border-ink/40">
              <div className="flex justify-between items-baseline-last gap-3">
                <div className="flex-1 min-w-0">
                  <label
                    htmlFor="price"
                    className="text-[13px] font-medium text-ink/65"
                  >
                    ราคาต่อชิ้น
                  </label>

                  <div className="flex items-baseline font-rounded text-[40px] font-bold">
                    <span className={price === "" ? "text-ink/30" : ""}>฿</span>
                    <input
                      value={moneyInput(price)}
                      onChange={(e) => {
                        const raw = e.target.value.replaceAll(",", "");
                        if (/^\d*\.?\d{0,2}$/.test(raw)) setPrice(raw);
                      }}
                      id="price"
                      className="w-full min-w-0 outline-none bg-transparent py-2 placeholder:text-ink/30"
                      type="text"
                      placeholder="0"
                      inputMode="decimal"
                    />
                  </div>
                </div>

                <div className="flex items-center h-11 rounded-full bg-ink/7">
                  <button
                    type="button"
                    aria-label="ลดจำนวน"
                    onClick={() => setCount(count - 1)}
                    disabled={count <= 1}
                    className="disabled:opacity-30 w-11 h-11 flex items-center justify-center"
                  >
                    <Minus />
                  </button>
                  <input
                    aria-label="จำนวน"
                    id="count"
                    className="w-7 text-center font-rounded font-semibold text-[18px] bg-transparent outline-none"
                    type="number"
                    inputMode="numeric"
                    value={count === 0 ? "" : count}
                    onChange={(e) =>
                      setCount(Math.floor(Number(e.target.value)))
                    }
                    onBlur={() => {
                      if (count < 1) setCount(1);
                    }}
                  />
                  <button
                    type="button"
                    aria-label="เพิ่มจำนวน"
                    className="w-11 h-11 flex items-center justify-center"
                    onClick={() => setCount(count + 1)}
                  >
                    <Plus />
                  </button>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-line flex justify-between items-center">
                <span className="text-[15px] text-ink/65">รวม</span>
                <span className="font-rounded font-semibold">
                  ฿{money(formTotal)}
                </span>
              </div>
            </div>
            {errors.price && (
              <p className="text-sm text-red-600">{errors.price}</p>
            )}
            {errors.count && (
              <p className="text-sm text-red-600">{errors.count}</p>
            )}
          </div>

          {/* หมวดหมู่ */}
          <div className="flex flex-col gap-3">
            <p className="text-[15px] font-semibold text-ink/65 px-1">หมวด</p>
            <div className="flex flex-wrap gap-2">
              {(
                Object.entries(CATEGORIES) as [
                  CategoryKey,
                  (typeof CATEGORIES)[CategoryKey],
                ][]
              ).map(([key, cat]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setType(key)}
                  aria-pressed={type === key}
                  className={`h-10 px-3.5 rounded-full border flex items-center gap-2 text-[15px] ${
                    type === key
                      ? `${cat.soft} ${cat.border} font-semibold`
                      : "bg-white border-ink/10 font-medium"
                  }`}
                >
                  <span className={`w-2.5 h-2.5 rounded-full ${cat.color}`} />
                  {cat.label}
                </button>
              ))}
            </div>
            {errors.type && (
              <p className="text-sm text-red-600">{errors.type}</p>
            )}
          </div>

          {/* วันที่และเวลา */}
          <div className="flex flex-col gap-3">
            <label className="relative bg-white rounded-3xl border border-ink/5 px-4.5 h-13 flex items-center justify-between focus-within:border-ink/40">
              <span className="text-[15px] font-medium text-ink/65">
                เมื่อไหร่
              </span>
              <span className="flex items-center gap-2 text-[17px] font-medium">
                {whenLabel(date, time, today)}
                <span className="text-ink/40 text-xl">
                  <ChevronRight />
                </span>
              </span>
              <input
                aria-label="วันที่และเวลา"
                value={`${date}T${time}`}
                max={`${today}T23:59`}
                onChange={(e) => {
                  const parts = e.target.value.split("T");
                  setDate(parts[0]);
                  setTime(parts[1] || "");
                }}
                onClick={(e) => e.currentTarget.showPicker?.()}
                id="date"
                type="datetime-local"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
            </label>
            {errors.date && (
              <p className="text-sm text-red-600">{errors.date}</p>
            )}
            {errors.time && (
              <p className="text-sm text-red-600">{errors.time}</p>
            )}
          </div>

          {/* ปุ่มลบรายการ */}
          {isEditing && (
            <button
              type="button"
              onClick={handleDeleteClick}
              className="h-13 w-full rounded-3xl bg-white border border-ink/5 text-[17px] font-medium text-red-600"
            >
              ลบรายการ
            </button>
          )}
        </form>
      </div>
    </div>
  );
}
