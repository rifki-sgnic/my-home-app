"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Package, ReceiptText, ShoppingCart, Wrench } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Home", href: "/", icon: Home },
  { name: "Stok", href: "/inventory", icon: Package },
  { name: "Belanja", href: "/shopping", icon: ShoppingCart },
  { name: "Tagihan", href: "/bills", icon: ReceiptText },
  { name: "Rawat", href: "/maintenance", icon: Wrench },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-1/2 z-50 w-full max-w-md -translate-x-1/2 border-t-2 border-black bg-white pb-[env(safe-area-inset-bottom)]">
      <div className="flex h-16 items-center justify-around px-1.5">
        {navItems.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              prefetch={true}
              className="group flex flex-1 flex-col items-center justify-center gap-1 py-1.5 min-w-0"
            >
              <div
                className={cn(
                  "nav-pill-press flex h-8 w-11 items-center justify-center rounded-xl",
                  isActive
                    ? "border-2 border-black bg-yellow-300 text-black shadow-[2px_2px_0px_#000]"
                    : "text-neutral-500 hover:text-black",
                )}
              >
                <Icon className="h-4 w-4" strokeWidth={isActive ? 2.8 : 2.2} />
              </div>
              <span
                className={cn(
                  "text-[11px] truncate",
                  isActive
                    ? "font-black text-black"
                    : "font-semibold text-neutral-500",
                )}
              >
                {item.name}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
