interface PageErrorBannerProps {
  message: string;
}

/**
 * Banner error Neobrutalisme untuk kegagalan memuat data dari Supabase.
 */
export function PageErrorBanner({ message }: PageErrorBannerProps) {
  return (
    <div className="rounded-2xl border-2 border-black bg-rose-200 p-3.5 text-xs font-black text-rose-950 shadow-[3px_3px_0px_#000]">
      {message}
    </div>
  );
}
