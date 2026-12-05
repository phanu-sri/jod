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
          <header className="text-center text-[24px] font-bold pt-17.25 mb-3">
            <h1>
              วันนี้ใช้ไป <span>{total}</span> บาท
            </h1>
          </header>
          {/* form */}
          <form className="flex flex-col gap-7 mb-3">
            <label className="font-bold">รายการ :</label>
            <div className="flex gap-1 items-center">
              <label>ชื่อ : </label>
              <input className="border rounded-xl px-2 h-7.5" type="text" />
            </div>
            <div className="flex gap-1 items-center">
              <label>ราคา :</label>
              <input className="border rounded-xl px-2 h-7.5" type="number" />
            </div>
            <div className="flex gap-1 items-center">
              <label>จำนวน :</label>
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
            <div className="flex gap-1 items-center">
              <label>หมวด :</label>
              <select defaultValue="" required>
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
            <div className="flex gap-1 items-center">
              <label>วันที่ :</label>
              <input type="date" />
              <label>เวลา :</label>
              <input type="time" />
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
            <h1 className="font-bold">วันนี้ :</h1>
            {items.map((item) => (
              <div key={item.id} className="flex gap-2 items-center">
                <p>
                  {item.name} <span>x{item.count}</span>{" "}
                  <span>{item.price * item.count} บาท</span>
                </p>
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
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
