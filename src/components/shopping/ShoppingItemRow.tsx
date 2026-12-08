"use client";

import { QuantityStepper } from "@/components/shared/QuantityStepper";
import { formatRupiah } from "@/lib/format";
import { parseQuantityNote } from "@/lib/stock";
import { cn } from "@/lib/utils";
import type { ShoppingItem } from "@/types/database";
import { Check, ShoppingCart, Store, Tag, Trash2 } from "lucide-react";
import { ShoppingFormDrawer } from "./ShoppingFormDrawer";

interface ShoppingItemRowProps {
  item: ShoppingItem;
  isPending: boolean;
  onToggle: (id: string, checked: boolean, name: string) => void;
  onStepQuantity: (item: ShoppingItem, delta: number) => void;
  onDeleteClick: (item: ShoppingItem) => void;
}

/**
 * Kartu item daftar belanja 3-baris dengan stepper jumlah, Tandai Dibeli, Edit, & Hapus.
 */
export function ShoppingItemRow({
  item,
  isPending,
  onToggle,
  onStepQuantity,
  onDeleteClick,
}: ShoppingItemRowProps) {
  const parsed = parseQuantityNote(item.quantity_note);
  const displayQty = Math.max(1, item.quantity || parsed.quantity);
  const displayUnit = item.unit || parsed.unit;
  return (
    <div
      className={cn(
        "p-3.5 rounded-2xl border-2 border-black text-black transition-all shadow-[3px_3px_0px_0px_#000] hover:shadow-[4px_4px_0px_0px_#000] space-y-3",
        item.is_checked ? "bg-neutral-50/90" : "bg-white",
      )}
    >
      {/* Baris Atas: Icon, Nama Barang & Chip Toko */}
      <div className="flex items-start justify-between gap-2.5">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div
            className={cn(
              "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-black text-black shadow-[2px_2px_0px_#000]",
              item.is_checked ? "bg-emerald-300" : "bg-cyan-200",
            )}
          >
            <ShoppingCart className="h-5 w-5" strokeWidth={2.5} />
          </div>

          <p
            className={cn(
              "text-sm sm:text-base font-black leading-snug text-black line-clamp-2",
              item.is_checked && "line-through text-neutral-500",
            )}
          >
            {item.name}
          </p>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-black/60 bg-violet-100 px-2 py-0.5 text-[11px] font-black uppercase tracking-wider text-violet-950">
          <Store className="h-3 w-3 shrink-0 text-violet-800" strokeWidth={2.5} />
          {item.store || "Lainnya"}
        </span>
      </div>

      {/* Baris Tengah: Stepper Jumlah & Estimasi Harga */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <QuantityStepper
          quantity={displayQty}
          unit={displayUnit}
          min={1}
          disabled={isPending}
          labelPrefix={item.name}
          onDecrement={() => onStepQuantity(item, -1)}
          onIncrement={() => onStepQuantity(item, 1)}
        />

        {item.estimated_price > 0 && (
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-black",
              item.is_checked
                ? "bg-neutral-200 text-neutral-700 border-neutral-600/60"
                : "bg-cyan-100 text-cyan-950 border-black/60",
            )}
          >
            <Tag
              className={cn(
                "h-3.5 w-3.5 shrink-0",
                item.is_checked ? "text-neutral-600" : "text-cyan-800",
              )}
              strokeWidth={2.5}
            />
            {formatRupiah(item.estimated_price)}
          </span>
        )}
      </div>

      {/* Baris Bawah: Tombol Check, Edit & Hapus */}
      <div className="flex items-center justify-between gap-2 border-t-2 border-dashed border-neutral-200 pt-2.5">
        <button
          type="button"
          onClick={() => onToggle(item.id, !item.is_checked, item.name)}
          disabled={isPending}
          aria-label={
            item.is_checked
              ? `Batal tandai ${item.name}`
              : `Tandai sudah dibeli ${item.name}`
          }
          className={cn(
            "cursor-pointer flex-1 sm:flex-initial min-h-[44px] px-4 py-2 rounded-xl border-2 border-black font-black text-xs select-none shadow-[2px_2px_0px_0px_#000] active:translate-x-[1.5px] active:translate-y-[1.5px] active:shadow-none transition-all flex items-center justify-center gap-1.5",
            item.is_checked
              ? "bg-emerald-300 hover:bg-emerald-400 text-emerald-950"
              : "bg-yellow-300 hover:bg-yellow-400 text-black",
          )}
        >
          <Check className="h-4 w-4" strokeWidth={3} />
          <span>{item.is_checked ? "Sudah Dibeli" : "Tandai Dibeli"}</span>
        </button>

        <div className="flex items-center gap-1.5 shrink-0">
          <ShoppingFormDrawer item={item} />

          <button
            type="button"
            onClick={() => onDeleteClick(item)}
            disabled={isPending}
            title="Hapus belanjaan"
            aria-label={`Hapus ${item.name}`}
            className="flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border-2 border-black bg-white text-black shadow-[2px_2px_0px_0px_#000] hover:bg-rose-200 active:translate-x-[1.5px] active:translate-y-[1.5px] active:shadow-none transition-all shrink-0 cursor-pointer"
          >
            <Trash2 className="h-4 w-4 text-black" strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </div>
  );
}
