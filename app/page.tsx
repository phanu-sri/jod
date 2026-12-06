"use client";
import { Minus, PenToSquare, Plus, Trash1 } from "@tailgrids/icons";
import { Expense } from "./types";
import { useState } from "react";

const sampleItems: Expense[] = [
  {
    id: "a1",
    type: "food",
    name: "ก๋วยเตี๋ยว",
    price: 55,
    count: 2,
    date: "2026-12-05",
    time: "12:00",
  },
  {
    id: "a2",
    type: "drink",
    name: "น้ำเปล่า",
    price: 7,
    count: 1,
    date: "2026-12-05",
    time: "12:10",
  },
  {
    id: "a3",
    type: "snack",
    name: "ไส้กรอก",
    price: 10,
    count: 5,
    date: "2026-12-05",
    time: "12:43",
  },
  {
    id: "a4",
    type: "snack",
    name: "ไส้กรอก",
    price: 10,
    count: 5,
    date: "2026-12-05",
    time: "12:43",
  },
];

export default function Home() {
  const [items, setItems] = useState(sampleItems);
  const [count, setCount] = useState(1);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [type, setType] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  let total = 0;

  for (const item of items) {
    total += item.price * item.count;
  }

  return (
    <div>
      {/* container */}
      <div className="px-4 pt-14.75 pb-2.5">
        {/* content */}
        <div>
          {/* header */}
          <header className="text-center font-bold pt-17.25 mb-3">
            <h1 className="text-2xl">
              วันนี้ใช้ไป <span>{total}</span> บาท
            </h1>
          </header>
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

              console.log(newItem);

              setItems([...items, newItem]);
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
          {/* list */}
          <div className="flex flex-col gap-7">
            <h2 className="font-bold text-[20px]">วันนี้ :</h2>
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
                        setItems(items.filter((x) => x.id !== item.id));
                      }
                    }}
                  >
                    <Trash1 />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
