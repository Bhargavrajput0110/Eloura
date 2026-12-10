# ELÓURA — Inspired by the world, curated for you.

Full-stack restaurant website, online ordering system, table reservation desk, event ticket booking with QR e-passes, and Admin CMS built with **Next.js 15 (App Router)**, **Tailwind CSS v4**, **Framer Motion**, and **Prisma + SQLite**.

## Features
- **Editorial Public Website (`/`)**: Full-bleed crossfading photography hero, interactive chapters showcase, architectural spaces lookbook, menu highlights, evening events poster stage, and table reservations.
- **3-Book Printed Menu (`/menu`)**: Complete 29-section, 181-item pure vegetarian menu (*The All Day Table*, *The Indian Kitchen*, and *Beverages*) with *Chef's Special*, *Jain*, and *Spicy* filters + search.
- **Online Ordering (`/order`)**: Direct pickup & local delivery bag with zero prepayment required and one-click WhatsApp confirmation.
- **Events & QR E-Tickets (`/events`)**: Multi-tier event pass booking with instant printable QR e-ticket pass.
- **Table Reservations (`/#reserve`)**: Online booking ledger (no payment gateway) with direct WhatsApp & phone confirmation.
- **Admin CMS & Management Desk (`/admin`)**: Manage online food orders, table reservations (with 1-click WhatsApp/Call guest replies), events & door check-ins, menu items & inline pricing, and full website copy/hero/contact settings.

## Quick Start

```bash
cp .env.example .env
npm install
npm run db:setup
npm run dev
```

Open `http://localhost:3000` (Admin Desk: `http://localhost:3000/admin` — default local credentials: `admin@eloura.com` / `eloura2026`).

