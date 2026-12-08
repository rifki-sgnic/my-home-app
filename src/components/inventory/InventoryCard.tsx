"use client";

import {
  deleteInventoryItem,
  restoreInventoryItem,
  updateInventoryQuantity,
  updateStockStatus,
} from "@/actions/inventory";
import { DeleteConfirmDrawer } from "@/components/shared/DeleteConfirmDrawer";
import { QuantityStepper } from "@/components/shared/QuantityStepper";
import { formatRupiah, parseLocalDate } from "@/lib/format";
import { computeStockStatus } from "@/lib/stock";
import { cn } from "@/lib/utils";
import type { InventoryItem, StockStatus } from "@/types/database";
import {
  AlertCircle,
  Calendar,
  CalendarClock,
  MapPin,
  Package,
  RefreshCw,
  Store,
  Tag,
  Trash2,
} from "lucide-react";
import { useOptimistic, useState, useTransition } from "react";
import { toast } from "sonner";
import { InventoryFormDrawer } from "./InventoryFormDrawer";

const STATUS_CONFIG: Record<
  StockStatus,
  {
    label: string;
    next: StockStatus;
    className: string;
    iconBg: string;
  }
> = {
  aman: {
    label: "Stok Aman",
    next: "menipis",
    className:
      "bg-emerald-300 hover:bg-emerald-200 text-emerald-950 border-2 border-black shadow-[2px_2px_0px_0px_#000]",
    iconBg: "bg-emerald-300",
  },
  menipis: {
    label: "Stok Menipis",
    next: "habis",
    className:
      "bg-amber-300 hover:bg-amber-200 text-amber-950 border-2 border-black shadow-[2px_2px_0px_0px_#000]",
    iconBg: "bg-amber-300",
  },
  habis: {
    label: "Stok Habis",
    next: "aman",
    className:
      "bg-rose-300 hover:bg-rose-200 text-rose-950 border-2 border-black shadow-[2px_2px_0px_0px_#000]",
    iconBg: "bg-rose-300",
  },
};

function formatExpiryDate(dateStr: string) {
  try {
    const date = parseLocalDate(dateStr);
    if (Number.isNaN(date.getTime())) return dateStr;
    const today = new Date();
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

function getExpiryNotice(expiryDateStr: string | null) {
  if (!expiryDateStr) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const expiry = parseLocalDate(expiryDateStr);
  expiry.setHours(0, 0, 0, 0);

  const diffTime = expiry.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    return {
      text: "Kadaluarsa",
      isExpired: true,
      className:
        "border-2 border-black bg-rose-300 text-rose-950 shadow-[1.5px_1.5px_0px_0px_#000] font-black",
    };
  }
  if (diffDays <= 7) {
    return {
      text:
        diffDays === 0
          ? "Exp Hari Ini"
          : diffDays === 1
          ? "Exp Besok"
          : `Exp ${diffDays} hr lagi`,
      isExpired: false,
      isNear: true,
      className:
        "border-2 border-black bg-yellow-300 text-yellow-950 shadow-[1.5px_1.5px_0px_0px_#000] font-black",
    };
  }
  return {
    text: `Exp ${formatExpiryDate(expiryDateStr)}`,
    isExpired: false,
    isNear: false,
    className:
      "border border-black/60 bg-emerald-100 text-emerald-950 font-bold",
  };
}

export function InventoryCard({ item }: { item: InventoryItem }) {
  const [isPending, startTransition] = useTransition();
  const [isDeleting, startDeleteTransition] = useTransition();
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [optimisticState, addOptimisticState] = useOptimistic(
    {
      status: item.status,
      quantity: item.quantity ?? 1,
    },
    (state, patch: Partial<{ status: StockStatus; quantity: number }>) => ({
      ...state,
      ...patch,
    }),
  );
  const config = STATUS_CONFIG[optimisticState.status];
  const expiryNotice = getExpiryNotice(item.expiry_date);

  function handleStepQuantity(delta: number) {
    const prevStatus = optimisticState.status;
    const nextQty = Math.max(0, optimisticState.quantity + delta);
    const nextStatus = computeStockStatus(nextQty, item.min_quantity ?? 1);

    startTransition(async () => {
      addOptimisticState({ quantity: nextQty, status: nextStatus });
      const res = await updateInventoryQuantity(item.id, nextQty);
      if (res?.error) {
        toast.error("Gagal memperbarui jumlah: " + res.error);
      } else if (
        nextStatus !== prevStatus &&
        (nextStatus === "menipis" || nextStatus === "habis")
      ) {
        toast.info(
          `${item.name} otomatis masuk daftar belanja (${STATUS_CONFIG[nextStatus].label})`,
        );
      }
    });
  }

  function handleCycleStatus() {
    const prevStatus = optimisticState.status;
    const nextStatus = config.next;
    startTransition(async () => {
      addOptimisticState({ status: nextStatus });
      const res = await updateStockStatus(item.id, nextStatus);
      if (res?.error) {
        toast.error("Gagal memperbarui status: " + res.error);
      } else {
        toast.success(
          `Status ${item.name} diubah ke "${STATUS_CONFIG[nextStatus].label}"`,
          {
            description:
              nextStatus === "menipis" || nextStatus === "habis"
                ? "Otomatis ditambahkan ke daftar belanja."
                : undefined,
            action:
              prevStatus === "habis" && nextStatus === "aman"
                ? {
                    label: "Urungkan",
                    onClick: async () => {
                      const undoRes = await updateStockStatus(item.id, "habis");
                      if (undoRes?.error) {
                        toast.error("Gagal mengurungkan: " + undoRes.error);
                      }
                    },
                  }
                : undefined,
          },
        );
      }
    });
  }

  function handleConfirmDelete() {
    startDeleteTransition(async () => {
      const res = await deleteInventoryItem(item.id);
      if (res?.error) {
        toast.error("Gagal menghapus barang: " + res.error);
        return;
      }

      setDeleteOpen(false);
      toast(`"${item.name}" dihapus`, {
        description: "Barang dikeluarkan dari stok inventaris.",
        action: {
          label: "Urungkan",
          onClick: async () => {
            const restoreRes = await restoreInventoryItem(item);
            if (restoreRes?.error) {
              toast.error("Gagal memulihkan: " + restoreRes.error);
            } else {
              toast.success(`"${item.name}" berhasil dipulihkan!`);
            }
          },
        },
      });
    });
  }

  return (
    <>
      <div className="p-3.5 rounded-2xl border-2 border-black bg-white text-black transition-all shadow-[3px_3px_0px_0px_#000] hover:shadow-[4px_4px_0px_0px_#000] space-y-3">
        {/* Baris Atas: Icon, Nama Lengkap & Chip Lokasi */}
        <div className="flex items-start justify-between gap-2.5">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <div
              className={cn(
                "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-black text-black shadow-[2px_2px_0px_#000]",
                config.iconBg,
              )}
            >
              <Package className="h-5 w-5" strokeWidth={2.5} />
            </div>

            <p className="text-sm sm:text-base font-black text-black leading-snug line-clamp-2">
              {item.name}
            </p>
          </div>

          {item.location && (
            <span className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-black/60 bg-neutral-100 px-2 py-0.5 text-[11px] font-black uppercase tracking-wider text-black">
              <MapPin className="h-3 w-3 shrink-0 text-neutral-800" strokeWidth={2.5} />
              {item.location}
            </span>
          )}
        </div>

        {/* Baris Tengah: Stepper Jumlah, Chip Toko, Harga & Kadaluarsa */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <QuantityStepper
            quantity={optimisticState.quantity}
            unit={item.unit || "pcs"}
            min={0}
            disabled={isPending}
            labelPrefix={item.name}
            onDecrement={() => handleStepQuantity(-1)}
            onIncrement={() => handleStepQuantity(1)}
          />

          {(item.default_store || item.last_price > 0 || expiryNotice) && (
            <div className="flex flex-wrap items-center gap-1.5">
              {item.default_store && (
                <span className="inline-flex items-center gap-1 rounded-lg border border-black/60 bg-violet-100 px-2.5 py-1 text-xs font-bold text-violet-950">
                  <Store className="h-3.5 w-3.5 shrink-0 text-violet-800" strokeWidth={2.5} />
                  {item.default_store}
                </span>
              )}

              {item.last_price > 0 && (
                <span className="inline-flex items-center gap-1 rounded-lg border border-black/60 bg-cyan-100 px-2.5 py-1 text-xs font-black text-cyan-950">
                  <Tag className="h-3.5 w-3.5 shrink-0 text-cyan-800" strokeWidth={2.5} />
                  {formatRupiah(item.last_price)}
                </span>
              )}

              {expiryNotice && (
                <span
                  className={cn(
                    "inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs",
                    expiryNotice.className,
                  )}
                >
                  {expiryNotice.isExpired ? (
                    <AlertCircle className="h-3.5 w-3.5 shrink-0 text-rose-950" strokeWidth={2.5} />
                  ) : expiryNotice.isNear ? (
                    <CalendarClock className="h-3.5 w-3.5 shrink-0 text-amber-950" strokeWidth={2.5} />
                  ) : (
                    <Calendar className="h-3.5 w-3.5 shrink-0 text-emerald-950" strokeWidth={2.5} />
                  )}
                  {expiryNotice.text}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Baris Bawah: Tombol Status & Aksi */}
        <div className="flex items-center justify-between gap-2 border-t-2 border-dashed border-neutral-200 pt-2.5">
          <button
            type="button"
            onClick={handleCycleStatus}
            disabled={isPending}
            title={`Status saat ini: ${config.label}. Tap untuk ubah ke ${STATUS_CONFIG[config.next].label}.`}
            className={cn(
              "cursor-pointer flex-1 sm:flex-initial min-h-[44px] px-4 py-2 text-xs font-black rounded-xl select-none transition-all active:translate-x-[1.5px] active:translate-y-[1.5px] active:shadow-none flex items-center justify-center gap-1.5",
              config.className,
            )}
          >
            <RefreshCw className="h-3.5 w-3.5 shrink-0" strokeWidth={2.5} />
            <span>{config.label}</span>
          </button>

          <div className="flex items-center gap-1.5 shrink-0">
            <InventoryFormDrawer item={item} />

            <button
              type="button"
              onClick={() => setDeleteOpen(true)}
              disabled={isPending}
              title="Hapus barang"
              aria-label={`Hapus ${item.name}`}
              className="cursor-pointer flex min-h-[44px] min-w-[44px] h-11 w-11 items-center justify-center rounded-xl border-2 border-black bg-white text-black shadow-[2px_2px_0px_0px_#000] hover:bg-rose-200 active:translate-x-[1.5px] active:translate-y-[1.5px] active:shadow-none transition-all"
            >
              <Trash2 className="h-4 w-4 text-black" strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </div>

      <DeleteConfirmDrawer
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title="Hapus Barang Stok?"
        description="Barang ini akan dihapus dari daftar inventaris rumah."
        confirmLabel="Ya, Hapus Barang"
        isDeleting={isDeleting}
        onConfirm={handleConfirmDelete}
        preview={
          <>
            <p className="text-sm font-black text-black truncate">
              {item.name}
            </p>
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-neutral-700">
              {item.location && (
                <span className="rounded-md border border-black bg-white px-2 py-0.5 text-black font-black shadow-[1px_1px_0px_#000]">
                  {item.location}
                </span>
              )}
              {item.last_price > 0 && (
                <span className="rounded-md border border-black bg-cyan-100 px-2 py-0.5 text-black font-black shadow-[1px_1px_0px_#000]">
                  {formatRupiah(item.last_price)}
                </span>
              )}
            </div>
          </>
        }
      />
    </>
  );
}
