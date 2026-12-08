"use client";

import { Toaster as Sonner, ToasterProps } from "sonner";

export function Toaster({ ...props }: ToasterProps) {
  return (
    <Sonner
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "group toast font-sans border-2 border-black bg-white text-black shadow-[4px_4px_0px_0px_#000] rounded-2xl p-4 font-bold flex items-center justify-between gap-3 text-sm",
          description: "text-xs font-semibold text-neutral-700",
          actionButton:
            "bg-yellow-300 hover:bg-yellow-400 text-black border-2 border-black font-black px-3 py-1.5 rounded-xl shadow-[2px_2px_0px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none text-xs transition-all shrink-0 cursor-pointer",
          cancelButton:
            "bg-neutral-200 hover:bg-neutral-300 text-black border-2 border-black font-bold px-3 py-1.5 rounded-xl text-xs cursor-pointer",
          error: "bg-rose-50 text-rose-950 border-rose-950",
          success: "bg-emerald-50 text-emerald-950 border-emerald-950",
          info: "bg-cyan-50 text-cyan-950 border-cyan-950",
        },
      }}
      {...props}
    />
  );
}
