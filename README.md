# Skill Dem — Domestic Education Consultancy Website

Modern multi-page education consultancy website for **Skill Dem** (`https://edu.skilldem.com`), serving students and parents in **Malappuram, Kerala, and across India**.

## Architecture

- **Frontend:** React + TypeScript + Vite + Tailwind CSS + Framer Motion + React Hook Form + Zod + Boxicons
- **Backend Services:** **Firebase Authentication** (Email/Password staff login) + **Firebase Realtime Database** (enquiry persistence & admin dashboard)
- **Hosting:** **Cloudflare Pages** ready (`wrangler.toml`, `_redirects`, `_headers`)

## Pages

- `/` — Home
- `/about` — About Us (with Mission, Vision, Core Values & scroll-linked timeline)
- `/services` — All 12 Consultancy Services with deliverables & detail modals
- `/courses` — 7 Study in India & Abroad Programme Cards with filters & criteria modals
- `/blog` & `/blog/:slug` — Education Insights & Article Detail Pages
- `/faqs` — Frequently Asked Questions
- `/why-us` — Why Choose Skill Dem
- `/contact` — Quick Enquiry Form & Contact Details
- `/admin/login` & `/admin` — Firebase Auth protected Staff Enquiry Dashboard

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `frontend/.env.local` and fill in your `VITE_FIREBASE_*` keys.
3. Run locally:
   ```bash
   npm run dev
   ```
4. Build for Cloudflare Pages:
   ```bash
   npm run build
   ```
   Output directory: `frontend/dist`

See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for step-by-step Firebase + Cloudflare Pages setup.
