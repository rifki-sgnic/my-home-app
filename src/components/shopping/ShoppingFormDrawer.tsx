"use client";

import { addShoppingItem, updateShoppingItem } from "@/actions/shopping";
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
  NEOBRUTAL_INPUT,
  NEOBRUTAL_LABEL,
  NEOBRUTAL_SELECT_CONTENT,
  NEOBRUTAL_SELECT_TRIGGER,
  SHOPPING_STORE_OPTIONS,
  UNIT_OPTIONS,
} from "@/lib/constants";
import { parseQuantityNote } from "@/lib/stock";
import type { ShoppingItem } from "@/types/database";
import { Pencil, Plus } from "lucide-react";
import { useState, useTransition } from "react";
import { toast } from "sonner";

interface ShoppingFormDrawerProps {
  item?: ShoppingItem;
  trigger?: React.ReactElement;
}

/**
 * Drawer terpadu untuk menambah atau mengedit item daftar belanja.
 */
export function ShoppingFormDrawer({
  item,
  trigger,
}: ShoppingFormDrawerProps = {}) {
  const isEdit = Boolean(item);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(formData: FormData) {
    const name = (formData.get("name") as string)?.trim();
    setError(null);
    startTransition(async () => {
      const res = item
        ? await updateShoppingItem(item.id, formData)
        : await addShoppingItem(formData);

      if (res?.error) {
        setError(res.error);
        toast.error(res.error);
      } else {
        toast.success(
          isEdit
            ? `"${name || item?.name}" berhasil diperbarui!`
            : `"${name || "Barang"}" masuk daftar belanja!`,
        );
        setOpen(false);
      }
    });
  }

  const defaultTrigger = item ? (
    <button
      type="button"
      title={`Edit ${item.name}`}
      aria-label={`Edit ${item.name}`}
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
      Tambah
    </Button>
  );

  const idPrefix = item ? `edit-shop-${item.id}` : "add-shop";
  const fallbackQty = parseQuantityNote(item?.quantity_note);
  const initialQty = item?.quantity ?? fallbackQty.quantity;
  const initialUnit = item?.unit || fallbackQty.unit;

  return (
    <FormDrawer
      open={open}
      onOpenChange={setOpen}
      trigger={trigger || defaultTrigger}
      title={isEdit ? "Edit Item Belanja" : "Tambah Daftar Belanja"}
      description={
        isEdit
          ? "Perbarui nama barang, toko, jumlah, atau estimasi harga."
          : "Tambahkan kebutuhan belanjaan di luar stok rutin."
      }
      onSubmit={handleSubmit}
      submitLabel={isEdit ? "Simpan Perubahan" : "Masuk Daftar Belanja"}
      isPending={isPending}
      error={error}
    >
      <div className="space-y-1.5">
        <Label htmlFor={`${idPrefix}-name`} className={NEOBRUTAL_LABEL}>
          Nama Barang *
        </Label>
        <Input
          id={`${idPrefix}-name`}
          name="name"
          defaultValue={item?.name ?? ""}
          placeholder="Contoh: Telur Ayam 1 kg"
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
            {SHOPPING_STORE_OPTIONS.map((store) => (
              <SelectItem key={store} value={store}>
                {store}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label htmlFor={`${idPrefix}-qty`} className={NEOBRUTAL_LABEL}>
            Jumlah
          </Label>
          <Input
            id={`${idPrefix}-qty`}
            name="quantity"
            type="number"
            inputMode="numeric"
            min={1}
            defaultValue={initialQty}
            className={NEOBRUTAL_INPUT}
          />
        </div>

        <div className="space-y-1.5">
          <Label className={NEOBRUTAL_LABEL}>Satuan</Label>
          <Select name="unit" defaultValue={initialUnit}>
            <SelectTrigger className={NEOBRUTAL_SELECT_TRIGGER}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent className={NEOBRUTAL_SELECT_CONTENT}>
              {UNIT_OPTIONS.map((unit) => (
                <SelectItem key={unit} value={unit}>
                  {unit}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor={`${idPrefix}-price`} className={NEOBRUTAL_LABEL}>
          Total Estimasi Harga (Rp)
        </Label>
        <Input
          id={`${idPrefix}-price`}
          name="estimated_price"
          type="number"
          inputMode="numeric"
          defaultValue={item ? item.estimated_price || 0 : undefined}
          placeholder="0"
          className={NEOBRUTAL_INPUT}
        />
      </div>
    </FormDrawer>
  );
}
