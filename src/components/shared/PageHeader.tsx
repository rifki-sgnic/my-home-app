import { ArrowLeft } from "lucide-react";
import Link from "next/link";

interface PageHeaderProps {
  title: string;
  subtitle: string;
  backHref?: string;
  backLabel?: string;
  action?: React.ReactNode;
}

/**
 * Header halaman standar Neobrutalisme dengan tombol kembali opsional dan slot aksi.
 */
export function PageHeader({
  title,
  subtitle,
  backHref,
  backLabel = "Kembali ke Dashboard",
  action,
}: PageHeaderProps) {
  return (
    <div className="flex items-center justify-between gap-2">
      <div className="flex items-center gap-2.5 min-w-0">
        {backHref && (
          <Link
            href={backHref}
            aria-label={backLabel}
            className="flex h-11 w-11 min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl border-2 border-black bg-white text-black shadow-[2.5px_2.5px_0px_#000] active:translate-x-[1.5px] active:translate-y-[1.5px] active:shadow-none transition-all hover:bg-neutral-100 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={2.5} />
          </Link>
        )}
        <div className="min-w-0">
          <h1 className="text-2xl font-black tracking-tight text-black truncate">
            {title}
          </h1>
          <p className="text-xs font-semibold text-neutral-600 text-pretty">
            {subtitle}
          </p>
        </div>
      </div>

      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
