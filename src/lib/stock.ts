import type { StockStatus } from "@/types/database";

/**
 * Menghitung status stok otomatis berdasarkan jumlah saat ini dan batas minimum.
 */
export function computeStockStatus(
  quantity: number,
  minQuantity: number = 1,
): StockStatus {
  if (quantity <= 0) return "habis";
  if (quantity <= minQuantity) return "menipis";
  return "aman";
}

/**
 * Menghitung jumlah beli default saat barang masuk ke daftar belanja otomatis.
 */
export function computeRestockQuantity(
  quantity: number,
  minQuantity: number = 1,
): number {
  const safeMin = Math.max(0, minQuantity);
  const safeQty = Math.max(0, quantity);
  return Math.max(1, safeMin + 1 - safeQty);
}

/**
 * Memformat pasangan jumlah & satuan menjadi teks ringkas (misal "2 pcs").
 */
export function formatQuantity(
  quantity: number | null | undefined,
  unit: string | null | undefined,
): string {
  const safeQty = typeof quantity === "number" && !Number.isNaN(quantity) ? quantity : 1;
  const safeUnit = unit?.trim() || "pcs";
  return `${safeQty} ${safeUnit}`;
}

/**
 * Mengurai quantity_note lama (misal "2 kg") sebagai fallback jika kolom terstruktur kosong.
 */
export function parseQuantityNote(note: string | null | undefined): {
  quantity: number;
  unit: string;
} {
  const trimmed = note?.trim();
  if (!trimmed) return { quantity: 1, unit: "pcs" };
  const match = /^(\d+(?:[.,]\d+)?)\s*(.*)$/.exec(trimmed);
  if (!match) return { quantity: 1, unit: "pcs" };
  const parsedQty = Number(match[1].replace(",", "."));
  return {
    quantity: parsedQty > 0 ? Math.round(parsedQty) : 1,
    unit: match[2].trim() || "pcs",
  };
}
