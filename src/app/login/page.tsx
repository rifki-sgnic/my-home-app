import { LoginForm } from "@/components/auth/LoginForm";
import { Card, CardContent } from "@/components/ui/card";
import { Home } from "lucide-react";

export default function LoginPage() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-[#f4f3ee] px-4 py-8">
      <div className="w-full max-w-md space-y-5">
        <div className="flex items-center justify-center gap-2.5">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-black bg-yellow-300 text-black shadow-[3px_3px_0px_#000]">
            <Home className="h-5 w-5" strokeWidth={2.5} />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-black tracking-tight text-black">
              MyHome
            </span>
            <span className="rounded-md border-2 border-black bg-yellow-300 px-1.5 py-0.5 text-[11px] font-black uppercase text-black shadow-[1.5px_1.5px_0px_#000]">
              OS
            </span>
          </div>
        </div>

        <Card className="rounded-3xl border-2 border-black bg-white shadow-[5px_5px_0px_0px_#000]">
          <CardContent className="p-6 space-y-5">
            <div className="space-y-1">
              <h1 className="text-xl font-black tracking-tight text-black">
                Masuk ke MyHome
              </h1>
              <p className="text-xs font-bold text-neutral-600 text-balance">
                Pantau stok dapur, daftar belanja, tagihan, dan perawatan rumah
                keluarga.
              </p>
            </div>

            <LoginForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
