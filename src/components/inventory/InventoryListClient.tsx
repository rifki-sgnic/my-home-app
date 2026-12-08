"use client";

import { useState, useMemo } from "react";
import { Search, X, Layers } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { InventoryCard } from "@/components/inventory/InventoryCard";
import type { InventoryItem, StockStatus } from "@/types/database";
import { cn } from "@/lib/utils";

const STATUS_ORDER: Record<StockStatus, number> = {
  habis: 0,
  menipis: 1,
  aman: 2,
};

export function InventoryListClient({ items }: { items: InventoryItem[] }) {
  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<StockStatus | "all">("all");
  const [selectedLocation, setSelectedLocation] = useState<string>("all");

  // Summary counts
  const counts = useMemo(() => {
    return items.reduce(
      (acc, item) => {
        acc.total += 1;
        acc[item.status] += 1;
        return acc;
      },
      { total: 0, habis: 0, menipis: 0, aman: 0 },
    );
  }, [items]);

  // Unique locations list
  const locations = useMemo(() => {
    const locSet = new Set<string>();
    items.forEach((item) => {
      if (item.location) locSet.add(item.location);
    });
    return Array.from(locSet);
  }, [items]);

  // Filtered & sorted items
  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();

    return items
      .filter((item) => {
        if (selectedStatus !== "all" && item.status !== selectedStatus) {
          return false;
        }
        if (selectedLocation !== "all" && item.location !== selectedLocation) {
          return false;
        }
        if (query) {
          const matchName = item.name.toLowerCase().includes(query);
          const matchLocation = item.location?.toLowerCase().includes(query);
          const matchStore = item.default_store?.toLowerCase().includes(query);
          return matchName || matchLocation || matchStore;
        }
        return true;
      })
      .sort((a, b) => STATUS_ORDER[a.status] - STATUS_ORDER[b.status]);
  }, [items, search, selectedStatus, selectedLocation]);

  function handleResetFilters() {
    setSearch("");
    setSelectedStatus("all");
    setSelectedLocation("all");
  }

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border-2 border-black bg-white p-8 text-center shadow-[4px_4px_0px_0px_#000]">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-black bg-yellow-300 text-black shadow-[2px_2px_0px_#000]">
          <Layers className="h-7 w-7" />
        </div>
        <p className="mt-3 text-base font-black text-black">
          Belum ada stok barang tercatat.
        </p>
        <p className="mt-1 text-xs font-medium text-neutral-600">
          Klik tombol &quot;Tambah&quot; di kanan atas untuk mulai mencatat stok rumah.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* 1. Neobrutalist Status Metric Blocks */}
      <div className="grid grid-cols-4 gap-2">
        <button
          type="button"
          onClick={() => setSelectedStatus("all")}
          className={cn(
            "flex flex-col items-center justify-center rounded-xl border-2 border-black p-2 transition-all text-center",
            selectedStatus === "all"
              ? "bg-yellow-300 text-black translate-x-[1.5px] translate-y-[1.5px] shadow-none ring-2 ring-black font-black"
              : "bg-white text-black shadow-[2.5px_2.5px_0px_0px_#000] hover:bg-neutral-50 active:translate-x-[1.5px] active:translate-y-[1.5px] active:shadow-none font-bold",
          )}
        >
          <span className="text-base font-black leading-none">{counts.total}</span>
          <span className="mt-1 text-[11px] font-black uppercase tracking-wider leading-none">Semua</span>
        </button>

        <button
          type="button"
          onClick={() =>
            setSelectedStatus((prev) => (prev === "habis" ? "all" : "habis"))
          }
          className={cn(
            "flex flex-col items-center justify-center rounded-xl border-2 border-black p-2 transition-all text-center",
            selectedStatus === "habis"
              ? "bg-rose-300 text-rose-950 translate-x-[1.5px] translate-y-[1.5px] shadow-none ring-2 ring-black font-black"
              : "bg-rose-200 text-rose-950 shadow-[2.5px_2.5px_0px_0px_#000] hover:bg-rose-300 active:translate-x-[1.5px] active:translate-y-[1.5px] active:shadow-none font-bold",
          )}
        >
          <span className="text-base font-black leading-none">{counts.habis}</span>
          <span className="mt-1 text-[11px] font-black uppercase tracking-wider leading-none">Habis</span>
        </button>

        <button
          type="button"
          onClick={() =>
            setSelectedStatus((prev) => (prev === "menipis" ? "all" : "menipis"))
          }
          className={cn(
            "flex flex-col items-center justify-center rounded-xl border-2 border-black p-2 transition-all text-center",
            selectedStatus === "menipis"
              ? "bg-amber-300 text-amber-950 translate-x-[1.5px] translate-y-[1.5px] shadow-none ring-2 ring-black font-black"
              : "bg-amber-200 text-amber-950 shadow-[2.5px_2.5px_0px_0px_#000] hover:bg-amber-300 active:translate-x-[1.5px] active:translate-y-[1.5px] active:shadow-none font-bold",
          )}
        >
          <span className="text-base font-black leading-none">{counts.menipis}</span>
          <span className="mt-1 text-[11px] font-black uppercase tracking-wider leading-none">Menipis</span>
        </button>

        <button
          type="button"
          onClick={() =>
            setSelectedStatus((prev) => (prev === "aman" ? "all" : "aman"))
          }
          className={cn(
            "flex flex-col items-center justify-center rounded-xl border-2 border-black p-2 transition-all text-center",
            selectedStatus === "aman"
              ? "bg-emerald-300 text-emerald-950 translate-x-[1.5px] translate-y-[1.5px] shadow-none ring-2 ring-black font-black"
              : "bg-emerald-200 text-emerald-950 shadow-[2.5px_2.5px_0px_0px_#000] hover:bg-emerald-300 active:translate-x-[1.5px] active:translate-y-[1.5px] active:shadow-none font-bold",
          )}
        >
          <span className="text-base font-black leading-none">{counts.aman}</span>
          <span className="mt-1 text-[11px] font-black uppercase tracking-wider leading-none">Aman</span>
        </button>
      </div>

      {/* 2. Neobrutalist Search & Location Chips */}
      <div className="space-y-2.5">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-black font-bold" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama barang atau lokasi..."
            className="h-10 pl-9 pr-8 rounded-xl border-2 border-black bg-white shadow-[2px_2px_0px_0px_#000] text-sm font-semibold placeholder:text-neutral-500 focus:shadow-[3px_3px_0px_0px_#000]"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Bersihkan pencarian"
              className="absolute right-1 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-lg text-neutral-600 hover:text-black font-bold cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {locations.length > 1 && (
          <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs no-scrollbar">
            <button
              type="button"
              onClick={() => setSelectedLocation("all")}
              className={cn(
                "shrink-0 min-h-[44px] rounded-xl border-2 border-black px-3.5 py-2 text-xs font-black transition-all cursor-pointer",
                selectedLocation === "all"
                  ? "bg-black text-white shadow-none translate-x-[1px] translate-y-[1px]"
                  : "bg-white text-black shadow-[2px_2px_0px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none hover:bg-neutral-50",
              )}
            >
              Semua Lokasi
            </button>
            {locations.map((loc) => (
              <button
                key={loc}
                type="button"
                onClick={() =>
                  setSelectedLocation((prev) => (prev === loc ? "all" : loc))
                }
                className={cn(
                  "shrink-0 min-h-[44px] rounded-xl border-2 border-black px-3.5 py-2 text-xs font-black transition-all cursor-pointer",
                  selectedLocation === loc
                    ? "bg-black text-white shadow-none translate-x-[1px] translate-y-[1px]"
                    : "bg-white text-black shadow-[2px_2px_0px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none hover:bg-neutral-50",
                )}
              >
                {loc}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 3. Items List or Empty Filter Match */}
      {filteredItems.length === 0 ? (
        <div className="rounded-2xl border-2 border-black bg-white p-6 text-center shadow-[3px_3px_0px_0px_#000]">
          <p className="text-xs font-bold text-neutral-700">
            Tidak ada barang yang cocok dengan filter atau pencarian ini.
          </p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleResetFilters}
            className="mt-3 text-xs"
          >
            Reset Filter
          </Button>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredItems.map((item) => (
            <InventoryCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
