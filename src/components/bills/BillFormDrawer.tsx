"use client";

import { addMonthlyBill, updateMonthlyBill } from "@/actions/bills";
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
  BILL_CATEGORIES,
  NEOBRUTAL_INPUT,
  NEOBRUTAL_LABEL,
  NEOBRUTAL_SELECT_CONTENT,
  NEOBRUTAL_SELECT_TRIGGER,
} from "@/lib/constants";
import type { MonthlyBill } from "@/types/database";
import { Pencil, Plus } from "lucide-react";
import { useState, useTransition } from "react";
import { toast } from "sonner";

interface BillFormDrawerProps {
  bill?: MonthlyBill;
  trigger?: React.ReactElement;
}

/**
 * Drawer terpadu untuk menambah atau mengedit tagihan rutin bulanan.
 */
export function BillFormDrawer({ bill, trigger }: BillFormDrawerProps = {}) {
  const isEdit = Boolean(bill);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(formData: FormData) {
    const name = (formData.get("name") as string)?.trim();
    setError(null);
    startTransition(async () => {
      const res = bill
        ? await updateMonthlyBill(bill.id, formData)
        : await addMonthlyBill(formData);

      if (res?.error) {
        setError(res.error);
        toast.error(res.error);
      } else {
        toast.success(
          isEdit
            ? `Tagihan "${name || bill?.name}" berhasil diperbarui!`
            : `Tagihan "${name || "Rutin"}" berhasil ditambahkan!`,
        );
        setOpen(false);
      }
    });
  }

  const defaultTrigger = bill ? (
    <button
      type="button"
      title={`Edit ${bill.name}`}
      aria-label={`Edit tagihan ${bill.name}`}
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

  const idPrefix = bill ? `edit-bill-${bill.id}` : "add-bill";

  return (
    <FormDrawer
      open={open}
      onOpenChange={setOpen}
      trigger={trigger || defaultTrigger}
      title={isEdit ? "Edit Tagihan Rutin" : "Tambah Tagihan Rutin"}
      description={
        isEdit
          ? "Perbarui nama, nominal, atau tanggal jatuh tempo tagihan."
          : "Status bayar otomatis reset setiap tanggal 1 bulan baru."
      }
      onSubmit={handleSubmit}
      submitLabel={isEdit ? "Simpan Perubahan" : "Simpan Tagihan"}
      isPending={isPending}
      error={error}
    >
      <div className="space-y-1.5">
        <Label htmlFor={`${idPrefix}-name`} className={NEOBRUTAL_LABEL}>
          Nama Tagihan *
        </Label>
        <Input
          id={`${idPrefix}-name`}
          name="name"
          defaultValue={bill?.name ?? ""}
          placeholder="Contoh: WiFi Rumah / Listrik / IPL"
          required
          className={NEOBRUTAL_INPUT}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label htmlFor={`${idPrefix}-amount`} className={NEOBRUTAL_LABEL}>
            Nominal (Rp)
          </Label>
          <Input
            id={`${idPrefix}-amount`}
            name="amount"
            type="number"
            inputMode="numeric"
            defaultValue={bill?.amount}
            placeholder="350000"
            className={NEOBRUTAL_INPUT}
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor={`${idPrefix}-due`} className={NEOBRUTAL_LABEL}>
            Jatuh Tempo (Tgl)
          </Label>
          <Input
            id={`${idPrefix}-due`}
            name="due_day"
            type="number"
            min={1}
            max={31}
            defaultValue={bill?.due_day ?? 20}
            className="rounded-xl border-2 border-black bg-white text-black shadow-[2px_2px_0px_0px_#000] font-bold"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label className={NEOBRUTAL_LABEL}>Kategori</Label>
        <Select name="category" defaultValue={bill?.category || "Utilitas"}>
          <SelectTrigger className={NEOBRUTAL_SELECT_TRIGGER}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent className={NEOBRUTAL_SELECT_CONTENT}>
            {BILL_CATEGORIES.map((cat) => (
              <SelectItem key={cat.value} value={cat.value}>
                {cat.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </FormDrawer>
  );
}
