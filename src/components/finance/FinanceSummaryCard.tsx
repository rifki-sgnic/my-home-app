import { Card, CardContent } from "@/components/ui/card";
import { formatRupiah } from "@/lib/format";
import { Store, Wallet } from "lucide-react";

interface FinanceSummaryCardProps {
  monthName: string;
  transactionCount: number;
  monthlyTotal: number;
  sortedStores: [string, number][];
}

/**
 * Kartu ringkasan pengeluaran bulanan dan breakdown per toko.
 */
export function FinanceSummaryCard({
  monthName,
  transactionCount,
  monthlyTotal,
  sortedStores,
}: FinanceSummaryCardProps) {
  return (
    <Card className="rounded-2xl border-2 border-black bg-lime-200 shadow-[4px_4px_0px_0px_#000]">
      <CardContent className="p-4 space-y-3">
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase tracking-wider text-black flex items-center gap-1.5">
              <Wallet className="h-4 w-4" strokeWidth={2.5} />
              Total ({monthName})
            </span>
            <span className="rounded-md border border-black bg-white px-2 py-0.5 text-[11px] font-black text-black shadow-[1px_1px_0px_#000]">
              {transactionCount} transaksi
            </span>
          </div>
          <p className="text-3xl sm:text-4xl font-black tracking-tight text-black">
            {formatRupiah(monthlyTotal)}
          </p>
        </div>

        {sortedStores.length > 0 ? (
          <div className="space-y-2.5 border-t-2 border-dashed border-black/30 pt-3">
            {sortedStores.map(([store, total]) => {
              const percent =
                monthlyTotal > 0 ? Math.round((total / monthlyTotal) * 100) : 0;
              return (
                <div key={store} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-black text-black">
                    <span className="inline-flex items-center gap-1">
                      <Store className="h-3 w-3 shrink-0" strokeWidth={2.5} />
                      {store}
                    </span>
                    <span>
                      {formatRupiah(total)}{" "}
                      <span className="text-neutral-700 font-bold">
                        ({percent}%)
                      </span>
                    </span>
                  </div>
                  <div className="h-3 w-full overflow-hidden rounded-lg border-2 border-black bg-white shadow-[1px_1px_0px_#000]">
                    <div
                      className="h-full w-full bg-black transition-progress"
                      style={{ transform: `scaleX(${percent / 100})` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="border-t-2 border-dashed border-black/30 pt-3 text-xs font-bold text-neutral-800">
            Belum ada transaksi pengeluaran di bulan ini.
          </div>
        )}
      </CardContent>
    </Card>
  );
}
