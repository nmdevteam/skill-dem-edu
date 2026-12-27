# Deployment Guide — Cloudflare Pages + Firebase

This project is configured for **Cloudflare Pages** static hosting with **Firebase Authentication** and **Firebase Realtime Database** (zero Node/Express server required).

> **Important:** Configure only the `edu` subdomain (`edu.skilldem.com`). Do **not** modify existing DNS records for the root domain `skilldem.com`.

## 1. Set Up Firebase (Auth + Realtime Database)

1. Create a project in [Firebase Console](https://console.firebase.google.com/).
2. Enable **Authentication → Sign-in method → Email/Password**.
3. Create your staff admin user in **Authentication → Users → Add user**.
4. Create a **Realtime Database** (start in locked mode).
5. Deploy the security rules from [database.rules.json](../database.rules.json) (paste them in **Realtime Database → Rules → Publish**, or run `firebase deploy --only database`).
   - Public visitors can **create** new enquiries (`status: "New"`, validated fields, `privacyConsent: true`).
   - Only **authenticated Firebase users** (`auth != null`) can read, list, update, or export enquiries.
6. Register a **Web App** in Firebase Project Settings and copy its config values.

## 2. Deploy to Cloudflare Pages

1. Push this repository to GitHub.
2. In Cloudflare Dashboard → **Workers & Pages → Create → Pages → Connect to Git**.
3. Use these build settings:
   - **Framework preset:** `None` (or `Vite`)
   - **Build command:** `npm run build`
   - **Build output directory:** `frontend/dist`
   - **Node version:** `20` or `22` (`NODE_VERSION=22`)
4. Under **Settings → Environment variables**, add all variables from [.env.example](../.env.example):
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_DATABASE_URL`
   - `VITE_FIREBASE_PROJECT_ID`
   - `VITE_FIREBASE_STORAGE_BUCKET`
   - `VITE_FIREBASE_MESSAGING_SENDER_ID`
   - `VITE_FIREBASE_APP_ID`
   - `VITE_SITE_URL=https://edu.skilldem.com`
5. Attach custom domain **`edu.skilldem.com`** under **Custom domains** (Cloudflare handles HTTPS/TLS automatically).

## Included Cloudflare Pages Files

- [wrangler.toml](../wrangler.toml) — Sets `pages_build_output_dir = "frontend/dist"`.
- [frontend/public/_redirects](../frontend/public/_redirects) — SPA fallback (`/* /index.html 200`) so React Router routes (`/about`, `/services`, `/courses`, `/blog/:slug`, `/faqs`, `/contact`, `/admin`) work on refresh.
- [frontend/public/_headers](../frontend/public/_headers) — Production security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `HSTS`) and immutable asset caching.
