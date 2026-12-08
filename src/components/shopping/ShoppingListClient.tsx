"use client";

import {
  checkoutCheckedItems,
  deleteShoppingItem,
  restoreShoppingItem,
  toggleShoppingItem,
  updateShoppingQuantity,
} from "@/actions/shopping";
import { DeleteConfirmDrawer } from "@/components/shared/DeleteConfirmDrawer";
import { EmptyStateCard } from "@/components/shared/EmptyStateCard";
import { Button } from "@/components/ui/button";
import { formatRupiah } from "@/lib/format";
import { formatQuantity, parseQuantityNote } from "@/lib/stock";
import { cn } from "@/lib/utils";
import type { ShoppingItem } from "@/types/database";
import { ArrowRight, ShoppingCart, Store } from "lucide-react";
import Link from "next/link";
import { useMemo, useOptimistic, useState, useTransition } from "react";
import { toast } from "sonner";
import { ShoppingBudgetCard } from "./ShoppingBudgetCard";
import { ShoppingItemRow } from "./ShoppingItemRow";

export function ShoppingListClient({ items }: { items: ShoppingItem[] }) {
  const [, startToggleTransition] = useTransition();
  const [isCheckingOut, startCheckoutTransition] = useTransition();
  const [isDeleting, startDeleteTransition] = useTransition();
  const [selectedStore, setSelectedStore] = useState<string>("all");
  const [itemToDelete, setItemToDelete] = useState<ShoppingItem | null>(null);
  type OptimisticShoppingAction =
    | { type: "toggle"; id: string; is_checked: boolean }
    | {
        type: "quantity";
        id: string;
        quantity: number;
        quantity_note: string;
        estimated_price: number;
      };

  const [optimisticItems, addOptimisticItem] = useOptimistic(
    items,
    (state, action: OptimisticShoppingAction) =>
      state.map((item) => {
        if (item.id !== action.id) return item;
        if (action.type === "toggle") {
          return { ...item, is_checked: action.is_checked };
        }
        return {
          ...item,
          quantity: action.quantity,
          quantity_note: action.quantity_note,
          estimated_price: action.estimated_price,
        };
      }),
  );

  const checkedCount = useMemo(
    () => optimisticItems.filter((i) => i.is_checked).length,
    [optimisticItems],
  );

  const totalEstimate = useMemo(
    () => optimisticItems.reduce((sum, i) => sum + (i.estimated_price || 0), 0),
    [optimisticItems],
  );

  const checkedEstimate = useMemo(
    () =>
      optimisticItems
        .filter((i) => i.is_checked)
        .reduce((sum, i) => sum + (i.estimated_price || 0), 0),
    [optimisticItems],
  );

  const storeList = useMemo(() => {
    const set = new Set<string>();
    optimisticItems.forEach((item) => {
      set.add(item.store || "Lainnya");
    });
    return Array.from(set);
  }, [optimisticItems]);

  const grouped = useMemo(() => {
    const filtered =
      selectedStore === "all"
        ? optimisticItems
        : optimisticItems.filter(
            (i) => (i.store || "Lainnya") === selectedStore,
          );

    return filtered.reduce<Record<string, ShoppingItem[]>>((acc, item) => {
      const store = item.store || "Lainnya";
      if (!acc[store]) acc[store] = [];
      acc[store].push(item);
      return acc;
    }, {});
  }, [optimisticItems, selectedStore]);

  function handleToggle(id: string, checked: boolean, name: string) {
    startToggleTransition(async () => {
      addOptimisticItem({ type: "toggle", id, is_checked: checked });
      const res = await toggleShoppingItem(id, checked);
      if (res?.error) {
        toast.error("Gagal memperbarui status: " + res.error);
      } else if (checked) {
        toast.success(`"${name}" ditandai sudah dibeli.`);
      }
    });
  }

  function handleStepQuantity(item: ShoppingItem, delta: number) {
    const parsed = parseQuantityNote(item.quantity_note);
    const prevQty = Math.max(1, item.quantity || parsed.quantity);
    const nextQty = Math.max(1, prevQty + delta);
    if (nextQty === prevQty) return;

    const unit = item.unit || parsed.unit;
    const nextEstimatedPrice =
      item.estimated_price > 0
        ? Math.round((item.estimated_price / prevQty) * nextQty)
        : 0;

    startToggleTransition(async () => {
      addOptimisticItem({
        type: "quantity",
        id: item.id,
        quantity: nextQty,
        quantity_note: formatQuantity(nextQty, unit),
        estimated_price: nextEstimatedPrice,
      });
      const res = await updateShoppingQuantity(item.id, nextQty);
      if (res?.error) {
        toast.error("Gagal memperbarui jumlah: " + res.error);
      }
    });
  }

  function handleConfirmDelete() {
    if (!itemToDelete) return;
    const targetItem = itemToDelete;

    startDeleteTransition(async () => {
      const res = await deleteShoppingItem(targetItem.id);
      if (res?.error) {
        toast.error("Gagal menghapus belanjaan: " + res.error);
        return;
      }

      setItemToDelete(null);

      toast(`"${targetItem.name}" dihapus`, {
        description: `${targetItem.quantity_note || "1 pcs"} • ${targetItem.store || "Lainnya"}`,
        action: {
          label: "Urungkan",
          onClick: async () => {
            const restoreRes = await restoreShoppingItem(targetItem);
            if (restoreRes?.error) {
              toast.error("Gagal memulihkan: " + restoreRes.error);
            } else {
              toast.success(`"${targetItem.name}" berhasil dipulihkan!`);
            }
          },
        },
      });
    });
  }

  function handleCheckout() {
    startCheckoutTransition(async () => {
      const res = await checkoutCheckedItems();
      if (res?.error) {
        toast.error(res.error);
      } else {
        toast.success(`${res.count || checkedCount} belanjaan selesai!`, {
          description: "Stok kembali Aman & pengeluaran dicatat.",
        });
      }
    });
  }

  if (optimisticItems.length === 0) {
    return (
      <EmptyStateCard
        icon={ShoppingCart}
        iconBgClassName="bg-yellow-300"
        title="Daftar belanja masih kosong!"
        description='Semua stok aman! Barang akan otomatis masuk saat stok diubah jadi "Menipis" atau "Habis".'
        action={
          <Button
            render={<Link href="/inventory" />}
            nativeButton={false}
            size="sm"
            className="min-h-[44px] rounded-xl gap-1.5 px-4 font-black text-xs"
          >
            Cek Stok Barang
            <ArrowRight className="h-4 w-4" />
          </Button>
        }
      />
    );
  }

  return (
    <div className="space-y-4">
      <ShoppingBudgetCard
        totalEstimate={totalEstimate}
        checkedEstimate={checkedEstimate}
        checkedCount={checkedCount}
        totalCount={optimisticItems.length}
        isPending={isCheckingOut}
        onCheckout={handleCheckout}
      />

      {storeList.length > 1 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs no-scrollbar">
          <button
            type="button"
            onClick={() => setSelectedStore("all")}
            className={cn(
              "shrink-0 min-h-[44px] rounded-xl border-2 border-black px-3.5 py-2 text-xs font-black transition-all cursor-pointer",
              selectedStore === "all"
                ? "bg-black text-white shadow-none translate-x-[1px] translate-y-[1px]"
                : "bg-white text-black shadow-[2px_2px_0px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none hover:bg-neutral-50",
            )}
          >
            Semua Toko ({optimisticItems.length})
          </button>
          {storeList.map((store) => {
            const count = optimisticItems.filter(
              (i) => (i.store || "Lainnya") === store,
            ).length;
            return (
              <button
                key={store}
                type="button"
                onClick={() =>
                  setSelectedStore((prev) => (prev === store ? "all" : store))
                }
                className={cn(
                  "shrink-0 min-h-[44px] rounded-xl border-2 border-black px-3.5 py-2 text-xs font-black transition-all cursor-pointer",
                  selectedStore === store
                    ? "bg-black text-white shadow-none translate-x-[1px] translate-y-[1px]"
                    : "bg-white text-black shadow-[2px_2px_0px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none hover:bg-neutral-50",
                )}
              >
                {store} ({count})
              </button>
            );
          })}
        </div>
      )}

      <div className="space-y-4">
        {Object.entries(grouped).map(([store, storeItems]) => {
          const storeTotal = storeItems.reduce(
            (sum, item) => sum + (item.estimated_price || 0),
            0,
          );

          return (
            <div key={store} className="space-y-2">
              <div className="flex items-center justify-between px-1 text-xs font-black text-black">
                <div className="flex items-center gap-1.5 uppercase tracking-wider">
                  <span className="rounded-lg border border-black/60 bg-cyan-200 px-2 py-0.5 text-[11px] font-black text-black flex items-center gap-1">
                    <Store className="h-3.5 w-3.5" strokeWidth={2.5} />
                    {store}
                  </span>
                  <span className="text-black font-black">
                    ({storeItems.length})
                  </span>
                </div>
                {storeTotal > 0 && (
                  <span className="text-xs font-black text-black">
                    {formatRupiah(storeTotal)}
                  </span>
                )}
              </div>

              <div className="space-y-2">
                {storeItems.map((item) => (
                  <ShoppingItemRow
                    key={item.id}
                    item={item}
                    isPending={isCheckingOut}
                    onToggle={handleToggle}
                    onStepQuantity={handleStepQuantity}
                    onDeleteClick={(selected) => setItemToDelete(selected)}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <DeleteConfirmDrawer
        open={!!itemToDelete}
        onOpenChange={(open) => {
          if (!open) setItemToDelete(null);
        }}
        title="Hapus Item Belanja?"
        description="Barang ini akan dikeluarkan dari daftar belanja keluarga."
        confirmLabel="Ya, Hapus Item"
        isDeleting={isDeleting}
        onConfirm={handleConfirmDelete}
        preview={
          itemToDelete && (
            <>
              <p className="text-sm font-black text-black truncate">
                {itemToDelete.name}
              </p>
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-neutral-700">
                <span className="rounded-md border border-black bg-white px-2 py-0.5 text-black font-black shadow-[1px_1px_0px_#000]">
                  {itemToDelete.quantity_note || "1 pcs"}
                </span>
                <span>•</span>
                <span className="font-bold text-black">
                  {itemToDelete.store || "Lainnya"}
                </span>
                {itemToDelete.estimated_price > 0 && (
                  <>
                    <span>•</span>
                    <span className="rounded-md border border-black bg-cyan-100 px-2 py-0.5 text-black font-black shadow-[1px_1px_0px_#000]">
                      {formatRupiah(itemToDelete.estimated_price)}
                    </span>
                  </>
                )}
              </div>
            </>
          )
        }
      />
    </div>
  );
}
