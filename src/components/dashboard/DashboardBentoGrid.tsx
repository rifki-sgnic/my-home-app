import { Card, CardContent } from "@/components/ui/card";
import { formatRupiah, formatShortDateID } from "@/lib/format";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Package,
  ReceiptText,
  ShoppingCart,
  Wallet,
  Wrench,
} from "lucide-react";
import Link from "next/link";
import { DashboardQuickActions } from "./DashboardQuickActions";

interface DashboardBentoGridProps {
  monthName: string;
  monthlySpend: number;
  transactionCount: number;
  lowStockCount: number;
  habisCount: number;
  menipisCount: number;
  topDepletedNames: string;
  shoppingCount: number;
  shoppingEstimate: number;
  unpaidBillsCount: number;
  unpaidBillsAmount: number;
  paidBillsCount: number;
  totalBillsCount: number;
  totalBillsAmount: number;
  dueTasksCount: number;
  nearestTask: { title: string; next_due_at: string } | null;
}

const CARD_LINK_CLASS =
  "block active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all cursor-pointer";

const ARROW_BADGE = (
  <div className="flex h-7 w-7 items-center justify-center rounded-lg border-2 border-black bg-white shadow-[1.5px_1.5px_0px_#000]">
    <ArrowUpRight className="h-4 w-4 text-black" strokeWidth={2.5} />
  </div>
);

/**
 * Grid Bento simetris 6 kartu untuk halaman beranda MyHome.
 */
export function DashboardBentoGrid({
  monthName,
  monthlySpend,
  transactionCount,
  lowStockCount,
  habisCount,
  menipisCount,
  topDepletedNames,
  shoppingCount,
  shoppingEstimate,
  unpaidBillsCount,
  unpaidBillsAmount,
  paidBillsCount,
  totalBillsCount,
  totalBillsAmount,
  dueTasksCount,
  nearestTask,
}: DashboardBentoGridProps) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {/* Row 1: Pengeluaran Bulan Ini */}
      <Link className={`col-span-2 ${CARD_LINK_CLASS}`} href="/finance" prefetch={true}>
        <Card className="rounded-2xl border-2 border-black bg-lime-100 shadow-[3.5px_3.5px_0px_0px_#000] hover:shadow-[4.5px_4.5px_0px_0px_#000] transition-all">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-lg border-2 border-black bg-lime-300 px-2.5 py-0.5 text-xs font-black text-lime-950 shadow-[1.5px_1.5px_0px_#000]">
                <Wallet className="h-3.5 w-3.5 text-black" strokeWidth={2.5} />
                Belanja {monthName}
              </span>
              <div className="flex items-center gap-1.5">
                <span className="rounded-lg border-2 border-black bg-white px-2 py-0.5 text-[11px] font-black text-black shadow-[1.5px_1.5px_0px_#000]">
                  {transactionCount} transaksi
                </span>
                {ARROW_BADGE}
              </div>
            </div>
            <p className="mt-3 text-3xl font-black tracking-tight text-black">
              {formatRupiah(monthlySpend)}
            </p>
            <p className="mt-1 text-xs font-bold text-neutral-700">
              Otomatis tercatat setiap selesai checkout belanjaan.
            </p>
          </CardContent>
        </Card>
      </Link>

      {/* Row 2, Col 1: Stok Perlu Restock */}
      <Link href="/inventory" prefetch={true} className={CARD_LINK_CLASS}>
        <Card
          className={`h-full rounded-2xl border-2 border-black shadow-[3.5px_3.5px_0px_0px_#000] hover:shadow-[4.5px_4.5px_0px_0px_#000] transition-all ${
            lowStockCount > 0
              ? habisCount > 0
                ? "bg-rose-100"
                : "bg-amber-100"
              : "bg-emerald-100"
          }`}
        >
          <CardContent className="flex h-full flex-col justify-between p-4">
            <div className="flex items-center justify-between">
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-xl border-2 border-black shadow-[2px_2px_0px_#000] ${
                  lowStockCount > 0
                    ? habisCount > 0
                      ? "bg-rose-300 text-rose-950"
                      : "bg-amber-300 text-amber-950"
                    : "bg-emerald-300 text-emerald-950"
                }`}
              >
                {lowStockCount > 0 ? (
                  <Package className="h-4 w-4" strokeWidth={2.5} />
                ) : (
                  <CheckCircle2 className="h-4 w-4" strokeWidth={2.5} />
                )}
              </div>
              {ARROW_BADGE}
            </div>

            <div className="mt-3">
              <p className="text-3xl font-black text-black">{lowStockCount}</p>
              <p className="text-xs font-black text-black">
                {lowStockCount > 0 ? "Perlu Restock" : "Stok Aman"}
              </p>
              {lowStockCount > 0 ? (
                <>
                  <p className="mt-0.5 text-[11px] font-bold text-neutral-700">
                    {habisCount} habis • {menipisCount} menipis
                  </p>
                  {topDepletedNames && (
                    <p className="mt-1.5 truncate rounded-lg border-2 border-black bg-white px-2 py-0.5 text-[11px] font-black text-rose-950 shadow-[1.5px_1.5px_0px_#000]">
                      🚨 {topDepletedNames}
                      {lowStockCount > 2 && ` +${lowStockCount - 2}`}
                    </p>
                  )}
                </>
              ) : (
                <p className="mt-0.5 text-[11px] font-bold text-emerald-800">
                  Semua bahan &amp; pantry cukup
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </Link>

      {/* Row 2, Col 2: Daftar Belanja */}
      <Link href="/shopping" prefetch={true} className={CARD_LINK_CLASS}>
        <Card className="h-full rounded-2xl border-2 border-black bg-cyan-100 shadow-[3.5px_3.5px_0px_0px_#000] hover:shadow-[4.5px_4.5px_0px_0px_#000] transition-all">
          <CardContent className="flex h-full flex-col justify-between p-4">
            <div className="flex items-center justify-between">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-black bg-cyan-300 text-cyan-950 shadow-[2px_2px_0px_#000]">
                <ShoppingCart className="h-4 w-4" strokeWidth={2.5} />
              </div>
              {ARROW_BADGE}
            </div>

            <div className="mt-3">
              <p className="text-3xl font-black text-black">{shoppingCount}</p>
              <p className="text-xs font-black text-black">Item Belanja</p>
              <p className="mt-0.5 truncate text-[11px] font-bold text-neutral-700">
                Est. {formatRupiah(shoppingEstimate)}
              </p>
              <p className="mt-1.5 inline-block rounded-md border border-black bg-white/80 px-1.5 py-0.5 text-[11px] font-bold text-neutral-800">
                Siap dibawa ke pasar/toko
              </p>
            </div>
          </CardContent>
        </Card>
      </Link>

      {/* Row 3, Col 1: Tagihan Rutin */}
      <Link href="/bills" prefetch={true} className={CARD_LINK_CLASS}>
        <Card
          className={`h-full rounded-2xl border-2 border-black shadow-[3.5px_3.5px_0px_0px_#000] hover:shadow-[4.5px_4.5px_0px_0px_#000] transition-all ${
            unpaidBillsCount > 0 ? "bg-violet-100" : "bg-emerald-100"
          }`}
        >
          <CardContent className="flex h-full flex-col justify-between p-4">
            <div className="flex items-center justify-between">
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-xl border-2 border-black shadow-[2px_2px_0px_#000] ${
                  unpaidBillsCount > 0
                    ? "bg-violet-300 text-violet-950"
                    : "bg-emerald-300 text-emerald-950"
                }`}
              >
                <ReceiptText className="h-4 w-4" strokeWidth={2.5} />
              </div>
              {ARROW_BADGE}
            </div>

            <div className="mt-3">
              <p className="text-3xl font-black text-black">
                {unpaidBillsCount}
              </p>
              <p className="text-xs font-black text-black">
                {unpaidBillsCount > 0
                  ? "Tagihan Belum Bayar"
                  : "Tagihan Lunas ✓"}
              </p>
              {unpaidBillsCount > 0 ? (
                <>
                  <p className="mt-0.5 truncate text-[11px] font-bold text-neutral-700">
                    Sisa {formatRupiah(unpaidBillsAmount)}
                  </p>
                  <p className="mt-1.5 inline-block rounded-md border border-black bg-white/80 px-1.5 py-0.5 text-[11px] font-bold text-neutral-800">
                    {paidBillsCount}/{totalBillsCount} lunas bulan ini
                  </p>
                </>
              ) : (
                <p className="mt-0.5 text-[11px] font-bold text-emerald-800">
                  {totalBillsCount > 0
                    ? `Total ${formatRupiah(totalBillsAmount)} lunas`
                    : "Belum ada daftar tagihan"}
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </Link>

      {/* Row 3, Col 2: Aksi Cepat */}
      <div className="h-full">
        <DashboardQuickActions />
      </div>

      {/* Row 4: Perawatan Mendatang */}
      <Link href="/maintenance" prefetch={true} className={`col-span-2 ${CARD_LINK_CLASS}`}>
        <Card
          className={`rounded-2xl border-2 border-black shadow-[3.5px_3.5px_0px_0px_#000] hover:shadow-[4.5px_4.5px_0px_0px_#000] transition-all ${
            dueTasksCount > 0 ? "bg-rose-100" : "bg-amber-100"
          }`}
        >
          <CardContent className="flex items-center justify-between gap-3 p-4">
            <div className="flex items-center gap-3 min-w-0">
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-black shadow-[2px_2px_0px_#000] ${
                  dueTasksCount > 0
                    ? "bg-rose-300 text-rose-950"
                    : "bg-amber-300 text-amber-950"
                }`}
              >
                {dueTasksCount > 0 ? (
                  <AlertCircle
                    className="h-5 w-5 text-rose-700"
                    strokeWidth={2.5}
                  />
                ) : (
                  <Wrench className="h-5 w-5 text-black" strokeWidth={2.5} />
                )}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-black text-black">
                  {dueTasksCount > 0
                    ? `${dueTasksCount} Perawatan Perlu Dilakukan`
                    : "Semua Perawatan Aman ✓"}
                </p>
                <p className="mt-0.5 truncate text-xs font-bold text-neutral-700">
                  {nearestTask
                    ? `Terdekat: ${nearestTask.title} (${formatShortDateID(nearestTask.next_due_at)})`
                    : "Tidak ada jadwal servis dalam 7 hari ke depan."}
                </p>
              </div>
            </div>
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border-2 border-black bg-white shadow-[1.5px_1.5px_0px_#000]">
              <ArrowUpRight className="h-4 w-4 text-black" strokeWidth={2.5} />
            </div>
          </CardContent>
        </Card>
      </Link>
    </div>
  );
}
