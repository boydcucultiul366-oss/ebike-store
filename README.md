# E-Bike (`electric-e-bike.co`) — GMC-Compliant Norwegian E-Bike Store

Next.js (App Router) + TypeScript + Tailwind CSS storefront built for **Norway (NOK, Bokmål)** with **Cash on Delivery (COD)** checkout, **Email-Only + Physical Address** contact compliance, server-rendered **Product JSON-LD**, and an automated **Google Merchant Center XML Feed** (`/feed.xml`).

## Single Source of Truth

- **`src/config/store.ts`** — Brand name, domain, support email, physical address, shipping times/rates, COD fee, and return policy settings.
- **`src/data/products.ts`** — All 8 EN 15194 road-legal 250W e-bike models (SKU `EBK-001` to `EBK-008`), specs, prices, and image paths.

## Replacing Product Images

Drop your clean, watermark-free high-resolution product photos (min 800×800px, ideally 1200×1200px+, no text/COD badges) into `public/images/bikes/` and update `images.primary` and `images.gallery` in `src/data/products.ts`.

## Environment Variables (Vercel)

Copy `.env.example` to `.env.local` for local dev, or add these in **Vercel → Project Settings → Environment Variables**:

- `NEXT_PUBLIC_SITE_URL=https://electric-e-bike.co`
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=` (from Google Merchant Center)
- `RESEND_API_KEY=` (from Resend for order confirmation & contact emails)
- `EMAIL_FROM=E-Bike <support@electric-e-bike.co>`
- `ORDER_NOTIFY_EMAIL=support@electric-e-bike.co`

## GMC Launch Endpoints

- Product feed: `https://electric-e-bike.co/feed.xml`
- Sitemap: `https://electric-e-bike.co/sitemap.xml`
- Robots: `https://electric-e-bike.co/robots.txt`
- Return policy: `https://electric-e-bike.co/return-policy`
- Shipping policy: `https://electric-e-bike.co/shipping-policy`
- Payment policy: `https://electric-e-bike.co/payment-policy`
