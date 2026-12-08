"use client";

import {
  deleteMaintenanceTask,
  markMaintenanceDone,
  restoreMaintenanceTask,
} from "@/actions/maintenance";
import { DeleteConfirmDrawer } from "@/components/shared/DeleteConfirmDrawer";
import { Card, CardContent } from "@/components/ui/card";
import { formatShortDateID, parseLocalDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { MaintenanceTask } from "@/types/database";
import {
  AlertTriangle,
  Calendar,
  Check,
  Repeat,
  ShieldCheck,
  StickyNote,
  Trash2,
  Wrench,
} from "lucide-react";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { MaintenanceFormDrawer } from "./MaintenanceFormDrawer";

function getStatusInfo(nextDueAt: string) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = parseLocalDate(nextDueAt);
  due.setHours(0, 0, 0, 0);

  const diffDays = Math.ceil(
    (due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24),
  );

  if (diffDays < 0) {
    return {
      label: `Telat ${Math.abs(diffDays)} hr`,
      badgeClass: "bg-rose-300 text-rose-950",
      iconBg: "bg-rose-200",
      Icon: AlertTriangle,
    };
  }
  if (diffDays <= 7) {
    return {
      label: diffDays === 0 ? "Hari Ini" : `${diffDays} hr lagi`,
      badgeClass: "bg-amber-200 text-amber-950",
      iconBg: "bg-cyan-200",
      Icon: Wrench,
    };
  }
  return {
    label: "Kondisi Aman",
    badgeClass: "bg-emerald-200 text-emerald-950",
    iconBg: "bg-emerald-200",
    Icon: ShieldCheck,
  };
}

function formatInterval(days: number) {
  if (days % 365 === 0) return `Tiap ${days / 365} tahun`;
  if (days % 30 === 0) return `Tiap ${days / 30} bulan`;
  return `Tiap ${days} hari`;
}

export function MaintenanceCard({ task }: { task: MaintenanceTask }) {
  const [isPending, startTransition] = useTransition();
  const [isDeleting, startDeleteTransition] = useTransition();
  const [deleteOpen, setDeleteOpen] = useState(false);
  const { label, badgeClass, iconBg, Icon } = getStatusInfo(task.next_due_at);

  function handleDone() {
    startTransition(async () => {
      const res = await markMaintenanceDone(task.id, task.interval_days);
      if (res?.error) {
        toast.error("Gagal memperbarui jadwal: " + res.error);
      } else {
        toast.success(`"${task.title}" selesai dirawat!`, {
          description: `Jadwal berikutnya direset (${formatInterval(task.interval_days)}).`,
        });
      }
    });
  }

  function handleConfirmDelete() {
    startDeleteTransition(async () => {
      const res = await deleteMaintenanceTask(task.id);
      if (res?.error) {
        toast.error("Gagal menghapus jadwal: " + res.error);
        return;
      }

      setDeleteOpen(false);
      toast(`"${task.title}" dihapus`, {
        description: "Jadwal perawatan dihapus dari daftar.",
        action: {
          label: "Urungkan",
          onClick: async () => {
            const restoreRes = await restoreMaintenanceTask(task);
            if (restoreRes?.error) {
              toast.error("Gagal memulihkan jadwal: " + restoreRes.error);
            } else {
              toast.success(`Jadwal "${task.title}" berhasil dipulihkan!`);
            }
          },
        },
      });
    });
  }

  return (
    <>
      <Card
        className={cn(
          "rounded-2xl border-2 border-black bg-white transition-all shadow-[3px_3px_0px_0px_#000] hover:shadow-[4px_4px_0px_0px_#000]",
          isPending && "opacity-60",
        )}
      >
        <CardContent className="p-3.5 space-y-3">
          {/* Baris Atas: Icon, Nama Perawatan & Chip Status */}
          <div className="flex items-start justify-between gap-2.5">
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <div
                className={cn(
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-black text-black shadow-[2px_2px_0px_#000]",
                  iconBg,
                )}
              >
                <Icon className="h-5 w-5" strokeWidth={2.5} />
              </div>
              <p className="text-sm sm:text-base font-black text-black leading-snug line-clamp-2">
                {task.title}
              </p>
            </div>

            <span
              className={cn(
                "shrink-0 rounded-lg border-2 border-black px-2 py-0.5 text-[11px] font-black uppercase tracking-wider shadow-[1.5px_1.5px_0px_#000]",
                badgeClass,
              )}
            >
              {label}
            </span>
          </div>

          {/* Baris Tengah: Chip Siklus, Jadwal & Catatan */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-lg border border-black/60 bg-cyan-100 px-2.5 py-1 text-xs font-bold text-cyan-950">
              <Repeat className="h-3.5 w-3.5 shrink-0 text-cyan-800" strokeWidth={2.5} />
              {formatInterval(task.interval_days)}
            </span>

            <span className="inline-flex items-center gap-1 rounded-lg border border-black/60 bg-neutral-100 px-2.5 py-1 text-xs font-bold text-black">
              <Calendar className="h-3.5 w-3.5 shrink-0 text-neutral-800" strokeWidth={2.5} />
              Jadwal {formatShortDateID(task.next_due_at)}
            </span>

            {task.notes && (
              <span className="inline-flex items-center gap-1 rounded-lg border border-black/60 bg-violet-100 px-2.5 py-1 text-xs font-bold text-violet-950">
                <StickyNote className="h-3.5 w-3.5 shrink-0 text-violet-800" strokeWidth={2.5} />
                {task.notes}
              </span>
            )}
          </div>

          {/* Baris Bawah: Tombol Aksi */}
          <div className="flex items-center justify-between gap-2 border-t-2 border-dashed border-neutral-200 pt-2.5">
            <button
              type="button"
              onClick={handleDone}
              disabled={isPending}
              aria-label={`Tandai selesai ${task.title}`}
              className="cursor-pointer flex-1 sm:flex-initial min-h-[44px] h-11 px-4 rounded-xl border-2 border-black bg-lime-300 hover:bg-lime-400 text-xs font-black text-black shadow-[2px_2px_0px_#000] active:translate-x-[1.5px] active:translate-y-[1.5px] active:shadow-none transition-all flex items-center justify-center gap-1.5"
            >
              <Check className="h-4 w-4" strokeWidth={3} />
              <span>Tandai Selesai</span>
            </button>

            <div className="flex items-center gap-1.5 shrink-0">
              <MaintenanceFormDrawer task={task} />

              <button
                type="button"
                onClick={() => setDeleteOpen(true)}
                disabled={isPending}
                title="Hapus jadwal"
                aria-label={`Hapus jadwal ${task.title}`}
                className="cursor-pointer flex min-h-[44px] min-w-[44px] h-11 w-11 items-center justify-center rounded-xl border-2 border-black bg-white hover:bg-rose-200 text-black shadow-[2px_2px_0px_#000] active:translate-x-[1.5px] active:translate-y-[1.5px] active:shadow-none transition-all shrink-0"
              >
                <Trash2 className="h-4 w-4 text-black" strokeWidth={2.5} />
              </button>
            </div>
          </div>
        </CardContent>
      </Card>

      <DeleteConfirmDrawer
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title="Hapus Jadwal Perawatan?"
        description="Jadwal ini akan dihapus dari daftar perawatan rumah Anda."
        confirmLabel="Ya, Hapus Jadwal"
        isDeleting={isDeleting}
        onConfirm={handleConfirmDelete}
        preview={
          <>
            <p className="text-sm font-black text-black truncate">
              {task.title}
            </p>
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-neutral-700">
              <span className="rounded-md border border-black bg-amber-100 px-2 py-0.5 text-black font-black shadow-[1px_1px_0px_#000]">
                {formatInterval(task.interval_days)}
              </span>
              <span>•</span>
              <span className="font-bold text-black">
                Jadwal: {formatShortDateID(task.next_due_at)}
              </span>
            </div>
          </>
        }
      />
    </>
  );
}
