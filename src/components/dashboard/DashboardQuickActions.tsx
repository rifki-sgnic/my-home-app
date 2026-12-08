"use client";

import { ExpenseFormDrawer } from "@/components/finance/ExpenseFormDrawer";
import { ShoppingFormDrawer } from "@/components/shopping/ShoppingFormDrawer";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, ShoppingCart, Wallet, Zap } from "lucide-react";

export function DashboardQuickActions() {
  return (
    <Card className="h-full rounded-2xl border-2 border-black bg-yellow-300 shadow-[3.5px_3.5px_0px_0px_#000] hover:shadow-[4.5px_4.5px_0px_0px_#000] transition-all">
      <CardContent className="flex h-full flex-col justify-between p-3.5">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1 rounded-lg border-2 border-black bg-white px-2 py-0.5 text-[11px] font-black uppercase tracking-wider text-black shadow-[1.5px_1.5px_0px_#000]">
            <Zap className="h-3.5 w-3.5 fill-yellow-400 text-black" strokeWidth={2.5} />
            Aksi Cepat
          </span>
          <span className="rounded-md border border-black bg-black text-yellow-300 px-1.5 py-0.5 text-[11px] font-black uppercase">
            Instan
          </span>
        </div>

        <div className="mt-2.5 flex flex-col gap-2">
          <ShoppingFormDrawer
            trigger={
              <button
                type="button"
                className="w-full flex items-center justify-between rounded-xl border-2 border-black bg-white px-2.5 py-1.5 text-xs font-black text-black shadow-[2px_2px_0px_#000] active:translate-x-[1.5px] active:translate-y-[1.5px] active:shadow-none hover:bg-neutral-50 cursor-pointer transition-all"
              >
                <span className="flex items-center gap-1.5 truncate">
                  <ShoppingCart className="h-3.5 w-3.5 shrink-0" strokeWidth={2.5} />
                  + Belanja
                </span>
                <Plus className="h-3.5 w-3.5 shrink-0" strokeWidth={3} />
              </button>
            }
          />

          <ExpenseFormDrawer
            trigger={
              <button
                type="button"
                className="w-full flex items-center justify-between rounded-xl border-2 border-black bg-white px-2.5 py-1.5 text-xs font-black text-black shadow-[2px_2px_0px_#000] active:translate-x-[1.5px] active:translate-y-[1.5px] active:shadow-none hover:bg-neutral-50 cursor-pointer transition-all"
              >
                <span className="flex items-center gap-1.5 truncate">
                  <Wallet className="h-3.5 w-3.5 shrink-0" strokeWidth={2.5} />
                  + Catat Rp
                </span>
                <Plus className="h-3.5 w-3.5 shrink-0" strokeWidth={3} />
              </button>
            }
          />
        </div>
      </CardContent>
    </Card>
  );
}
