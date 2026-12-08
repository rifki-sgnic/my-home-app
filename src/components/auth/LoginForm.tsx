"use client";

import { loginWithPassword } from "@/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NEOBRUTAL_INPUT, NEOBRUTAL_LABEL } from "@/lib/constants";
import { Eye, EyeOff, Lock, LogIn } from "lucide-react";
import { useState, useTransition } from "react";

/**
 * Formulir login Neobrutalisme khusus anggota keluarga (Email & Password).
 */
export function LoginForm() {
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(formData: FormData) {
    setError(null);
    startTransition(async () => {
      const res = await loginWithPassword(formData);
      if (res?.error) {
        setError(res.error);
      }
    });
  }

  return (
    <form action={handleSubmit} className="space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor="login-email" className={NEOBRUTAL_LABEL}>
          Email Keluarga *
        </Label>
        <Input
          id="login-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="nama@email.com"
          required
          className={NEOBRUTAL_INPUT}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="login-password" className={NEOBRUTAL_LABEL}>
          Password *
        </Label>
        <div className="relative">
          <Input
            id="login-password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="••••••••"
            required
            className={`${NEOBRUTAL_INPUT} pr-11`}
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={
              showPassword ? "Sembunyikan password" : "Lihat password"
            }
            className="absolute right-2 top-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-lg border border-black bg-neutral-100 hover:bg-neutral-200 text-black cursor-pointer"
          >
            {showPassword ? (
              <EyeOff className="h-3.5 w-3.5" strokeWidth={2.5} />
            ) : (
              <Eye className="h-3.5 w-3.5" strokeWidth={2.5} />
            )}
          </button>
        </div>
      </div>

      {error && (
        <p className="text-xs font-black text-rose-700 bg-rose-100 p-2.5 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000]">
          {error}
        </p>
      )}

      <Button
        type="submit"
        disabled={isPending}
        className="w-full h-11 rounded-xl font-black text-base bg-emerald-400 hover:bg-emerald-300 text-black border-2 border-black shadow-[3px_3px_0px_0px_#000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none cursor-pointer gap-2"
      >
        <LogIn className="h-4 w-4" strokeWidth={3} />
        {isPending ? "Memeriksa..." : "Masuk ke Rumah"}
      </Button>

      <div className="flex items-center justify-center gap-1.5 pt-1 text-xs font-bold text-neutral-600">
        <Lock className="h-3.5 w-3.5 shrink-0" strokeWidth={2.5} />
        <span>Akses privat — hanya untuk akun keluarga terdaftar.</span>
      </div>
    </form>
  );
}
