# Jod

A mobile-first daily expense tracker web app built to replace slow manual note-taking with fast logging, automatic daily/monthly totals, and category breakdowns.

> **Live Demo:** https://jod-sooty.vercel.app/  
> **Note:** All data is stored locally in the browser's `localStorage` (no backend or online database connected).

## Tech Stack
- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Icons:** `@tailgrids/icons`
- **Data Storage:** Browser `localStorage`

## Features
- **Daily Summary:** Shows today's total spending, category breakdown bar, and item list.
- **Quick Add:** Supports item name, unit price, quantity (`+/-`), auto-calculated total, category, date/time, and shortcuts from **type** items.
- **Edit & Delete:** Update or remove existing expense entries.
- **Daily & Monthly History:** Switch between months/years, view monthly totals, category breakdown, and daily grouped entries.

## Categories
- Food / Drinks / Transport / Household / Snacks / Other

## Scope & Development Approach
- A frontend mini-project where I designed the UI structure, user flows, and state logic, using AI as a tutor to guide and review my decisions.
- All data is stored in browser `localStorage`, so cross-device sync and multi-user accounts are not supported yet.

## วิธีรันโปรเจกต์บนเครื่อง (Local Development)

```bash
# 1. ติดตั้ง Dependencies
npm install

# 2. รัน Development Server
npm run dev
```

## หน้าหลัก (Today)
<img width="387" height="829" alt="image" src="https://github.com/user-attachments/assets/6a7370a1-5ff7-4dfc-82a2-06a524a774d9" />

## เพิ่มรายการ (Add Item)
<img width="384" height="820" alt="image" src="https://github.com/user-attachments/assets/5a538832-6a02-477b-be84-98d3356fe7f9" />

## แก้ไขรายการ (Edit Item)
<img width="381" height="829" alt="image" src="https://github.com/user-attachments/assets/9e6457cb-86a6-4dc5-b2c4-c358c062f149" />

## ประวัติการใช้จ่าย (History)
<img width="388" height="827" alt="image" src="https://github.com/user-attachments/assets/985d145b-52c6-4967-a375-af8aaca7e527" />
