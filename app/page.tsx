import { Minus, PenToSquare, Plus, Trash1 } from "@tailgrids/icons";

export default function Home() {
  return (
    <div>
      {/* container */}
      <div className="px-4 pt-14.75 pb-2.5">
        {/* content */}
        <div>
          {/* header */}
          <header className="text-center text-[24px] font-bold pt-17.25 mb-3">
            <h1>
              วันนี้ใช้ไป <span>0</span> บาท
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
              <button type="button" aria-label="ลดจำนวน">
                <Minus />
              </button>
              <input
                className="border rounded-xl px-2 max-w-10 h-7.5 text-center"
                type="number"
                defaultValue={1}
              />
              <button type="button" aria-label="เพิ่มจำนวน">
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
            <div className="flex gap-2 items-center">
              <p>
                ก๋วยเตี๋ยว <span>x2</span> <span>110 บาท</span>
              </p>
              <button type="button" aria-label="แก้ไข">
                <PenToSquare />
              </button>
              <button type="button" aria-label="ลบ">
                <Trash1 />
              </button>
            </div>
            <div className="flex gap-2 items-center">
              <p>
                น้ำเปล่า <span>x1</span> <span>7 บาท</span>
              </p>
              <button type="button" aria-label="แก้ไข">
                <PenToSquare />
              </button>
              <button type="button" aria-label="ลบ">
                <Trash1 />
              </button>
            </div>
            <div className="flex gap-2 items-center">
              <p>
                ไส้กรอก <span>x5</span> <span>50 บาท</span>
              </p>
              <button type="button" aria-label="แก้ไข">
                <PenToSquare />
              </button>
              <button type="button" aria-label="ลบ">
                <Trash1 />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
