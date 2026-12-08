"use client";

import { formatRupiah, parseLocalDate } from "@/lib/format";
import type { PriceHistoryItem } from "@/types/database";
import { Calendar, Receipt, Store, Tag, Trash2 } from "lucide-react";
import { ExpenseFormDrawer } from "./ExpenseFormDrawer";

function formatTransactionDate(dateStr: string) {
  try {
    const date = parseLocalDate(dateStr);
    if (Number.isNaN(date.getTime())) return dateStr;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const diffDays = Math.round(
      (today.getTime() - date.getTime()) / (1000 * 60 * 60 * 24),
    );
    if (diffDays === 0) return "Hari Ini";
    if (diffDays === 1) return "Kemarin";

    const isThisYear = date.getFullYear() === today.getFullYear();
    return new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "short",
      ...(isThisYear ? {} : { year: "numeric" }),
    }).format(date);
  } catch {
    return dateStr;
  }
}

interface ExpenseItemRowProps {
  item: PriceHistoryItem;
  onDeleteClick: (item: PriceHistoryItem) => void;
}

/**
 * Kartu riwayat pengeluaran 3-baris yang lega dan konsisten dengan BillItemRow.
 */
export function ExpenseItemRow({ item, onDeleteClick }: ExpenseItemRowProps) {
  return (
    <div className="p-3.5 rounded-2xl border-2 border-black bg-white text-black transition-all shadow-[3px_3px_0px_0px_#000] hover:shadow-[4px_4px_0px_0px_#000] space-y-3">
      {/* Baris Atas: Icon, Nama Barang & Chip Toko */}
      <div className="flex items-start justify-between gap-2.5">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-black bg-lime-200 text-black shadow-[2px_2px_0px_#000]">
            <Receipt className="h-5 w-5" strokeWidth={2.5} />
          </div>

          <p className="text-sm sm:text-base font-black text-black leading-snug line-clamp-2">
            {item.item_name}
          </p>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-black/60 bg-violet-100 px-2 py-0.5 text-[11px] font-black uppercase tracking-wider text-violet-950">
          <Store className="h-3 w-3 shrink-0 text-violet-800" strokeWidth={2.5} />
          {item.store || "Lainnya"}
        </span>
      </div>

      {/* Baris Bawah: Chip Nominal, Chip Tanggal & Tombol Hapus */}
      <div className="flex items-center justify-between gap-2 border-t-2 border-dashed border-neutral-200 pt-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-lg border border-black/60 bg-amber-300 text-amber-950 px-2.5 py-1 text-xs font-black">
            <Tag className="h-3.5 w-3.5 shrink-0 text-amber-900" strokeWidth={2.5} />
            {formatRupiah(item.price)}
          </span>

          <span className="inline-flex items-center gap-1 rounded-lg border border-black/60 bg-neutral-100 px-2.5 py-1 text-xs font-bold text-black">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-neutral-800" strokeWidth={2.5} />
            {formatTransactionDate(item.purchased_at)}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <ExpenseFormDrawer item={item} />

          <button
            type="button"
            onClick={() => onDeleteClick(item)}
            title="Hapus riwayat harga"
            aria-label={`Hapus riwayat ${item.item_name}`}
            className="cursor-pointer flex min-h-[44px] min-w-[44px] h-11 w-11 items-center justify-center rounded-xl border-2 border-black bg-white text-black shadow-[2px_2px_0px_0px_#000] hover:bg-rose-200 active:translate-x-[1.5px] active:translate-y-[1.5px] active:shadow-none transition-all shrink-0"
          >
            <Trash2 className="h-4 w-4 text-black" strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </div>
  );
}
