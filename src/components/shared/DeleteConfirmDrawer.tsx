"use client";

import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { AlertTriangle } from "lucide-react";

interface DeleteConfirmDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  confirmLabel: string;
  isDeleting: boolean;
  onConfirm: () => void;
  preview?: React.ReactNode;
}

/**
 * Drawer konfirmasi penghapusan Neobrutalisme terpadu dengan preview item.
 */
export function DeleteConfirmDrawer({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel,
  isDeleting,
  onConfirm,
  preview,
}: DeleteConfirmDrawerProps) {
  return (
    <Drawer
      open={open}
      onOpenChange={(nextOpen) => {
        if (!isDeleting) onOpenChange(nextOpen);
      }}
    >
      <DrawerContent className="mx-auto max-w-md rounded-t-3xl border-2 border-black bg-white shadow-[0_-4px_0px_0px_#000]">
        <DrawerHeader className="text-left px-5 pt-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-black bg-rose-200 text-rose-950 shadow-[2px_2px_0px_#000] mb-2">
            <AlertTriangle className="h-6 w-6" strokeWidth={2.5} />
          </div>
          <DrawerTitle className="text-xl font-black text-black tracking-tight">
            {title}
          </DrawerTitle>
          <DrawerDescription className="text-xs font-bold text-neutral-800">
            {description}
          </DrawerDescription>
        </DrawerHeader>

        {preview && (
          <div className="px-5 py-2">
            <div className="rounded-xl border-2 border-black bg-neutral-100 p-3.5 shadow-[2px_2px_0px_#000] space-y-1.5">
              {preview}
            </div>
          </div>
        )}

        <DrawerFooter className="px-5 pt-3 pb-6 flex flex-col gap-2">
          <Button
            type="button"
            disabled={isDeleting}
            onClick={onConfirm}
            className="rounded-xl h-11 font-black text-base bg-rose-400 hover:bg-rose-500 text-black border-2 border-black shadow-[3px_3px_0px_0px_#000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none cursor-pointer"
          >
            {isDeleting ? "Menghapus..." : confirmLabel}
          </Button>
          <DrawerClose
            render={
              <Button
                type="button"
                variant="outline"
                disabled={isDeleting}
                className="rounded-xl w-full h-10 font-black text-black border-2 border-black bg-white shadow-[2px_2px_0px_0px_#000] active:translate-x-[1.5px] active:translate-y-[1.5px] active:shadow-none cursor-pointer"
              >
                Batal
              </Button>
            }
          />
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
