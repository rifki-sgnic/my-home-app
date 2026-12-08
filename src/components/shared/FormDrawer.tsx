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
  DrawerTrigger,
} from "@/components/ui/drawer";

interface FormDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  trigger: React.ReactElement;
  title: string;
  description: string;
  onSubmit: (formData: FormData) => void;
  submitLabel: string;
  pendingLabel?: string;
  isPending: boolean;
  error?: string | null;
  children: React.ReactNode;
}

/**
 * Cangkang Drawer formulir Neobrutalisme standar untuk seluruh fitur tambah & edit.
 */
export function FormDrawer({
  open,
  onOpenChange,
  trigger,
  title,
  description,
  onSubmit,
  submitLabel,
  pendingLabel = "Menyimpan...",
  isPending,
  error,
  children,
}: FormDrawerProps) {
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerTrigger render={trigger} />

      <DrawerContent className="mx-auto max-w-md rounded-t-3xl border-2 border-black bg-white shadow-[0_-4px_0px_0px_#000]">
        <DrawerHeader className="text-left px-5 pt-4">
          <DrawerTitle className="text-xl font-black tracking-tight text-black">
            {title}
          </DrawerTitle>
          <DrawerDescription className="text-xs font-bold text-neutral-800">
            {description}
          </DrawerDescription>
        </DrawerHeader>

        <form action={onSubmit} className="space-y-4 px-5 py-2">
          {children}

          {error && (
            <p className="text-xs font-black text-rose-700 bg-rose-100 p-2.5 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000]">
              {error}
            </p>
          )}

          <DrawerFooter className="px-0 pt-2 pb-6">
            <Button
              type="submit"
              disabled={isPending}
              className="rounded-xl h-11 font-black text-base bg-emerald-400 hover:bg-emerald-300 text-black border-2 border-black shadow-[3px_3px_0px_0px_#000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none cursor-pointer"
            >
              {isPending ? pendingLabel : submitLabel}
            </Button>
            <DrawerClose
              render={
                <Button
                  type="button"
                  variant="outline"
                  className="rounded-xl w-full h-10 font-black text-black border-2 border-black bg-white shadow-[2px_2px_0px_0px_#000] active:translate-x-[1.5px] active:translate-y-[1.5px] active:shadow-none cursor-pointer"
                >
                  Batal
                </Button>
              }
            />
          </DrawerFooter>
        </form>
      </DrawerContent>
    </Drawer>
  );
}
