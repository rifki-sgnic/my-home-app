"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangle, Home, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Dashboard error:", error);
  }, [error]);

  return (
    <div className="py-6">
      <Card className="rounded-3xl border-2 border-black bg-white shadow-[5px_5px_0px_0px_#000]">
        <CardContent className="p-6 text-center space-y-4">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-black bg-rose-200 text-rose-950 shadow-[3px_3px_0px_#000]">
            <AlertTriangle className="h-7 w-7" strokeWidth={2.5} />
          </div>

          <div className="space-y-1.5">
            <h1 className="text-xl font-black tracking-tight text-black">
              Waduh, Terjadi Kendala
            </h1>
            <p className="text-xs font-semibold text-neutral-600">
              Gagal memuat halaman ini. Coba muat ulang atau kembali ke beranda.
            </p>
          </div>

          <div className="flex flex-col gap-2 pt-1">
            <Button
              type="button"
              onClick={reset}
              className="w-full h-11 rounded-xl font-black text-sm bg-yellow-300 hover:bg-yellow-400 text-black border-2 border-black shadow-[3px_3px_0px_0px_#000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none gap-2 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" strokeWidth={2.5} />
              Coba Lagi
            </Button>

            <Button
              render={<Link href="/" />}
              nativeButton={false}
              variant="outline"
              className="w-full h-10 rounded-xl font-black text-sm bg-white text-black border-2 border-black shadow-[2px_2px_0px_0px_#000] active:translate-x-[1.5px] active:translate-y-[1.5px] active:shadow-none gap-2 cursor-pointer"
            >
              <Home className="h-4 w-4" strokeWidth={2.5} />
              Kembali ke Beranda
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
