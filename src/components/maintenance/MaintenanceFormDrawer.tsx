"use client";

import { addMaintenanceTask, updateMaintenanceTask } from "@/actions/maintenance";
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
  MAINTENANCE_INTERVALS,
  NEOBRUTAL_INPUT,
  NEOBRUTAL_LABEL,
  NEOBRUTAL_SELECT_CONTENT,
  NEOBRUTAL_SELECT_TRIGGER,
} from "@/lib/constants";
import type { MaintenanceTask } from "@/types/database";
import { Pencil, Plus } from "lucide-react";
import { useState, useTransition } from "react";
import { toast } from "sonner";

interface MaintenanceFormDrawerProps {
  task?: MaintenanceTask;
  trigger?: React.ReactElement;
}

/**
 * Drawer terpadu untuk menambah atau mengedit jadwal perawatan rumah.
 */
export function MaintenanceFormDrawer({
  task,
  trigger,
}: MaintenanceFormDrawerProps = {}) {
  const isEdit = Boolean(task);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(formData: FormData) {
    const title = (formData.get("title") as string)?.trim();
    setError(null);
    startTransition(async () => {
      const res = task
        ? await updateMaintenanceTask(task.id, formData)
        : await addMaintenanceTask(formData);

      if (res?.error) {
        setError(res.error);
        toast.error(res.error);
      } else {
        toast.success(
          isEdit
            ? `Jadwal "${title || task?.title}" berhasil diperbarui!`
            : `Jadwal "${title || "Perawatan"}" berhasil disimpan!`,
        );
        setOpen(false);
      }
    });
  }

  const defaultTrigger = task ? (
    <button
      type="button"
      title={`Edit ${task.title}`}
      aria-label={`Edit jadwal ${task.title}`}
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

  const idPrefix = task ? `edit-maint-${task.id}` : "add-maint";

  return (
    <FormDrawer
      open={open}
      onOpenChange={setOpen}
      trigger={trigger || defaultTrigger}
      title={isEdit ? "Edit Jadwal Rawat" : "Tambah Jadwal Rawat"}
      description={
        isEdit
          ? "Perbarui nama perawatan, lokasi/catatan, siklus, atau jadwal berikutnya."
          : "Atur siklus perawatan rutin biar nggak kelupaan."
      }
      onSubmit={handleSubmit}
      submitLabel={isEdit ? "Simpan Perubahan" : "Simpan Jadwal"}
      isPending={isPending}
      error={error}
    >
      <div className="space-y-1.5">
        <Label htmlFor={`${idPrefix}-title`} className={NEOBRUTAL_LABEL}>
          Nama Perawatan *
        </Label>
        <Input
          id={`${idPrefix}-title`}
          name="title"
          defaultValue={task?.title ?? ""}
          placeholder="Contoh: Servis Cuci AC"
          required
          className={NEOBRUTAL_INPUT}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor={`${idPrefix}-notes`} className={NEOBRUTAL_LABEL}>
          Lokasi / Catatan
        </Label>
        <Input
          id={`${idPrefix}-notes`}
          name="notes"
          defaultValue={task?.notes ?? ""}
          placeholder="Contoh: Kamar Utama & Ruang Tamu"
          className={NEOBRUTAL_INPUT}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label className={NEOBRUTAL_LABEL}>Siklus Rutin</Label>
          <Select
            name="interval_days"
            defaultValue={String(task?.interval_days || 90)}
          >
            <SelectTrigger className={NEOBRUTAL_SELECT_TRIGGER}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent className={NEOBRUTAL_SELECT_CONTENT}>
              {MAINTENANCE_INTERVALS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor={`${idPrefix}-due`} className={NEOBRUTAL_LABEL}>
            Jadwal Berikutnya
          </Label>
          <Input
            id={`${idPrefix}-due`}
            name="next_due_at"
            type="date"
            defaultValue={task?.next_due_at ?? ""}
            className="rounded-xl border-2 border-black bg-white text-black shadow-[2px_2px_0px_0px_#000] font-bold"
          />
        </div>
      </div>
    </FormDrawer>
  );
}
