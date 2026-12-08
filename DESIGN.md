---
name: MyHome
description: High-energy neobrutalist domestic command center with thick black borders, hard offset shadows, and saturated pop signals
colors:
  primary: "#facc15"
  primary-hover: "#fde047"
  primary-foreground: "#000000"
  canvas-cream: "#fafafa"
  canvas-paper: "#f4f3ee"
  surface-card: "#ffffff"
  border-black: "#000000"
  border-passive: "#00000099"
  status-aman: "#86efac"
  status-aman-text: "#052e16"
  status-menipis: "#fde047"
  status-menipis-text: "#451a03"
  status-habis: "#fca5a5"
  status-habis-text: "#4c0519"
  accent-cyan: "#a5f3fc"
  accent-cyan-text: "#083344"
  accent-violet: "#ede9fe"
  accent-violet-text: "#2e1065"
typography:
  headline:
    fontFamily: "var(--font-sans), system-ui, -apple-system, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 900
    lineHeight: "1.15"
    letterSpacing: "-0.03em"
  title:
    fontFamily: "var(--font-sans), system-ui, -apple-system, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 900
    lineHeight: "1.25"
    letterSpacing: "-0.01em"
  body:
    fontFamily: "var(--font-sans), system-ui, -apple-system, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: "1.35"
  label:
    fontFamily: "var(--font-sans), system-ui, -apple-system, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 900
    lineHeight: "1"
    letterSpacing: "0.04em"
rounded:
  sm: "6px"
  md: "8px"
  lg: "12px"
  xl: "16px"
  2xl: "20px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
components:
  button-primary:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.lg}"
    padding: "0 14px"
    height: "44px"
  button-secondary:
    backgroundColor: "{colors.accent-cyan}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.lg}"
    padding: "0 14px"
    height: "44px"
  button-destructive:
    backgroundColor: "{colors.status-habis}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.lg}"
    padding: "0 14px"
    height: "44px"
  badge-aman:
    backgroundColor: "{colors.status-aman}"
    textColor: "{colors.status-aman-text}"
    rounded: "{rounded.lg}"
    padding: "4px 10px"
  badge-menipis:
    backgroundColor: "{colors.status-menipis}"
    textColor: "{colors.status-menipis-text}"
    rounded: "{rounded.lg}"
    padding: "4px 10px"
  badge-habis:
    backgroundColor: "{colors.status-habis}"
    textColor: "{colors.status-habis-text}"
    rounded: "{rounded.lg}"
    padding: "4px 10px"
  chip-passive:
    backgroundColor: "{colors.accent-violet}"
    textColor: "{colors.accent-violet-text}"
    rounded: "{rounded.md}"
    padding: "4px 10px"
  card-standard:
    backgroundColor: "{colors.surface-card}"
    rounded: "{rounded.xl}"
    padding: "14px"
  card-empty-state:
    backgroundColor: "{colors.surface-card}"
    rounded: "{rounded.xl}"
    padding: "32px"
  input-field:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.lg}"
    padding: "4px 12px"
    height: "40px"
---

# Design System: MyHome

## Overview

**Creative North Star: "The Domestic Comic / Neobrutalist Ledger"**

MyHome abandons bland, generic SaaS minimalism in favor of an unapologetic, high-energy Neobrutalist design world. Inspired by retro printed ephemera, bold physical stationery, and punchy pop graphics, it brings physical weight, playful tactility, and high-contrast clarity to domestic management.

Every interactive surface is intentionally tangible: cards and controls have crisp 2px solid black strokes, buttons cast hard black offset block shadows with zero blur, and taps physically depress elements into their shadows. Passive metadata chips step back with quieter 1px black-tinted borders and zero shadow so urgent alerts and primary actions command attention immediately.

**Key Characteristics:**
- **Layered Ink Hierarchy**: Uniform 2px solid black strokes anchor interactive controls, cards, and urgent badges, while passive metadata chips use quieter 1px `border-black/60` framing without shadows.
- **Zero-Blur Hard Block Shadows**: Unapologetic `3px 3px 0px 0px #000` and `4px 4px 0px 0px #000` depth system that gives physical presence without blur.
- **Mechanical Stamp Physics**: Pressing a button or card shifts it diagonally (`translate-x-[2px] translate-y-[2px]`) while collapsing its shadow, mimicking a physical rubber stamp.
- **Pop Signal Palette**: Saturated Canary Yellow, Fresh Mint, Warm Gold, Punchy Coral, and Electric Cyan over a warm paper canvas.
- **Mobile-First Ergonomics**: Minimum 44x44px touch targets on primary card actions, edit/delete triggers, filter chips, and header navigation controls.

## Colors

The palette pairs high-contrast black ink with saturated pop sticker accents over a warm paper ground.

### Primary
- **Canary Yellow** (`#facc15` / `#fde047`): Primary action spark used for main CTA buttons, active bottom navigation tabs, empty-state icon badges, and primary highlights.

### Secondary
- **Fresh Mint Lime** (`#86efac` / text: `#052e16`): Positive status signal for `Aman` inventory, paid monthly bills, and healthy maintenance schedules.
- **Warm Gold Amber** (`#fde047` / text: `#451a03`): Warning signal for `Menipis` inventory and near-due bills or maintenance tasks.
- **Punchy Coral Rose** (`#fca5a5` / text: `#4c0519`): Urgent and destructive signal for `Habis` stock, overdue bills/tasks, expired items, and delete confirmations.

### Tertiary
- **Electric Cyan** (`#a5f3fc` / text: `#083344`): Secondary actions, price badges, user avatar fallback, and store section headers.
- **Soft Violet** (`#ede9fe` / text: `#2e1065`): Passive store, category, and note metadata chips.

### Neutral
- **Pitch Black** (`#000000`): Interactive borders (2px solid), block shadows, and primary typographic ink.
- **Soft Ink** (`#00000099`): Quieter 1px border (`border-black/60`) reserved exclusively for passive metadata chips.
- **Pure White** (`#ffffff`): Card surfaces, input fields, modal/drawer backgrounds, and outline buttons.
- **Soft Cream** (`#fafafa`): Scrollable mobile application canvas background.
- **Warm Canvas Paper** (`#f4f3ee`): Outer desktop viewport backdrop framing the centered mobile container.

### Named Rules
**The Hard Ink Rule (Interactive & Urgent).** Every card, button, input, and urgent status badge must be delimited by a crisp 2px solid black stroke; passive metadata chips (store, location, quantity, category, normal dates, intervals) may use a 1px `border-black/60` border with zero shadow to keep the visual noise floor low.
**The Zero-Blur Shadow Rule.** Shadows must have zero blur radius (`3px 3px 0px 0px #000`). Soft diffuse drop shadows or colored ambient glows are strictly banned.

## Typography

**Display Font:** Inter / Geist Sans (`var(--font-sans)`, system-ui, -apple-system, sans-serif)  
**Body Font:** Inter / Geist Sans (`var(--font-sans)`, system-ui, -apple-system, sans-serif)  
**Label/Mono Font:** Geist Mono (`var(--font-geist-mono)`, monospace)

**Character:** Heavy, punchy, graphic typography pairing black (`900`) display weights and tight negative tracking with crisp uppercase sticker labels and legible `>= 12px` body copy.

### Hierarchy
- **Headline** (Weight: 900 black, Size: `1.5rem` / 24px, Line Height: 1.15, Letter Spacing: `-0.03em`): Screen titles (`Ringkasan Rumah`, `Stok Barang`, `Daftar Belanja`).
- **Title** (Weight: 900 black, Size: `0.875rem–1rem` / 14–16px, Line Height: 1.25): Card item titles, drawer headers, and empty-state headings.
- **Body** (Weight: 600–700 semibold/bold, Size: `0.75rem–0.875rem` / 12–14px, Line Height: 1.35): Helper descriptions, input values, and secondary metadata.
- **Label** (Weight: 900 black, Size: `0.6875rem` / 11px, Letter Spacing: `0.04em`, Uppercase): Status chips, store tags, and bottom navigation labels.

### Named Rules
**The Heavy Weight Rule.** Headings and interactive labels default to `font-black` (weight 900) to match the visual weight of 2px black borders.

## Layout

- **Mobile Canvas**: Centered single-column container constrained to `max-w-md` (448px) with `border-x-2 border-black` over `#f4f3ee` warm paper desktop framing.
- **Top Header**: Sticky bar (`h-14` / 56px) with `border-b-2 border-black bg-white px-4` housing the `MyHome OS` wordmark and `44x44px` `UserProfileDrawer` avatar trigger.
- **Bottom Navigation**: Fixed bar (`h-16` / 64px + safe-area inset) anchored to `max-w-md` with `border-t-2 border-black bg-white`.
- **Content Rhythm**: Main shell applies `px-4 pt-4 pb-24` so scrollable lists and bento cards clear the fixed bottom navigation bar without duplicate route-level padding.
- **Motion Grammar**: Purposeful CSS transitions using `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` for pop entrances (`.animate-enter-pop`, `.animate-enter-delight`), `scaleX` progress bars (`.transition-progress`), and nav pill presses (`.nav-pill-press`), with `prefers-reduced-motion` fallbacks.

## Elevation & Depth

Depth is established through physical black block displacement rather than atmospheric blurring:
- **Card / Button Standard**: `box-shadow: 3px 3px 0px 0px #000` (lifting to `4px 4px 0px 0px #000` on card hover).
- **Hero / Empty State / Large CTA**: `box-shadow: 4px 4px 0px 0px #000`.
- **Action Button / Urgent Badge / Icon Box**: `box-shadow: 2px 2px 0px 0px #000` (or `1.5px 1.5px 0px 0px #000` for compact urgent badges).
- **Passive Metadata Chips**: Flat (`box-shadow: none`) with `1px solid rgba(0, 0, 0, 0.6)`.

### Named Rules
**The Stamp Depress Rule.** Any interactive element with an offset shadow must displace by `translate-x-[2px] translate-y-[2px]` (or `1.5px` on compact buttons) and remove its shadow when pressed (`active:`), creating a physical tactile click.

## Shapes

- **Cards & Containers**: `rounded-2xl` (16px) for list cards, summary banners, and `EmptyStateCard`.
- **Buttons, Inputs & Icon Badges**: `rounded-xl` (12px).
- **Metadata Chips & Status Tags**: `rounded-lg` (8px) or `rounded-md` (6px) for compact header badges.

## Components

### Buttons
- **Shape:** Rounded rectangle (`12px` radius) with `2px solid #000` border and minimum `44px` height on mobile primary/icon actions.
- **Primary:** Canary Yellow fill (`#fde047`, hover `#facc15`) with black text, `font-black`, and `3px 3px 0px 0px #000` shadow.
- **Secondary / Outline / Destructive:** Electric Cyan (`#a5f3fc`), Pure White (`#ffffff`), or Punchy Coral (`#fca5a5`) with identical 2px black border and stamp press physics.

### Chips
- **Interactive / Filter Chips:** `min-h-[44px]` horizontal pill chips with `2px solid #000`; unselected uses `#ffffff` with `2px 2px 0px #000`, selected flips to `#000000` fill with white text and `shadow-none`.
- **Urgent Status Badges:** `border-2 border-black` + `1.5px 1.5px 0px #000` in Coral (`Habis` / overdue / expired) or Yellow (`Hari Ini` / expiring soon).
- **Passive Metadata Chips:** `border border-black/60` (`1px`) with `shadow-none` in Soft Violet, Electric Cyan, or neutral gray (`#f5f5f5`) for stores, locations, quantities, categories, and normal dates.

### Cards / Containers
- **Corner Style:** `16px` radius (`rounded-2xl`).
- **Background:** Pure White (`#ffffff`), shifting to `#fafafa` (`bg-neutral-50/90`) when an item is checked or paid.
- **Shadow Strategy:** `3px 3px 0px 0px #000` at rest, `4px 4px 0px 0px #000` on hover.
- **Border:** `2px solid #000`.
- **Internal Padding:** `14px` (`p-3.5`) with 3-row hierarchy (Header + Store/Location, Metadata Chips, Action Footer).

### EmptyStateCard
- **Style:** Unified `rounded-2xl border-2 border-black bg-white p-8 text-center shadow-[4px_4px_0px_#000]` with a `48x48px` (`h-12 w-12`) bordered icon badge (`bg-yellow-300` or `bg-amber-300`), `font-black` title, `text-balance` description, and optional `44px` CTA slot.

### Inputs / Fields
- **Style:** `40px` height (`h-10`), `12px` radius (`rounded-xl`), `2px solid #000` border, Pure White background, and bold text (`font-bold`).
- **Focus:** `2px` solid black focus ring (`focus-visible:ring-2 focus-visible:ring-black`).

### Navigation
- **Style:** Fixed bottom bar (`max-w-md`, `border-t-2 border-black bg-white`) with 5 equal-width routes (`Home`, `Stok`, `Belanja`, `Tagihan`, `Rawat`).
- **Active Tab:** `44x32px` rounded-xl pill with `border-2 border-black bg-yellow-300 shadow-[2px_2px_0px_#000]` and `font-black` label.

## Do's and Don'ts

### Do:
- **Do** use 2px solid black borders and zero-blur black offset shadows (`3px 3px 0px 0px #000`) on cards, buttons, and urgent status badges.
- **Do** use quieter 1px `border-black/60` borders with `shadow-none` for passive metadata chips so primary actions stand out.
- **Do** enforce minimum `44x44px` touch targets on all mobile buttons, filter chips, edit/delete triggers, and header actions.
- **Do** include tactile stamp depression (`active:translate-x-[2px] active:translate-y-[2px] active:shadow-none`) on shadowed interactive elements.
- **Do** use `EmptyStateCard` for all empty list and empty search states and `transition-progress` (`scaleX`) for progress bars.

### Don't:
- **Don't** use blurred drop shadows, diffuse glows, or gradient fills.
- **Don't** apply heavy `2px` borders and drop shadows to every passive metadata chip on a dense card.
- **Don't** freeze entire lists with `pointer-events-none` during row toggles; use `useOptimistic` for instant feedback.
- **Don't** use soft pill curves (`rounded-full`) everywhere; stick to geometric `rounded-xl` and `rounded-2xl`.
