"use client";

import { cn } from "@/lib/utils";
import { Minus, Plus } from "lucide-react";

interface QuantityStepperProps {
  quantity: number;
  unit: string;
  min?: number;
  disabled?: boolean;
  labelPrefix: string;
  onDecrement: () => void;
  onIncrement: () => void;
  className?: string;
}

/**
 * Stepper Neobrutalist dengan target sentuh minimal 44x44px untuk ubah jumlah stok/belanja.
 */
export function QuantityStepper({
  quantity,
  unit,
  min = 0,
  disabled = false,
  labelPrefix,
  onDecrement,
  onIncrement,
  className,
}: QuantityStepperProps) {
  const canDecrement = !disabled && quantity > min;

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-xl border-2 border-black bg-white shadow-[2px_2px_0px_#000] overflow-hidden",
        className,
      )}
    >
      <button
        type="button"
        onClick={onDecrement}
        disabled={!canDecrement}
        aria-label={`Kurangi jumlah ${labelPrefix}`}
        className="flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center border-r-2 border-black bg-neutral-100 text-black hover:bg-amber-200 active:bg-amber-300 disabled:opacity-40 disabled:pointer-events-none cursor-pointer transition-colors"
      >
        <Minus className="h-4 w-4" strokeWidth={3} />
      </button>

      <span className="px-3 text-xs font-black text-black tabular-nums whitespace-nowrap select-none">
        {quantity} {unit}
      </span>

      <button
        type="button"
        onClick={onIncrement}
        disabled={disabled}
        aria-label={`Tambah jumlah ${labelPrefix}`}
        className="flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center border-l-2 border-black bg-neutral-100 text-black hover:bg-emerald-200 active:bg-emerald-300 disabled:opacity-40 disabled:pointer-events-none cursor-pointer transition-colors"
      >
        <Plus className="h-4 w-4" strokeWidth={3} />
      </button>
    </div>
  );
}
