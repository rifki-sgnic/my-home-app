import { formatRupiah } from "@/lib/format";
import { CheckCheck, ShoppingBag } from "lucide-react";

interface ShoppingBudgetCardProps {
  totalEstimate: number;
  checkedEstimate: number;
  checkedCount: number;
  totalCount: number;
  isPending: boolean;
  onCheckout: () => void;
}

/**
 * Kartu ringkasan estimasi belanja dengan tombol checkout cepat.
 */
export function ShoppingBudgetCard({
  totalEstimate,
  checkedEstimate,
  checkedCount,
  totalCount,
  isPending,
  onCheckout,
}: ShoppingBudgetCardProps) {
  return (
    <div className="rounded-2xl border-2 border-black bg-yellow-300 p-4 shadow-[4px_4px_0px_0px_#000]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 font-black text-xs uppercase tracking-wider text-black">
          <ShoppingBag className="h-4 w-4" strokeWidth={2.5} />
          <span>Estimasi Belanja</span>
        </div>
        <span className="rounded-lg border-2 border-black bg-white px-2.5 py-0.5 text-xs font-black text-black shadow-[1.5px_1.5px_0px_#000]">
          {checkedCount}/{totalCount} Selesai
        </span>
      </div>

      <div className="mt-2.5 flex items-baseline justify-between gap-2">
        <div>
          <p className="text-2xl font-black tracking-tight text-black">
            {formatRupiah(totalEstimate)}
          </p>
          {checkedEstimate > 0 && (
            <p className="text-xs font-black text-black mt-0.5">
              Dicentang: {formatRupiah(checkedEstimate)}
            </p>
          )}
        </div>

        {checkedCount > 0 && (
          <button
            type="button"
            onClick={onCheckout}
            disabled={isPending}
            className="animate-enter-pop flex items-center gap-1.5 rounded-xl border-2 border-black bg-emerald-400 hover:bg-emerald-300 px-3.5 py-2 text-xs font-black text-black shadow-[3px_3px_0px_0px_#000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-transform duration-150 cursor-pointer"
          >
            <CheckCheck className="h-4 w-4" strokeWidth={3} />
            <span>Selesai ({checkedCount})</span>
          </button>
        )}
      </div>
    </div>
  );
}
