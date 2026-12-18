# Jod — Personal Expense Tracker

**Jod** is a personal expense tracking web application designed to help users record and manage their daily expenses.

**Jod** คือเว็บแอปพลิเคชันสำหรับบันทึกรายจ่ายส่วนตัว ช่วยให้ผู้ใช้สามารถบันทึกและจัดการค่าใช้จ่ายในชีวิตประจำวันได้

## Live Demo | ทดลองใช้งาน

[Open Jod](https://jod-sooty.vercel.app/)

> Note: The application is currently optimized for mobile screens.

> หมายเหตุ: ปัจจุบันแอปพลิเคชันได้รับการออกแบบให้เหมาะกับการใช้งานบนหน้าจอมือถือ

## Features | ฟีเจอร์

- Record personal expenses — บันทึกรายจ่ายส่วนตัว
- Manage expense records — จัดการรายการรายจ่าย

<!-- Add other verified features here before publishing. -->

## Tech Stack | เทคโนโลยีที่ใช้

- **Next.js** — React framework
- **React** — User interface development
- **TypeScript** — Type-safe JavaScript
- **Tailwind CSS** — Utility-first CSS framework
- **localStorage** — Client-side data storage

## Data Storage | การจัดเก็บข้อมูล

Jod uses browser `localStorage` to store expense data locally.

Jod ใช้ `localStorage` ของเบราว์เซอร์ในการจัดเก็บข้อมูลรายจ่ายภายในอุปกรณ์ของผู้ใช้

**Limitations | ข้อจำกัด**

- Data is stored locally in the browser.
- Data is not synchronized between different devices or browsers.
- Clearing browser storage may result in data loss.

- ข้อมูลถูกจัดเก็บไว้ภายในเบราว์เซอร์
- ข้อมูลไม่สามารถซิงก์ระหว่างอุปกรณ์หรือเบราว์เซอร์ที่แตกต่างกันได้
- การล้างข้อมูล Browser Storage อาจทำให้ข้อมูลสูญหาย

## Screenshots | ภาพตัวอย่าง

<!-- Add screenshots of the actual application here. -->

## Getting Started | วิธีติดตั้งและเริ่มต้นใช้งาน

### Prerequisites | สิ่งที่ต้องมี

- Node.js
- npm

### Installation | ขั้นตอนการติดตั้ง

1. Clone the repository:

   ```bash
   git clone https://github.com/phanu-sri/jod.git
   ```

2. Navigate to the project directory:

   ```bash
   cd jod
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Repository | ซอร์สโค้ด

[GitHub — phanu-sri/jod](https://github.com/phanu-sri/jod)

## Future Improvements | แนวทางพัฒนาเพิ่มเติม

- Backend integration
- Database storage
- Cross-device data synchronization

- เชื่อมต่อ Backend
- จัดเก็บข้อมูลผ่าน Database
- รองรับการซิงก์ข้อมูลระหว่างอุปกรณ์

<img width="381" height="825" alt="image" src="https://github.com/user-attachments/assets/ae00bee4-d214-417b-9123-98179753a9b4" />
<img width="383" height="826" alt="image" src="https://github.com/user-attachments/assets/1be546d7-d7e3-4e54-a646-e30a9a49a66f" />
