"use client";

import { formatRupiah } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { MonthlyBill } from "@/types/database";
import {
  AlertCircle,
  Calendar,
  Check,
  Layers,
  Receipt,
  Tag,
  Trash2,
} from "lucide-react";
import { BillFormDrawer } from "./BillFormDrawer";

function getDueNotice(dueDay: number, isPaid: boolean) {
  if (isPaid) {
    return {
      label: `Lunas • Tgl ${dueDay}`,
      status: "paid",
      className:
        "bg-emerald-100 text-emerald-950 border border-black/60 font-bold",
    };
  }

  const today = new Date().getDate();
  const diff = dueDay - today;

  if (diff < 0) {
    return {
      label: `Tgl ${dueDay} • Lewat ${Math.abs(diff)} hr`,
      status: "overdue",
      className:
        "bg-rose-300 text-rose-950 border-2 border-black shadow-[1.5px_1.5px_0px_0px_#000] font-black",
    };
  }
  if (diff === 0) {
    return {
      label: `Tgl ${dueDay} • Hari Ini!`,
      status: "today",
      className:
        "bg-yellow-300 text-yellow-950 border-2 border-black shadow-[1.5px_1.5px_0px_0px_#000] font-black",
    };
  }
  if (diff <= 3) {
    return {
      label: `Tgl ${dueDay} • ${diff} hr lagi`,
      status: "near",
      className:
        "bg-amber-200 text-amber-950 border border-black/60 font-black",
    };
  }
  return {
    label: `Jatuh Tempo Tgl ${dueDay}`,
    status: "normal",
    className: "bg-neutral-100 text-black border border-black/60 font-bold",
  };
}

interface BillItemRowProps {
  bill: MonthlyBill;
  isPaid: boolean;
  isPending: boolean;
  onToggle: (
    id: string,
    currentlyPaid: boolean,
    name: string,
    amount: number,
  ) => void;
  onDeleteClick: (bill: MonthlyBill) => void;
}

/**
 * Kartu tagihan bulanan 2-baris agar nama, chip kategori, nominal, dan jatuh tempo lega di mobile.
 */
export function BillItemRow({
  bill,
  isPaid,
  isPending,
  onToggle,
  onDeleteClick,
}: BillItemRowProps) {
  const dueNotice = getDueNotice(bill.due_day, isPaid);

  return (
    <div
      className={cn(
        "p-3.5 rounded-2xl border-2 border-black transition-all shadow-[3px_3px_0px_0px_#000] hover:shadow-[4px_4px_0px_0px_#000] space-y-3",
        isPaid ? "bg-neutral-50/90" : "bg-white",
      )}
    >
      {/* Baris Atas: Icon, Nama Lengkap & Chip Kategori */}
      <div className="flex items-start justify-between gap-2.5">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div
            className={cn(
              "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-black text-black shadow-[2px_2px_0px_#000]",
              isPaid ? "bg-emerald-300" : "bg-yellow-300",
            )}
          >
            <Receipt className="h-5 w-5" strokeWidth={2.5} />
          </div>

          <p
            className={cn(
              "text-sm sm:text-base font-black text-black leading-snug line-clamp-2",
              isPaid && "line-through text-neutral-500",
            )}
          >
            {bill.name}
          </p>
        </div>

        {bill.category && (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-black/60 bg-violet-100 px-2 py-0.5 text-[11px] font-black uppercase tracking-wider text-violet-950">
            <Layers className="h-3 w-3 shrink-0 text-violet-800" strokeWidth={2.5} />
            {bill.category}
          </span>
        )}
      </div>

      {/* Baris Tengah: Chip Nominal & Chip Jatuh Tempo */}
      <div className="flex flex-wrap items-center gap-1.5">
        <span
          className={cn(
            "inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-black",
            isPaid
              ? "bg-neutral-200 text-neutral-700 border-neutral-600/60"
              : "bg-cyan-100 text-cyan-950 border-black/60",
          )}
        >
          <Tag
            className={cn(
              "h-3.5 w-3.5 shrink-0",
              isPaid ? "text-neutral-600" : "text-cyan-800",
            )}
            strokeWidth={2.5}
          />
          {formatRupiah(bill.amount)}
        </span>

        <span
          className={cn(
            "inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs",
            dueNotice.className,
          )}
        >
          {dueNotice.status === "overdue" ? (
            <AlertCircle
              className="h-3.5 w-3.5 shrink-0 text-rose-950"
              strokeWidth={2.5}
            />
          ) : dueNotice.status === "paid" ? (
            <Check
              className="h-3.5 w-3.5 shrink-0 text-emerald-950"
              strokeWidth={3}
            />
          ) : (
            <Calendar
              className="h-3.5 w-3.5 shrink-0 text-neutral-800"
              strokeWidth={2.5}
            />
          )}
          {dueNotice.label}
        </span>
      </div>

      {/* Baris Bawah: Tombol Aksi */}
      <div className="flex items-center justify-between gap-2 border-t-2 border-dashed border-neutral-200 pt-2.5">
        <button
          type="button"
          onClick={() => onToggle(bill.id, isPaid, bill.name, bill.amount)}
          disabled={isPending}
          title={isPaid ? "Tandai belum lunas" : "Tandai sudah lunas"}
          aria-label={`${isPaid ? "Tandai belum lunas" : "Tandai lunas"} ${bill.name}`}
          className={cn(
            "cursor-pointer flex-1 sm:flex-initial min-h-[44px] px-4 py-2 rounded-xl border-2 border-black font-black text-xs select-none shadow-[2px_2px_0px_0px_#000] active:translate-x-[1.5px] active:translate-y-[1.5px] active:shadow-none transition-all flex items-center justify-center gap-1.5",
            isPaid
              ? "bg-emerald-300 hover:bg-emerald-400 text-emerald-950"
              : "bg-yellow-300 hover:bg-yellow-400 text-black",
          )}
        >
          <Check className="h-4 w-4" strokeWidth={3} />
          <span>{isPaid ? "Sudah Lunas" : "Tandai Lunas"}</span>
        </button>

        <div className="flex items-center gap-1.5 shrink-0">
          <BillFormDrawer bill={bill} />

          <button
            type="button"
            onClick={() => onDeleteClick(bill)}
            disabled={isPending}
            title="Hapus tagihan"
            aria-label={`Hapus tagihan ${bill.name}`}
            className="cursor-pointer flex min-h-[44px] min-w-[44px] h-11 w-11 items-center justify-center rounded-xl border-2 border-black bg-white text-black shadow-[2px_2px_0px_0px_#000] hover:bg-rose-200 active:translate-x-[1.5px] active:translate-y-[1.5px] active:shadow-none transition-all shrink-0"
          >
            <Trash2 className="h-4 w-4 text-black" strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </div>
  );
}
