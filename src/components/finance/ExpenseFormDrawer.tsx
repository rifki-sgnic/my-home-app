"use client";

import { addManualExpense, updatePriceHistory } from "@/actions/finance";
import { FormDrawer } from "@/components/shared/FormDrawer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  EXPENSE_STORE_OPTIONS,
  NEOBRUTAL_INPUT,
  NEOBRUTAL_LABEL,
  NEOBRUTAL_SELECT_CONTENT,
  NEOBRUTAL_SELECT_TRIGGER,
} from "@/lib/constants";
import type { PriceHistoryItem } from "@/types/database";
import { Pencil, Plus } from "lucide-react";
import { useState, useTransition } from "react";
import { toast } from "sonner";

interface ExpenseFormDrawerProps {
  item?: PriceHistoryItem;
  trigger?: React.ReactElement;
}

/**
 * Drawer terpadu untuk mencatat atau mengedit riwayat pengeluaran.
 */
export function ExpenseFormDrawer({
  item,
  trigger,
}: ExpenseFormDrawerProps = {}) {
  const isEdit = Boolean(item);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [purchasedAt, setPurchasedAt] = useState(item?.purchased_at ?? "");
  const [isPending, startTransition] = useTransition();

  function handleOpenChange(nextOpen: boolean) {
    if (nextOpen && !purchasedAt) {
      setPurchasedAt(new Date().toISOString().split("T")[0]);
    }
    setOpen(nextOpen);
  }

  function handleSubmit(formData: FormData) {
    setError(null);
    const itemName =
      (formData.get("item_name") as string)?.trim() || item?.item_name || "Item";
    startTransition(async () => {
      const res = item
        ? await updatePriceHistory(item.id, formData)
        : await addManualExpense(formData);

      if (res?.error) {
        setError(res.error);
        toast.error("Gagal menyimpan pengeluaran: " + res.error);
      } else {
        toast.success(
          isEdit
            ? `Pengeluaran "${itemName}" berhasil diperbarui!`
            : `Pengeluaran "${itemName}" berhasil dicatat!`,
        );
        setOpen(false);
      }
    });
  }

  const defaultTrigger = item ? (
    <button
      type="button"
      title={`Edit ${item.item_name}`}
      aria-label={`Edit ${item.item_name}`}
      className="cursor-pointer flex min-h-[44px] min-w-[44px] h-11 w-11 items-center justify-center rounded-xl border-2 border-black bg-white text-black shadow-[2px_2px_0px_0px_#000] hover:bg-yellow-200 active:translate-x-[1.5px] active:translate-y-[1.5px] active:shadow-none transition-all shrink-0"
    >
      <Pencil className="h-4 w-4 text-black" strokeWidth={2.5} />
    </button>
  ) : (
    <Button
      size="sm"
      className="gap-1 bg-yellow-300 hover:bg-yellow-400 text-black border-2 border-black shadow-[2.5px_2.5px_0px_0px_#000] active:translate-x-[1.5px] active:translate-y-[1.5px] active:shadow-none font-black rounded-xl cursor-pointer"
    >
      <Plus className="h-4 w-4" strokeWidth={3} />
      Catat
    </Button>
  );

  const idPrefix = item ? `edit-exp-${item.id}` : "add-exp";

  return (
    <FormDrawer
      open={open}
      onOpenChange={handleOpenChange}
      trigger={trigger || defaultTrigger}
      title={isEdit ? "Edit Pengeluaran" : "Catat Pengeluaran"}
      description={
        isEdit
          ? "Perbarui nama barang, nominal, toko, atau tanggal pembelian."
          : "Catat belanjaan manual di luar daftar belanja rutin."
      }
      onSubmit={handleSubmit}
      submitLabel={isEdit ? "Simpan Perubahan" : "Simpan Pengeluaran"}
      isPending={isPending}
      error={error}
    >
      <div className="space-y-1.5">
        <Label htmlFor={`${idPrefix}-name`} className={NEOBRUTAL_LABEL}>
          Nama Barang / Pengeluaran *
        </Label>
        <Input
          id={`${idPrefix}-name`}
          name="item_name"
          defaultValue={item?.item_name ?? ""}
          placeholder="Contoh: Isi Ulang Galon Aqua"
          required
          className={NEOBRUTAL_INPUT}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label htmlFor={`${idPrefix}-price`} className={NEOBRUTAL_LABEL}>
            Harga (Rp) *
          </Label>
          <Input
            id={`${idPrefix}-price`}
            name="price"
            type="number"
            inputMode="numeric"
            defaultValue={item?.price}
            placeholder="22000"
            required
            className={NEOBRUTAL_INPUT}
          />
        </div>

        <div className="space-y-1.5">
          <Label className={NEOBRUTAL_LABEL}>Toko</Label>
          <Select name="store" defaultValue={item?.store || "Supermarket"}>
            <SelectTrigger className={NEOBRUTAL_SELECT_TRIGGER}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent className={NEOBRUTAL_SELECT_CONTENT}>
              {EXPENSE_STORE_OPTIONS.map((store) => (
                <SelectItem key={store} value={store}>
                  {store}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor={`${idPrefix}-date`} className={NEOBRUTAL_LABEL}>
          Tanggal Beli
        </Label>
        <Input
          id={`${idPrefix}-date`}
          name="purchased_at"
          type="date"
          value={purchasedAt}
          onChange={(e) => setPurchasedAt(e.target.value)}
          className="rounded-xl border-2 border-black bg-white text-black shadow-[2px_2px_0px_0px_#000] font-bold"
        />
      </div>
    </FormDrawer>
  );
}
