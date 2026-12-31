# 🛒 বাজার দর (Bazar Dor)

A responsive, real-time daily commodity price tracking web application for Bangladesh, built with **Next.js (App Router)**, **Tailwind CSS (DaisyUI)**, **BetterAuth**, and **MongoDB Atlas**.

🌐 **Live Site:** [https://bazar-dor-one-mauve.vercel.app](https://bazar-dor-one-mauve.vercel.app/)

---


## ✨ Key Features


- **Real-Time Market Prices:** Displays daily prices of essential commodities in Bangla with automatic percentage change indicators (increase, decrease, or unchanged).
- **Category Browsing & Price Sorting:** Browse products by category with active navigation highlighting and sort items by price (Low to High / High to Low).
- **Detailed Market Breakdown (Protected):** Authenticated users can view comprehensive product details, including today's vs. yesterday's price difference, minimum/maximum/average prices, and a division & market-wise price table.
- **Authentication & Route Protection:** Powered by **BetterAuth** supporting Email/Password, Google OAuth, and GitHub OAuth with automatic account linking and Next.js proxy middleware protection for `/product/*` and `/profile/*` routes.
- **User Profile & Update Information:** Logged-in users can view their profile details and update their display name seamlessly.
- **Resilient Data Fetching & UX:** Implements API failover logic for reliability, skeleton loading states, toast notifications (`react-hot-toast`), and a mobile-friendly responsive layout.

---

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript
- **Styling:** Tailwind CSS, DaisyUI
- **Authentication:** BetterAuth (`better-auth`, `@better-auth/mongo-adapter`)
- **Database:** MongoDB Atlas
- **Notifications:** React Hot Toast
- **Deployment:** Vercel

---

## 📂 Project Structure

```text
src/
├── app/
│   ├── api/auth/[...all]/route.ts   # BetterAuth API handler
│   ├── category/[slug]/             # Category page with sorting
│   ├── product/[slug]/              # Protected product details & skeleton loader
│   ├── profile/                     # Protected user profile & update page
│   ├── signin/                      # Sign-in page
│   ├── signup/                      # Sign-up page
│   ├── layout.tsx                   # Root layout with Header, Footer & Toaster
│   └── page.tsx                     # Home page
├── components/                      # Header, Footer, Hero, NavLinks, ProductCard, AuthButtons
├── lib/
│   ├── api.ts                       # Data fetching utilities & Bangla formatters
│   ├── auth.ts                      # BetterAuth server configuration
│   └── auth-client.ts               # BetterAuth client configuration
└── proxy.ts                         # Route protection middleware