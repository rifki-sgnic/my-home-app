# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary users are members of a multi-user family household (spouses, partners, family members, or housemates) collaborating on household management. They interact with the app in everyday home contexts (kitchen, pantry, storage) and on the go (grocery stores, supermarkets, local markets) on their mobile phones to keep track of essentials and coordinate chores without friction.

## Product Purpose

MyHome eliminates household supply shortages, redundant grocery trips, and forgotten appliance maintenance. Success means every household member has real-time visibility into what is in stock, what needs purchasing, and when home equipment was last serviced, minimizing domestic coordination friction.

## Positioning

Unlike generic to-do lists, bulky spreadsheets, or fragmented notes apps, MyHome connects pantry stock tracking directly to shopping execution. Depleted items automatically populate the shopping list, and marking items purchased automatically replenishes the inventory, closing the loop with minimal manual taps.

## Operating Context

- **Usage Environments**: Quick status audits while cooking or cleaning in the kitchen/pantry; fast item checkoffs while pushing a grocery cart in supermarkets, local markets (pasar), or minimarkets; checking appliance service records at home.
- **Form Factor**: Mobile-first Web App / PWA (`display: standalone`, max-w-md centered container, bottom navigation bar) optimized for one-handed thumb interaction.
- **Language & Locale**: Indonesian interface copy and terminology ("Stok Barang", "Daftar Belanja", "Perawatan Rumah", "Aman", "Menipis", "Habis").

## Capabilities and Constraints

- **Confirmed Capabilities**:
  - Inventory tracking (`/inventory`) with 3-state stock levels (`aman` -> `menipis` -> `habis`), storage locations (Dapur Kering, Kulkas, Kamar Mandi, Gudang), preferred stores (Supermarket, Pasar, Minimarket, Online), last price estimation, and expiration date tracking.
  - Automatic inventory-to-shopping synchronisation: items toggled to `menipis` or `habis` automatically appear in the shopping list (`/shopping`), and checking them off restores stock status to `aman`.
  - Household maintenance schedule tracking (`/maintenance`) for recurring domestic equipment care (e.g. AC service, filters, lamps).
  - Background health / keep-alive cron route (`/api/keep-alive`) to prevent Supabase auto-pausing.
  - Multi-user family accounts, invitations, and role-based assignments.
- **Technical Stack & Constraints**:
  - Next.js 16 (App Router), React 19, TypeScript.
  - Tailwind CSS v4 with OKLCH theme tokens and shadcn/ui primitives.
  - Supabase backend (PostgreSQL, Server Actions, `@supabase/ssr`).
  - Mobile viewport containment (`max-w-md` boundary with sticky header and fixed bottom navigation).
- **Explicitly Undecided / Upcoming**:
  - Database schema and invitation mechanics for multi-user family household sharing.
  - Real-time collaborative sync strategy (Supabase Realtime subscriptions vs Server Action revalidation).

## Brand Commitments

- **Name**: MyHome ("MyHome - Manajemen Rumah Tangga").
- **Voice**: Practical, concise, encouraging, and natural Indonesian microcopy.
- **Status Semantics**:
  - `aman`: Emerald / green (in stock, good condition).
  - `menipis`: Amber / yellow (running low, purchase recommended).
  - `habis`: Rose / red (depleted, urgently needed).

## Evidence on Hand

- Functional mobile dashboard layout and bottom navigation (`src/app/(dashboard)/layout.tsx`, `src/components/BottomNav.tsx`).
- Inventory data types and Server Actions (`src/types/database.ts`, `src/actions/inventory.ts`).
- Inventory UI with drawer entry and status cycling cards (`src/app/(dashboard)/inventory/page.tsx`, `src/components/inventory/`).
- Web app manifest (`src/app/masifest.ts`).
- Existing placeholders for Shopping (`src/app/(dashboard)/shopping/page.tsx`) and Maintenance (`src/app/(dashboard)/maintenance/page.tsx`).
- Absence: No fictitious marketing claims, customer logos, or fabricated testimonials exist or should be generated.

## Product Principles

- **One-Tap Effortless Interaction**: Everyday tracking must require minimal taps and thumb strain; household chores fail when recording requires tedious forms.
- **Closed-Loop Automation**: Changes in inventory status must seamlessly drive shopping tasks, and shopping purchases must immediately restore inventory without duplicate entry.
- **Shared Household Truth**: All family members must see synchronized, accurate household state to prevent duplicate purchases and miscommunication.
- **Scanability Over Clutter**: Dense, glanceable information with clear visual badges and icons, optimized for quick comprehension during busy moments.

## Accessibility & Inclusion

- Minimum 44x44px touch targets on mobile interactive controls.
- Color must never be the only indicator of state: semantic colors are always paired with explicit text labels (`Aman`, `Menipis`, `Habis`).
- High contrast ratios maintained across light and dark modes with Tailwind OKLCH variables.
