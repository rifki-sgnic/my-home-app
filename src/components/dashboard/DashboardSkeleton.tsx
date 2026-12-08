export function DashboardSkeleton() {
  return (
    <div className="space-y-4 animate-pulse pb-24 sm:pb-8">
      <div className="space-y-1.5">
        <div className="h-7 w-44 rounded-xl border-2 border-black bg-neutral-200 shadow-[2px_2px_0px_#000]" />
        <div className="h-3.5 w-60 rounded-lg bg-neutral-200" />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="col-span-2 h-32 rounded-2xl border-2 border-black bg-lime-100 shadow-[3.5px_3.5px_0px_#000]" />
        <div className="h-36 rounded-2xl border-2 border-black bg-rose-100 shadow-[3.5px_3.5px_0px_#000]" />
        <div className="h-36 rounded-2xl border-2 border-black bg-cyan-100 shadow-[3.5px_3.5px_0px_#000]" />
        <div className="h-36 rounded-2xl border-2 border-black bg-violet-100 shadow-[3.5px_3.5px_0px_#000]" />
        <div className="h-36 rounded-2xl border-2 border-black bg-yellow-300 shadow-[3.5px_3.5px_0px_#000]" />
        <div className="col-span-2 h-20 rounded-2xl border-2 border-black bg-amber-100 shadow-[3.5px_3.5px_0px_#000]" />
      </div>
    </div>
  );
}
