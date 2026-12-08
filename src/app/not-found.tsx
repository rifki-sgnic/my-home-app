import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Home, SearchX } from "lucide-react";
import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-[#f4f3ee] px-4 py-8">
      <Card className="w-full max-w-md rounded-3xl border-2 border-black bg-white shadow-[5px_5px_0px_0px_#000]">
        <CardContent className="p-6 text-center space-y-4">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-black bg-yellow-300 text-black shadow-[3px_3px_0px_#000]">
            <SearchX className="h-7 w-7" strokeWidth={2.5} />
          </div>

          <div className="space-y-1.5">
            <span className="inline-block rounded-lg border-2 border-black bg-rose-200 px-2.5 py-0.5 text-xs font-black uppercase tracking-wider text-rose-950 shadow-[1.5px_1.5px_0px_#000]">
              404 • Tidak Ditemukan
            </span>
            <h1 className="text-2xl font-black tracking-tight text-black pt-1">
              Halaman Tidak Ada
            </h1>
            <p className="text-xs font-semibold text-neutral-600">
              Alamat yang Anda buka tidak ditemukan atau sudah dipindahkan.
            </p>
          </div>

          <Button
            render={<Link href="/" />}
            nativeButton={false}
            className="w-full h-11 rounded-xl font-black text-sm bg-emerald-400 hover:bg-emerald-300 text-black border-2 border-black shadow-[3px_3px_0px_0px_#000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none gap-2 cursor-pointer"
          >
            <Home className="h-4 w-4" strokeWidth={2.5} />
            Kembali ke Beranda
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
