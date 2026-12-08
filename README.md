# MyHome — Household Management App

A mobile-first web and PWA household command center for tracking pantry inventory, shopping lists, monthly bills, expenses, and home maintenance schedules in one place.

## Key Features

- **Home Overview (`/`)**: Bento Grid dashboard summarizing monthly spending, items needing restock, active shopping lists, unpaid bills, quick actions, and upcoming maintenance tasks.
- **Inventory (`/inventory`)**:
  - Tracks **quantity**, **unit** (`pcs`, `kg`, `liter`, `botol`, etc.), and **minimum threshold** (`min_quantity`).
  - `44px` touch-friendly `- / +` stepper with optimistic UI that automatically computes stock status (`Habis`, `Menipis`, `Aman`), while still supporting manual status overrides.
  - **Auto-Restock**: Items marked `Menipis` or `Habis` are automatically added to the shopping list with an estimated price scaled from the last unit price.
  - Status filters, name/location search, location chips, and expiry tracking.
- **Shopping List (`/shopping`)**:
  - Grouped by store with store filters and a live shopping budget summary card.
  - `- / +` stepper to adjust purchase quantities and proportionally update estimated prices immediately.
  - **Two-Way Checkout Sync**: Checked-out items are automatically recorded in expense history (`price_history`) and added back to `inventory_items` (incrementing existing items by ID/case-insensitive name or creating new inventory items).
- **Monthly Bills (`/bills`)**: Recurring bill tracking, due-date alerts, monthly payment progress, and instant paid/unpaid toggles.
- **Expenses & Price History (`/finance`)**: Monthly spending breakdown by store, price history search, and lowest recorded price callouts.
- **Home Maintenance (`/maintenance`)**: Recurring service reminders (AC, water tank, etc.) with automatic interval resets and overdue indicators.
- **Edit & Undo Delete**: Unified drawer forms for editing and toast-based *Undo* (`Urungkan`) restore actions across modules.

## Tech Stack

- **Framework**: Next.js 16.4.6 (App Router, Turbopack, Cache Components `'use cache'`, Partial Prefetching, Server Actions)
- **UI & State**: React 19.3.0 (`useOptimistic`, `useTransition`), Tailwind CSS v4, `@base-ui/react`, `shadcn`, `lucide-react`, `sonner`
- **Backend & Auth**: Supabase (`@supabase/ssr`, `@supabase/supabase-js`) with private household authentication (`src/proxy.ts` & `/login`)
- **Design System**: Neobrutalist visual system documented in [DESIGN.md](./DESIGN.md) and [PRODUCT.md](./PRODUCT.md)

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables**

   Create a `.env.local` file at the project root with your Supabase credentials:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

3. **Run the inventory & shopping quantity migration (if using an existing/new Supabase database)**

   Execute the following in the **Supabase SQL Editor**:

   ```sql
   ALTER TABLE public.inventory_items
     ADD COLUMN IF NOT EXISTS quantity integer NOT NULL DEFAULT 1,
     ADD COLUMN IF NOT EXISTS unit text NOT NULL DEFAULT 'pcs',
     ADD COLUMN IF NOT EXISTS min_quantity integer NOT NULL DEFAULT 1;

   ALTER TABLE public.shopping_list
     ADD COLUMN IF NOT EXISTS quantity integer NOT NULL DEFAULT 1,
     ADD COLUMN IF NOT EXISTS unit text NOT NULL DEFAULT 'pcs';
   ```

4. **Start the development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

5. **Lint & Production Build**

   ```bash
   npm run lint
   npm run build
   ```

## Project Structure

```text
src/
├── actions/                  # Next.js Server Actions (inventory, shopping, bills, finance, maintenance, auth)
├── app/
│   ├── (dashboard)/          # Mobile-first shell with BottomNav
│   │   ├── page.tsx          # Home Overview (Bento Grid)
│   │   ├── inventory/        # Pantry & household inventory
│   │   ├── shopping/         # Store-grouped shopping list
│   │   ├── bills/            # Monthly recurring bills
│   │   ├── finance/          # Expenses & price history
│   │   └── maintenance/      # Home maintenance schedules
│   ├── api/
│   │   └── keep-alive/       # Lightweight endpoint for Supabase anti-pause cron jobs
│   ├── login/                # Household sign-in page
│   ├── manifest.ts           # PWA web manifest
│   └── layout.tsx            # Root layout, fonts (Inter/Geist), & Toaster
├── components/               # Domain & shared UI components (FormDrawer, DeleteConfirmDrawer, QuantityStepper, EmptyStateCard)
├── lib/
│   ├── supabase/             # Supabase client.ts (browser) & server.ts (Server Components/Actions)
│   ├── cache-tags.ts         # Cache tags for Next.js 'use cache' & updateTag
│   ├── constants.ts          # Store, location, unit, category options & Neobrutalist style tokens
│   ├── format.ts             # Rupiah currency & local date formatters
│   ├── queries.ts            # Cached data fetchers per domain
│   └── stock.ts              # Stock status & auto-restock quantity helpers
├── types/                    # TypeScript interfaces for Supabase tables
└── proxy.ts                  # Route protection & session handling
```
