"use client";
import { Minus, PenToSquare, Plus, Trash1 } from "@tailgrids/icons";
import { Expense } from "./types";
import { useEffect, useState } from "react";

const CATEGORIES: Record<string, { label: string; color: string; soft: string;}> = {
  food: { label: "อาหาร", color: "bg-food", soft: "bg-food/20" },
  drink: { label: "เครื่องดื่ม", color: "bg-drink", soft: "bg-drink/20"  },
  travel: { label: "เดินทาง", color: "bg-travel", soft: "bg-travel/20"  },
  item: { label: "ของใช้", color: "bg-item", soft: "bg-item/20"  },
  snack: { label: "ขนม", color: "bg-snack", soft: "bg-snack/20"  },
  other: { label: "อื่นๆ", color: "bg-other", soft: "bg-other/20"  },
};

export default function Home() {
  const [items, setItems] = useState<Expense[]>([]);
  const [count, setCount] = useState(1);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [type, setType] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("expenses") || "[]");
    setItems(saved);
  }, []);

  let total = 0;

  const byType: Record<string, number> = {};

  for (const item of items) {
    const sum = item.price * item.count;
    total += sum;
    byType[item.type] = (byType[item.type] || 0) + sum;
  }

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
              <p className="text-[15px] text-ink/65">
                วัน <span>เสาร์ที่ 5 ธันวาคม</span>
              </p>
            </div>
            <button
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
          <div className="flex flex-col gap-7 mt-7">
            <div className="flex items-baseline justify-between">
              <h2 className="font-semibold text-[20px]">รายการวันนี้</h2>
              <p className="text-[15px] text-ink/65 flex items-baseline gap-1.5">
                <span>{items.length}</span>
                <span>รายการ</span>
              </p>
            </div>

            {items.map((item) => (
              <div key={item.id} className="flex justify-between items-center">
                <p>
                  {item.name} <span>x{item.count}</span>{" "}
                  <span>{item.price * item.count} บาท</span>
                </p>
                <div className="flex gap-2">
                  <button type="button" aria-label="แก้ไข">
                    <PenToSquare />
                  </button>
                  <button
                    type="button"
                    aria-label="ลบ"
                    onClick={() => {
                      if (confirm(`ลบ ${item.name} ใช่มั้ย?`)) {
                        const del = items.filter((x) => x.id !== item.id);
                        setItems(del);
                        localStorage.setItem("expenses", JSON.stringify(del));
                      }
                    }}
                  >
                    <Trash1 />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* form */}
          <form
            className="flex flex-col gap-7 mb-3"
            onSubmit={(e) => {
              e.preventDefault();

              const newErrors: Record<string, string> = {};

              // 1. ตรวจ
              if (name.trim() === "") newErrors.name = "กรุณาใส่ชื่อรายการ";
              if (Number(price) <= 0) newErrors.price = "ราคาต้องมากกว่า 0";
              if (count < 1) newErrors.count = "กรุณาใส่จำนวนสิ่งที่ซื้อ";
              if (type === "")
                newErrors.type = "กรุณาใส่หมวดหมู่ของสิ่งที่ซื้อ";
              if (date === "") newErrors.date = "กรุณาใส่วันที่";
              if (time === "") newErrors.time = "กรุณาใส่เวลา";

              // ถ้ามี error ให้หยุด
              if (Object.keys(newErrors).length > 0) {
                console.log(newErrors);
                setErrors(newErrors);
                return;
              }

              setErrors({});

              const newItem: Expense = {
                id: crypto.randomUUID(),
                type,
                name,
                price: Number(price),
                count,
                date,
                time,
              };

              const newItems = [...items, newItem];

              console.log(newItem);

              setItems(newItems);
              localStorage.setItem("expenses", JSON.stringify(newItems));
              setName("");
              setCount(1);
              setPrice("");
              setType("");
            }}
          >
            <h2 className="font-bold text-[20px]">เพิ่มรายการ :</h2>
            <div className="flex flex-col gap-3">
              <div className="flex gap-1 items-center">
                <label htmlFor="name">ชื่อ : </label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  id="name"
                  className="border rounded-xl px-2 h-7.5"
                  type="text"
                />
              </div>
              {errors.name && (
                <p className="text-sm text-red-600">{errors.name}</p>
              )}
            </div>
            <div className="flex flex-col gap-3">
              <div className="flex gap-1 items-center">
                <label htmlFor="price">ราคา :</label>
                <input
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  id="price"
                  className="border rounded-xl px-2 h-7.5"
                  type="number"
                />
              </div>
              {errors.price && (
                <p className="text-sm text-red-600">{errors.price}</p>
              )}
            </div>
            <div className="flex flex-col gap-3">
              <div className="flex gap-1 items-center">
                <label htmlFor="count">จำนวน :</label>
                <button
                  type="button"
                  aria-label="ลดจำนวน"
                  onClick={() => setCount(count - 1)}
                  disabled={count <= 1}
                  className="disabled:opacity-30"
                >
                  <Minus />
                </button>
                <input
                  id="count"
                  className="border rounded-xl px-2 max-w-10 h-7.5 text-center"
                  type="number"
                  inputMode="numeric"
                  value={count === 0 ? "" : count}
                  onChange={(e) => setCount(Math.floor(Number(e.target.value)))}
                  onBlur={() => {
                    if (count < 1) {
                      setCount(1);
                    }
                  }}
                />
                <button
                  type="button"
                  aria-label="เพิ่มจำนวน"
                  onClick={() => setCount(count + 1)}
                >
                  <Plus />
                </button>
              </div>
              {errors.count && (
                <p className="text-sm text-red-600">{errors.count}</p>
              )}
            </div>
            <div className="flex flex-col gap-3">
              <div className="flex gap-1 items-center">
                <label htmlFor="type">หมวด :</label>
                <select
                  id="type"
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                >
                  <option disabled value="">
                    เลือกหมวด
                  </option>
                  <option value="food">อาหาร</option>
                  <option value="drink">เครื่องดื่ม</option>
                  <option value="travel">เดินทาง</option>
                  <option value="item">ของใช้</option>
                  <option value="snack">ขนม</option>
                  <option value="other">อื่นๆ</option>
                </select>
              </div>
              {errors.type && (
                <p className="text-sm text-red-600">{errors.type}</p>
              )}
            </div>
            <div className="flex flex-col gap-3">
              <div className="flex flex-col gap-4">
                <div className="flex gap-2 items-center">
                  <label htmlFor="date">วันที่ :</label>
                  <input
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    id="date"
                    type="date"
                    className="border rounded-xl px-2 h-7.5"
                  />
                </div>
                {errors.date && (
                  <p className="text-sm text-red-600">{errors.date}</p>
                )}
                <div className="flex gap-2 items-center">
                  <label htmlFor="time">เวลา :</label>
                  <input
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    id="time"
                    type="time"
                    className="border rounded-xl px-2 h-7.5"
                  />
                </div>
                {errors.time && (
                  <p className="text-sm text-red-600">{errors.time}</p>
                )}
              </div>
            </div>
            <button
              className="bg-green-500 text-white font-bold rounded-full py-2"
              type="submit"
            >
              บันทึก
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
