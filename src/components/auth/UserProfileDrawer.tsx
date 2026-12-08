"use client";

import { logout } from "@/actions/auth";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { LogOut, ShieldCheck } from "lucide-react";
import { useState, useTransition } from "react";

interface UserProfileDrawerProps {
  email: string;
  displayName: string;
  initial: string;
}

/**
 * Tombol avatar di header yang membuka drawer profil keluarga & aksi logout.
 */
export function UserProfileDrawer({
  email,
  displayName,
  initial,
}: UserProfileDrawerProps) {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleLogout() {
    startTransition(async () => {
      await logout();
    });
  }

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger
        render={
          <button
            type="button"
            title={`Akun: ${email}`}
            aria-label={`Buka menu akun ${displayName}`}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center cursor-pointer rounded-xl active:translate-x-[1.5px] active:translate-y-[1.5px] transition-all"
          >
            <Avatar className="h-8 w-8 rounded-xl border-2 border-black shadow-[2px_2px_0px_#000]">
              <AvatarFallback className="bg-cyan-200 text-xs font-black text-black rounded-xl">
                {initial}
              </AvatarFallback>
            </Avatar>
          </button>
        }
      />

      <DrawerContent className="mx-auto max-w-md rounded-t-3xl border-2 border-black bg-white shadow-[0_-4px_0px_0px_#000]">
        <DrawerHeader className="text-left px-5 pt-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-black bg-cyan-200 text-lg font-black text-black shadow-[2px_2px_0px_#000]">
              {initial}
            </div>
            <div className="min-w-0">
              <DrawerTitle className="text-xl font-black text-black tracking-tight truncate">
                {displayName}
              </DrawerTitle>
              <DrawerDescription className="text-xs font-bold text-neutral-700 truncate">
                {email}
              </DrawerDescription>
            </div>
          </div>
        </DrawerHeader>

        <div className="px-5 py-2">
          <div className="flex items-center gap-2 rounded-xl border-2 border-black bg-emerald-100 p-3 shadow-[2px_2px_0px_#000]">
            <ShieldCheck
              className="h-4 w-4 shrink-0 text-emerald-900"
              strokeWidth={2.5}
            />
            <span className="text-xs font-black text-emerald-950">
              Anggota Keluarga • Sesi Aktif
            </span>
          </div>
        </div>

        <DrawerFooter className="px-5 pt-3 pb-6 flex flex-col gap-2">
          <Button
            type="button"
            disabled={isPending}
            onClick={handleLogout}
            className="rounded-xl h-11 font-black text-base bg-rose-400 hover:bg-rose-500 text-black border-2 border-black shadow-[3px_3px_0px_0px_#000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none cursor-pointer gap-2"
          >
            <LogOut className="h-4 w-4" strokeWidth={3} />
            {isPending ? "Keluar..." : "Keluar dari Akun"}
          </Button>
          <DrawerClose
            render={
              <Button
                type="button"
                variant="outline"
                disabled={isPending}
                className="rounded-xl w-full h-10 font-black text-black border-2 border-black bg-white shadow-[2px_2px_0px_0px_#000] active:translate-x-[1.5px] active:translate-y-[1.5px] active:shadow-none cursor-pointer"
              >
                Tutup
              </Button>
            }
          />
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
