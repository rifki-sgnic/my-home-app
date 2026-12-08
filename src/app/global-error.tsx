"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="id">
      <body className="flex min-h-dvh items-center justify-center bg-[#f4f3ee] px-4 py-8 font-sans antialiased">
        <div className="w-full max-w-md rounded-3xl border-2 border-black bg-white p-6 text-center shadow-[5px_5px_0px_0px_#000] space-y-4">
          <div className="mx-auto inline-flex items-center justify-center rounded-2xl border-2 border-black bg-rose-300 px-3 py-1 text-xs font-black uppercase text-black shadow-[2px_2px_0px_#000]">
            Kesalahan Sistem
          </div>
          <h1 className="text-xl font-black text-black">
            Aplikasi Mengalami Gangguan
          </h1>
          <p className="text-xs font-semibold text-neutral-600">
            {error.message || "Terjadi kesalahan tak terduga. Silakan muat ulang."}
          </p>
          <button
            type="button"
            onClick={reset}
            className="w-full h-11 rounded-xl border-2 border-black bg-yellow-300 hover:bg-yellow-400 text-sm font-black text-black shadow-[3px_3px_0px_0px_#000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none cursor-pointer"
          >
            Muat Ulang Aplikasi
          </button>
        </div>
      </body>
    </html>
  );
}
