"use client";

import {
  deleteMonthlyBill,
  restoreMonthlyBill,
  toggleBillPaid,
} from "@/actions/bills";
import { DeleteConfirmDrawer } from "@/components/shared/DeleteConfirmDrawer";
import { EmptyStateCard } from "@/components/shared/EmptyStateCard";
import { formatRupiah } from "@/lib/format";
import type { MonthlyBill } from "@/types/database";
import { Receipt } from "lucide-react";
import { useOptimistic, useState, useTransition } from "react";
import { toast } from "sonner";
import { BillItemRow } from "./BillItemRow";
import { BillsSummaryCard } from "./BillsSummaryCard";

export function BillsClient({
  bills,
  currentMonthKey,
}: {
  bills: MonthlyBill[];
  currentMonthKey: string;
}) {
  const [billToDelete, setBillToDelete] = useState<MonthlyBill | null>(null);
  const [, startToggleTransition] = useTransition();
  const [isDeleting, startDeleteTransition] = useTransition();
  const [optimisticBills, addOptimisticBill] = useOptimistic(
    bills,
    (state, update: { id: string; last_paid_month: string | null }) =>
      state.map((b) =>
        b.id === update.id
          ? { ...b, last_paid_month: update.last_paid_month }
          : b,
      ),
  );

  const totalAmount = optimisticBills.reduce((sum, b) => sum + b.amount, 0);
  const paidBills = optimisticBills.filter(
    (b) => b.last_paid_month === currentMonthKey,
  );
  const paidAmount = paidBills.reduce((sum, b) => sum + b.amount, 0);
  const remainingAmount = totalAmount - paidAmount;
  const progress =
    optimisticBills.length > 0
      ? Math.round((paidBills.length / optimisticBills.length) * 100)
      : 0;

  // Urutkan yang belum bayar di atas, lalu berdasarkan tanggal jatuh tempo
  const sortedBills = [...optimisticBills].sort((a, b) => {
    const aPaid = a.last_paid_month === currentMonthKey ? 1 : 0;
    const bPaid = b.last_paid_month === currentMonthKey ? 1 : 0;
    if (aPaid !== bPaid) return aPaid - bPaid;
    return a.due_day - b.due_day;
  });

  function handleToggle(
    id: string,
    isPaid: boolean,
    billName: string,
    amount: number,
  ) {
    startToggleTransition(async () => {
      addOptimisticBill({
        id,
        last_paid_month: isPaid ? null : currentMonthKey,
      });
      const res = await toggleBillPaid(id, isPaid);
      if (res?.error) {
        toast.error("Gagal mengubah status: " + res.error);
      } else if (!isPaid) {
        toast.success(`Tagihan "${billName}" ditandai LUNAS!`, {
          description: formatRupiah(amount),
        });
      } else {
        toast.info(`Status lunas "${billName}" dibatalkan.`);
      }
    });
  }

  function handleConfirmDelete() {
    if (!billToDelete) return;
    const targetBill = billToDelete;

    startDeleteTransition(async () => {
      const res = await deleteMonthlyBill(targetBill.id);
      if (res?.error) {
        toast.error("Gagal menghapus: " + res.error);
        return;
      }

      setBillToDelete(null);

      toast(`Tagihan "${targetBill.name}" dihapus`, {
        description: `${formatRupiah(targetBill.amount)} • Tgl ${targetBill.due_day}`,
        action: {
          label: "Urungkan",
          onClick: async () => {
            const restoreRes = await restoreMonthlyBill(targetBill);
            if (restoreRes?.error) {
              toast.error("Gagal memulihkan: " + restoreRes.error);
            } else {
              toast.success(`"${targetBill.name}" berhasil dipulihkan!`);
            }
          },
        },
      });
    });
  }

  return (
    <div className="space-y-4">
      <BillsSummaryCard
        remainingAmount={remainingAmount}
        totalAmount={totalAmount}
        paidCount={paidBills.length}
        totalCount={bills.length}
        progress={progress}
      />

      {sortedBills.length === 0 ? (
        <EmptyStateCard
          icon={Receipt}
          iconBgClassName="bg-yellow-300"
          title="Belum ada tagihan rutin."
          description='Tambahkan tagihan listrik, air, internet, atau IPL di tombol "Tambah" kanan atas.'
        />
      ) : (
        <div className="space-y-2.5">
          {sortedBills.map((bill) => (
            <BillItemRow
              key={bill.id}
              bill={bill}
              isPaid={bill.last_paid_month === currentMonthKey}
              isPending={false}
              onToggle={handleToggle}
              onDeleteClick={(selected) => setBillToDelete(selected)}
            />
          ))}
        </div>
      )}

      <DeleteConfirmDrawer
        open={!!billToDelete}
        onOpenChange={(open) => {
          if (!open) setBillToDelete(null);
        }}
        title="Hapus Tagihan Rutin?"
        description="Tagihan ini akan dihapus dari daftar tagihan bulanan keluarga."
        confirmLabel="Ya, Hapus Tagihan"
        isDeleting={isDeleting}
        onConfirm={handleConfirmDelete}
        preview={
          billToDelete && (
            <>
              <p className="text-sm font-black text-black truncate">
                {billToDelete.name}
              </p>
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-neutral-700">
                <span className="rounded-md border border-black bg-cyan-100 px-2 py-0.5 text-black font-black shadow-[1px_1px_0px_#000]">
                  {formatRupiah(billToDelete.amount)}
                </span>
                <span>•</span>
                <span className="font-bold text-black">
                  Jatuh Tempo: Tgl {billToDelete.due_day}
                </span>
                {billToDelete.category && (
                  <>
                    <span>•</span>
                    <span className="font-bold text-neutral-700">
                      {billToDelete.category}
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
