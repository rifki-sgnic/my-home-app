"use client";

import { addInventoryItem, updateInventoryItem } from "@/actions/inventory";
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
  INVENTORY_LOCATIONS,
  NEOBRUTAL_INPUT,
  NEOBRUTAL_LABEL,
  NEOBRUTAL_SELECT_CONTENT,
  NEOBRUTAL_SELECT_TRIGGER,
  STORE_OPTIONS,
  UNIT_OPTIONS,
} from "@/lib/constants";
import type { InventoryItem } from "@/types/database";
import { Pencil, Plus } from "lucide-react";
import { useState, useTransition } from "react";
import { toast } from "sonner";

interface InventoryFormDrawerProps {
  item?: InventoryItem;
  trigger?: React.ReactElement;
}

/**
 * Drawer terpadu untuk menambah atau mengedit barang inventaris rumah.
 */
export function InventoryFormDrawer({
  item,
  trigger,
}: InventoryFormDrawerProps = {}) {
  const isEdit = Boolean(item);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(formData: FormData) {
    const name = (formData.get("name") as string)?.trim();
    setError(null);
    startTransition(async () => {
      const res = item
        ? await updateInventoryItem(item.id, formData)
        : await addInventoryItem(formData);

      if (res?.error) {
        setError(res.error);
        toast.error(res.error);
      } else {
        toast.success(
          isEdit
            ? `Stok "${name || item?.name}" berhasil diperbarui!`
            : `Stok "${name || "Barang"}" berhasil ditambahkan!`,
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

  const idPrefix = item ? `edit-inv-${item.id}` : "add-inv";

  return (
    <FormDrawer
      open={open}
      onOpenChange={setOpen}
      trigger={trigger || defaultTrigger}
      title={isEdit ? "Edit Stok Barang" : "Tambah Stok Barang"}
      description={
        isEdit
          ? "Perbarui detail lokasi, toko, harga, atau tanggal kadaluarsa."
          : "Catat barang baru biar gampang dipantau statusnya."
      }
      onSubmit={handleSubmit}
      submitLabel={isEdit ? "Simpan Perubahan" : "Simpan Barang"}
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
          placeholder="Contoh: Beras Pandan Wangi"
          required
          className={NEOBRUTAL_INPUT}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label className={NEOBRUTAL_LABEL}>Lokasi</Label>
          <Select name="location" defaultValue={item?.location || "Dapur"}>
            <SelectTrigger className={NEOBRUTAL_SELECT_TRIGGER}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent className={NEOBRUTAL_SELECT_CONTENT}>
              {INVENTORY_LOCATIONS.map((loc) => (
                <SelectItem key={loc} value={loc}>
                  {loc}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label className={NEOBRUTAL_LABEL}>Toko Biasa</Label>
          <Select
            name="default_store"
            defaultValue={item?.default_store || "Supermarket"}
          >
            <SelectTrigger className={NEOBRUTAL_SELECT_TRIGGER}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent className={NEOBRUTAL_SELECT_CONTENT}>
              {STORE_OPTIONS.map((store) => (
                <SelectItem key={store} value={store}>
                  {store}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        <div className="space-y-1.5">
          <Label htmlFor={`${idPrefix}-qty`} className={NEOBRUTAL_LABEL}>
            Jumlah
          </Label>
          <Input
            id={`${idPrefix}-qty`}
            name="quantity"
            type="number"
            inputMode="numeric"
            min={0}
            defaultValue={item ? (item.quantity ?? 1) : 1}
            className={NEOBRUTAL_INPUT}
          />
        </div>

        <div className="space-y-1.5">
          <Label className={NEOBRUTAL_LABEL}>Satuan</Label>
          <Select name="unit" defaultValue={item?.unit || "pcs"}>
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

        <div className="space-y-1.5">
          <Label htmlFor={`${idPrefix}-min-qty`} className={NEOBRUTAL_LABEL}>
            Batas Min.
          </Label>
          <Input
            id={`${idPrefix}-min-qty`}
            name="min_quantity"
            type="number"
            inputMode="numeric"
            min={0}
            defaultValue={item ? (item.min_quantity ?? 1) : 1}
            className={NEOBRUTAL_INPUT}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label htmlFor={`${idPrefix}-price`} className={NEOBRUTAL_LABEL}>
            Harga Satuan (Rp)
          </Label>
          <Input
            id={`${idPrefix}-price`}
            name="last_price"
            type="number"
            inputMode="numeric"
            defaultValue={item ? item.last_price || 0 : undefined}
            placeholder="0"
            className={NEOBRUTAL_INPUT}
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor={`${idPrefix}-expiry`} className={NEOBRUTAL_LABEL}>
            Expired (Opsional)
          </Label>
          <Input
            id={`${idPrefix}-expiry`}
            name="expiry_date"
            type="date"
            defaultValue={item?.expiry_date ?? ""}
            className="rounded-xl border-2 border-black bg-white text-black shadow-[2px_2px_0px_0px_#000] font-bold"
          />
        </div>
      </div>
    </FormDrawer>
  );
}
