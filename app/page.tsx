"use client";
import { ChevronRight, Minus, Plus, Trash1 } from "@tailgrids/icons";
import { Expense } from "./types";
import { useEffect, useState } from "react";
import { todayString, nowTime, thaiDateLabel, whenLabel } from "./date";
import { frequentItems } from "./frequent";

const CATEGORIES: Record<
  string,
  { label: string; color: string; soft: string; border: string }
> = {
  food: {
    label: "อาหาร",
    color: "bg-food",
    soft: "bg-food/20",
    border: "border-food",
  },
  drink: {
    label: "เครื่องดื่ม",
    color: "bg-drink",
    soft: "bg-drink/20",
    border: "border-drink",
  },
  travel: {
    label: "เดินทาง",
    color: "bg-travel",
    soft: "bg-travel/20",
    border: "border-travel",
  },
  item: {
    label: "ของใช้",
    color: "bg-item",
    soft: "bg-item/20",
    border: "border-item",
  },
  snack: {
    label: "ขนม",
    color: "bg-snack",
    soft: "bg-snack/20",
    border: "border-snack",
  },
  other: {
    label: "อื่นๆ",
    color: "bg-other",
    soft: "bg-other/20",
    border: "border-other",
  },
};

export default function Home() {
  const [items, setItems] = useState<Expense[]>([]);
  const [count, setCount] = useState(1);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [type, setType] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [today, setToday] = useState("");
  const [todayLabel, setTodayLabel] = useState("");
  const [sheetOpen, setSheetOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("expenses") || "[]");
    setItems(saved);

    const t = todayString();
    setToday(t);
    setTodayLabel(thaiDateLabel());
  }, []);

  useEffect(() => {
    function onVisible() {
      if (document.visibilityState === "visible") {
        const t = todayString();
        setToday(t);
        setTodayLabel(thaiDateLabel());
      }
    }

    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, []);

  const todayItems = items.filter((item) => item.date === today);
  const frequent = frequentItems(items, today);

  let total = 0;

  const byType: Record<string, number> = {};

  for (const item of todayItems) {
    const sum = item.price * item.count;
    total += sum;
    byType[item.type] = (byType[item.type] || 0) + sum;
  }

  function openSheet() {
    const t = todayString();
    setToday(t);
    setTodayLabel(thaiDateLabel());
    setDate(t);
    setTime(nowTime());
    setSheetOpen(true);
  }

  function closeSheet() {
    setName("");
    setCount(1);
    setPrice("");
    setType("");
    setErrors({});
    setSheetOpen(false);
    setEditingId(null);
  }

  function openEdit(item: Expense) {
    const t = todayString();
    setToday(t);
    setTodayLabel(thaiDateLabel());

    setEditingId(item.id);
    setName(item.name);
    setPrice(String(item.price));
    setCount(item.count);
    setType(item.type);
    setDate(item.date);
    setTime(item.time);

    setSheetOpen(true);
  }

  const formTotal = (Number(price) || 0) * count;

  return (
    <div>
      {/* container */}
      <div className="px-4 pt-6 pb-2.5">
        {/* content */}
        <div>
          {/* header */}
          <header className="flex items-center justify-between">
            <div>
              <h1 className="text-[34px] font-bold">วันนี้</h1>
              <p className="text-[15px] text-ink/65">{todayLabel}</p>
            </div>
            <button
              onClick={openSheet}
              aria-label="เพิ่มรายการ"
              type="button"
              className="w-12 h-12 bg-mango rounded-full flex items-center justify-center"
            >
              <Plus size={22} />
            </button>
          </header>
          <div className="bg-white rounded-[28px] p-5.5 mt-4 shadow-[0_2px_6px_rgba(43,31,23,0.06),0_12px_32px_-4px_rgba(43,31,23,0.10)]">
            <p className="text-[15px] font-medium text-ink/65">ใช้ไปวันนี้</p>
            <p className="flex items-baseline gap-1.5">
              <span className="font-rounded text-[64px] font-bold leading-none">
                {total}
              </span>
              <span className="text-[20px] font-medium text-ink/80">บาท</span>
            </p>
            <div className="mt-3 flex h-3.5 gap-0.75 overflow-hidden rounded-full">
              {Object.entries(byType).map(([cat, sum]) => (
                <div
                  key={cat}
                  className={CATEGORIES[cat].color}
                  style={{ width: `${(sum / total) * 100}%` }}
                ></div>
              ))}
            </div>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 text-[13px]">
              {Object.entries(byType).map(([cat, sum]) => (
                <div key={cat} className="flex items-baseline gap-1.5">
                  <div
                    className={`w-2 h-2 rounded-full ${CATEGORIES[cat].color}`}
                  ></div>
                  <span className="text-ink/65">{CATEGORIES[cat].label}</span>
                  <span className="font-rounded font-semibold">{sum}</span>
                </div>
              ))}
            </div>
          </div>
          {/* list */}
          <div className="mt-7">
            <div className="flex items-baseline justify-between">
              <h2 className="font-semibold text-[20px]">รายการวันนี้</h2>
              <p className="text-[15px] text-ink/65 flex items-baseline gap-1.5">
                <span>{todayItems.length}</span>
                <span>รายการ</span>
              </p>
            </div>
            <div className="mt-2.5 bg-white rounded-[26px] border border-ink/5 overflow-hidden divide-y divide-line">
              {todayItems.map((item) => (
                <button
                  type="button"
                  onClick={() => openEdit(item)}
                  key={item.id}
                  className="w-full text-left flex items-center gap-3 px-3.5 py-3"
                >
                  <div className="flex items-center flex-1 gap-3">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${CATEGORIES[item.type].soft}`}
                    >
                      <div
                        className={`w-3 h-3 rounded-full ${CATEGORIES[item.type].color}`}
                      ></div>
                    </div>
                    <div>
                      <p className="text-[17px] font-medium">
                        {item.name}{" "}
                        <span className="text-[15px] font-rounded text-ink/60">
                          x{item.count}
                        </span>
                      </p>
                      <p className="text-[14px] text-ink/65">
                        {CATEGORIES[item.type].label}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[17px] font-rounded font-semibold">
                      ฿{item.price * item.count}
                    </p>
                    <p className="text-[13px] font-rounded text-ink/60">
                      {item.time}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* form */}
          {sheetOpen && (
            <div className="fixed inset-0 z-50">
              <div
                className="absolute inset-0 bg-black/35"
                onClick={closeSheet}
              ></div>
              <div className="px-4 absolute inset-x-0 bottom-0 top-15 bg-page rounded-t-[38px] overflow-y-auto">
                {/* grabber */}
                <div className="mx-auto mt-1.5 w-9 h-1.25 rounded-full bg-ink/25 flex"></div>
                <div className="grid grid-cols-3 items-center mt-2 mb-3.5">
                  <button
                    type="button"
                    className="justify-self-start h-11 px-4.5 rounded-full bg-ink/8 text-[17px] font-medium"
                    onClick={closeSheet}
                  >
                    ยกเลิก
                  </button>
                  <h2 className="font-semibold text-[17px] text-center">
                    {editingId ? "แก้ไขรายการ" : "เพิ่มรายการ"}
                  </h2>
                  <button
                    className="justify-self-end h-11 px-4.5 rounded-full bg-mango text-[17px] font-medium"
                    type="submit"
                    form="expense-form"
                  >
                    {editingId ? "บันทึก" : "เพิ่ม"}
                  </button>
                </div>
                <form
                  id="expense-form"
                  noValidate
                  className="flex flex-col gap-7 mb-3"
                  onSubmit={(e) => {
                    e.preventDefault();

                    const newErrors: Record<string, string> = {};

                    // 1. ตรวจ
                    if (name.trim() === "")
                      newErrors.name = "กรุณาใส่ชื่อรายการ";
                    if (Number(price) <= 0)
                      newErrors.price = "ราคาต้องมากกว่า 0";
                    if (count < 1) newErrors.count = "กรุณาใส่จำนวนสิ่งที่ซื้อ";
                    if (type === "")
                      newErrors.type = "กรุณาใส่หมวดหมู่ของสิ่งที่ซื้อ";
                    if (date === "") newErrors.date = "กรุณาใส่วันที่";
                    if (date > today) newErrors.date = "เลือกวันในอนาคตไม่ได้";
                    if (time === "") newErrors.time = "กรุณาใส่เวลา";

                    // ถ้ามี error ให้หยุด
                    if (Object.keys(newErrors).length > 0) {
                      setErrors(newErrors);
                      return;
                    }

                    const newItem: Expense = {
                      id: editingId ? editingId : crypto.randomUUID(),
                      type,
                      name,
                      price: Number(price),
                      count,
                      date,
                      time,
                    };

                    const newItems = editingId
                      ? items.map((x) => (x.id === editingId ? newItem : x))
                      : [...items, newItem];

                    setItems(newItems);
                    localStorage.setItem("expenses", JSON.stringify(newItems));
                    closeSheet();
                  }}
                >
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

                  {!editingId && frequent.length > 0 && (
                    <div className="flex flex-col gap-3">
                      <p className="text-[15px] font-semibold text-ink/65 px-1">
                        ใช้บ่อย
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {frequent.map((f) => (
                          <button
                            key={f.id}
                            type="button"
                            className="h-10 px-3.5 rounded-full border flex items-center gap-2 text-[15px] bg-white border-ink/10 font-medium"
                            onClick={() => {
                              setName(f.name.trim());
                              setPrice(String(f.price));
                              setType(f.type);
                              setErrors({});
                            }}
                          >
                            <span
                              className={`w-2.5 h-2.5 rounded-full ${CATEGORIES[f.type].color}`}
                            />
                            {f.name.trim()}
                            <span className="text-ink/65 font-rounded">
                              ฿{f.price}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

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
                            <span className={price === "" ? "text-ink/30" : ""}>
                              ฿
                            </span>
                            <input
                              value={price}
                              onChange={(e) => setPrice(e.target.value)}
                              id="price"
                              className="w-full min-w-0 outline-none bg-transparent py-2 placeholder:text-ink/30"
                              type="number"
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
                              if (count < 1) {
                                setCount(1);
                              }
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
                          ฿{formTotal}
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
                  <div className="flex flex-col gap-3">
                    <p className="text-[15px] font-semibold text-ink/65 px-1">
                      หมวด
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {Object.entries(CATEGORIES).map(([key, cat]) => (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setType(key)}
                          aria-pressed={type === key}
                          className={`h-10 px-3.5 rounded-full border flex items-center gap-2 text-[15px] 
                            ${
                              type === key
                                ? `${cat.soft} ${cat.border} font-semibold`
                                : "bg-white border-ink/10 font-medium"
                            }`}
                        >
                          <span
                            className={`w-2.5 h-2.5 rounded-full ${cat.color}`}
                          />
                          {cat.label}
                        </button>
                      ))}
                    </div>
                    {errors.type && (
                      <p className="text-sm text-red-600">{errors.type}</p>
                    )}
                  </div>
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
                  {editingId && (
                    <button
                      type="button"
                      onClick={() => {
                        if (confirm(`ลบ ${name} ใช่มั้ย?`)) {
                          const remaining = items.filter(
                            (x) => x.id !== editingId,
                          );
                          setItems(remaining);
                          localStorage.setItem(
                            "expenses",
                            JSON.stringify(remaining),
                          );
                          closeSheet();
                        }
                      }}
                      className="h-13 w-full rounded-3xl bg-white border border-ink/5 text-[17px] font-medium text-red-600"
                    >
                      ลบรายการ
                    </button>
                  )}
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
