import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface EmptyStateCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: ReactNode;
  iconBgClassName?: string;
  className?: string;
}

/**
 * Shared Neobrutalist empty-state card with an icon badge, bold heading,
 * helper description, and optional action slot.
 */
export function EmptyStateCard({
  icon: Icon,
  title,
  description,
  action,
  iconBgClassName = "bg-amber-300",
  className,
}: EmptyStateCardProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-2xl border-2 border-black bg-white p-8 text-center shadow-[4px_4px_0px_#000]",
        className,
      )}
    >
      <div
        className={cn(
          "mb-3 flex h-12 w-12 items-center justify-center rounded-xl border-2 border-black shadow-[2px_2px_0px_#000]",
          iconBgClassName,
        )}
      >
        <Icon className="h-6 w-6 text-black" strokeWidth={2.5} />
      </div>
      <h3 className="text-base font-black text-black">{title}</h3>
      <p className="mt-1 max-w-xs text-xs font-bold text-neutral-600 text-balance">
        {description}
      </p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
