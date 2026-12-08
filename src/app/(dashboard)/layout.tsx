import { HeaderUserAvatar } from "@/components/auth/HeaderUserAvatar";
import { BottomNav } from "@/components/BottomNav";
import { Suspense } from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-dvh justify-center bg-[#f4f3ee]">
      <div className="relative flex min-h-dvh w-full max-w-md flex-col border-x-2 border-black bg-[#fafafa]">
        <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b-2 border-black bg-white px-4">
          <div className="flex items-center gap-2">
            <span className="text-xl font-black tracking-tight text-black">
              MyHome
            </span>
            <span className="rounded-md border border-black bg-yellow-300 px-1.5 py-0.5 text-[11px] font-black uppercase text-black shadow-[1.5px_1.5px_0px_#000]">
              OS
            </span>
          </div>

          <Suspense
            fallback={
              <div className="h-8 w-8 rounded-xl border-2 border-black bg-neutral-200 animate-pulse" />
            }
          >
            <HeaderUserAvatar />
          </Suspense>
        </header>

        <main className="flex-1 px-4 pt-4 pb-24">{children}</main>

        <BottomNav />
      </div>
    </div>
  );
}
