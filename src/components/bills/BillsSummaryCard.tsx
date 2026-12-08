import { Card, CardContent } from "@/components/ui/card";
import { formatRupiah } from "@/lib/format";
import { CreditCard } from "lucide-react";

interface BillsSummaryCardProps {
  remainingAmount: number;
  totalAmount: number;
  paidCount: number;
  totalCount: number;
  progress: number;
}

/**
 * Banner ringkasan tagihan bulanan dengan progress bar pelunasan.
 */
export function BillsSummaryCard({
  remainingAmount,
  totalAmount,
  paidCount,
  totalCount,
  progress,
}: BillsSummaryCardProps) {
  return (
    <Card className="rounded-2xl border-2 border-black bg-violet-200 shadow-[4px_4px_0px_0px_#000]">
      <CardContent className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-xs font-black uppercase tracking-wider text-black flex items-center gap-1.5">
              <CreditCard className="h-4 w-4" strokeWidth={2.5} />
              Sisa Tagihan Belum Dibayar
            </p>
            <p className="text-3xl sm:text-4xl font-black tracking-tight text-black mt-1">
              {formatRupiah(remainingAmount)}
            </p>
          </div>
          <span className="rounded-lg border-2 border-black bg-white px-2.5 py-1 text-xs font-black text-black shadow-[1.5px_1.5px_0px_#000] shrink-0">
            {paidCount}/{totalCount} Lunas
          </span>
        </div>

        <div className="space-y-1.5 border-t-2 border-dashed border-black/30 pt-3">
          <div className="flex justify-between text-xs font-black text-black">
            <span>Total Rutin: {formatRupiah(totalAmount)}</span>
            <span>{progress}%</span>
          </div>
          <div className="h-3.5 w-full overflow-hidden rounded-lg border-2 border-black bg-white shadow-[1px_1px_0px_#000]">
            <div
              className="h-full w-full bg-emerald-400 transition-progress"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
