"use client";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "motion/react";
import { X } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

export function Sheet({ open, onOpenChange, title, side = "right", children, className }: { open: boolean; onOpenChange: (o: boolean) => void; title: string; side?: "right" | "full" | "bottom"; children: React.ReactNode; className?: string }) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild>
              <motion.div className="fixed inset-0 z-[400] bg-ink/50 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
            </Dialog.Overlay>
            <Dialog.Content asChild aria-describedby={undefined}>
              <motion.div
                className={cn("fixed z-[410] flex flex-col bg-ivory text-ink shadow-2xl", side === "right" ? "inset-y-0 right-0 w-full max-w-md" : side === "bottom" ? "inset-x-0 bottom-0 max-h-[88dvh] rounded-t-[20px] pb-[env(safe-area-inset-bottom)]" : "inset-0", className)}
                initial={side === "right" ? { x: "100%" } : side === "bottom" ? { y: "100%" } : { opacity: 0, y: -20 }}
                animate={side === "right" ? { x: 0 } : side === "bottom" ? { y: 0 } : { opacity: 1, y: 0 }}
                exit={side === "right" ? { x: "100%" } : side === "bottom" ? { y: "100%" } : { opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex items-center justify-between px-6 py-5">
                  <Dialog.Title className="font-display text-xl">{title}</Dialog.Title>
                  <Dialog.Close className="grid size-11 place-items-center rounded-full border border-line transition-colors hover:bg-ink hover:text-ivory" aria-label="Close"><X className="size-5" /></Dialog.Close>
                </div>
                {children}
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
