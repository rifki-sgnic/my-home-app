"use client";

import { deletePriceHistory, restorePriceHistory } from "@/actions/finance";
import { DeleteConfirmDrawer } from "@/components/shared/DeleteConfirmDrawer";
import { EmptyStateCard } from "@/components/shared/EmptyStateCard";
import { Input } from "@/components/ui/input";
import { formatRupiah, getCurrentMonthKey } from "@/lib/format";
import type { PriceHistoryItem } from "@/types/database";
import { Receipt, Search, TrendingDown, X } from "lucide-react";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { ExpenseItemRow } from "./ExpenseItemRow";
import { FinanceSummaryCard } from "./FinanceSummaryCard";

export function FinanceClient({ items }: { items: PriceHistoryItem[] }) {
  const [search, setSearch] = useState("");
  const [itemToDelete, setItemToDelete] = useState<PriceHistoryItem | null>(
    null,
  );
  const [isDeleting, startDeleteTransition] = useTransition();

  const now = new Date();
  const currentMonthPrefix = getCurrentMonthKey(now);
  const monthName = now.toLocaleString("id-ID", {
    month: "long",
    year: "numeric",
  });

  const thisMonthItems = items.filter((i) =>
    i.purchased_at.startsWith(currentMonthPrefix),
  );
  const monthlyTotal = thisMonthItems.reduce((sum, i) => sum + i.price, 0);

  const storeTotals = thisMonthItems.reduce<Record<string, number>>(
    (acc, item) => {
      const store = item.store || "Lainnya";
      acc[store] = (acc[store] || 0) + item.price;
      return acc;
    },
    {},
  );

  const sortedStores = Object.entries(storeTotals).sort((a, b) => b[1] - a[1]);

  const query = search.toLowerCase().trim();
  const filteredItems = items.filter((item) =>
    item.item_name.toLowerCase().includes(query),
  );

  const lowestPrice =
    query && filteredItems.length > 0
      ? Math.min(...filteredItems.map((i) => i.price))
      : null;

  function handleConfirmDelete() {
    if (!itemToDelete) return;
    const targetItem = itemToDelete;

    startDeleteTransition(async () => {
      const res = await deletePriceHistory(targetItem.id);
      if (res?.error) {
        toast.error("Gagal menghapus: " + res.error);
        return;
      }

      setItemToDelete(null);

      toast(`"${targetItem.item_name}" dihapus`, {
        description: `${formatRupiah(targetItem.price)} • ${targetItem.store || "Lainnya"}`,
        action: {
          label: "Urungkan",
          onClick: async () => {
            const restoreRes = await restorePriceHistory(targetItem);
            if (restoreRes?.error) {
              toast.error("Gagal memulihkan: " + restoreRes.error);
            } else {
              toast.success(`"${targetItem.item_name}" berhasil dipulihkan!`);
            }
          },
        },
      });
    });
  }

  return (
    <div className="space-y-4">
      <FinanceSummaryCard
        monthName={monthName}
        transactionCount={thisMonthItems.length}
        monthlyTotal={monthlyTotal}
        sortedStores={sortedStores}
      />

      {/* Search Bar Price Tracker */}
      <div className="relative">
        <Search
          className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-black pointer-events-none"
          strokeWidth={2.5}
        />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari nama barang untuk cek riwayat harga..."
          className="pl-10 pr-9 border-2 border-black rounded-xl bg-white font-bold shadow-[2.5px_2.5px_0px_#000] focus-visible:ring-0 focus-visible:shadow-[3.5px_3.5px_0px_#000]"
        />
        {search && (
          <button
            type="button"
            onClick={() => setSearch("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 flex h-5 w-5 items-center justify-center rounded-md border border-black bg-neutral-100 hover:bg-neutral-200 text-black cursor-pointer active:translate-y-[1px]"
            aria-label="Bersihkan pencarian"
          >
            <X className="h-3 w-3" strokeWidth={2.5} />
          </button>
        )}
      </div>

      {lowestPrice !== null && (
        <div className="flex items-center justify-between gap-2 rounded-xl border-2 border-black bg-cyan-200 px-3.5 py-2.5 text-xs font-black text-black shadow-[2.5px_2.5px_0px_#000] animate-in fade-in duration-150">
          <div className="flex items-center gap-2">
            <TrendingDown className="h-4 w-4 shrink-0" strokeWidth={2.5} />
            <span>Harga Termurah Tercatat:</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="rounded-md border-2 border-black bg-white px-2 py-0.5 shadow-[1px_1px_0px_#000] font-black">
              {formatRupiah(lowestPrice)}
            </span>
            <span className="text-[11px] font-bold text-neutral-800">
              ({filteredItems.length} data)
            </span>
          </div>
        </div>
      )}

      {filteredItems.length === 0 ? (
        items.length === 0 ? (
          <EmptyStateCard
            icon={Receipt}
            iconBgClassName="bg-yellow-300"
            title="Belum ada riwayat pengeluaran."
            description='Belanjaan yang diselesaikan otomatis tercatat di sini, atau klik tombol "Catat" di kanan atas.'
          />
        ) : (
          <EmptyStateCard
            icon={Search}
            iconBgClassName="bg-yellow-300"
            title={`Tidak ada data untuk "${search}"`}
            description="Coba cari dengan kata kunci lain atau bersihkan pencarian."
            action={
              <button
                type="button"
                onClick={() => setSearch("")}
                className="min-h-[44px] px-4 py-2 text-xs font-black rounded-xl border-2 border-black bg-neutral-100 hover:bg-neutral-200 text-black shadow-[2px_2px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none cursor-pointer transition-all"
              >
                Reset Pencarian
              </button>
            }
          />
        )
      ) : (
        <div className="space-y-2.5">
          {filteredItems.map((item) => (
            <ExpenseItemRow
              key={item.id}
              item={item}
              onDeleteClick={(selected) => setItemToDelete(selected)}
            />
          ))}
        </div>
      )}

      <DeleteConfirmDrawer
        open={!!itemToDelete}
        onOpenChange={(open) => {
          if (!open) setItemToDelete(null);
        }}
        title="Hapus Catatan Pengeluaran?"
        description="Catatan ini akan dihapus dari riwayat keuangan Anda."
        confirmLabel="Ya, Hapus Catatan"
        isDeleting={isDeleting}
        onConfirm={handleConfirmDelete}
        preview={
          itemToDelete && (
            <>
              <p className="text-sm font-black text-black truncate">
                {itemToDelete.item_name}
              </p>
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-neutral-700">
                <span className="rounded-md border border-black bg-amber-300 px-2 py-0.5 text-black font-black shadow-[1px_1px_0px_#000]">
                  {formatRupiah(itemToDelete.price)}
                </span>
                <span>•</span>
                <span className="font-bold text-black">
                  {itemToDelete.store || "Lainnya"}
                </span>
                <span>•</span>
                <span>{itemToDelete.purchased_at}</span>
              </div>
            </>
          )
        }
      />
    </div>
  );
}
