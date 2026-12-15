"use client";

import { X } from "lucide-react";
import { motion, useDragControls } from "motion/react";
import { Dialog } from "radix-ui";
import { useRef, type ReactNode } from "react";
import { useThemeScope } from "@/components/theme/ThemeScope";
import { Perforation } from "./Perforation";

export interface BottomSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: ReactNode;
}

/**
 * A sheet that rises from the bottom edge. Drag the punch-slot handle (or tap the
 * scrim, press Esc, or hit close) to put it away. Focus is trapped while it is open.
 *
 * Radix owns mounting: it keeps the sheet in the DOM until the closing CSS animation ends
 * (see `sheet-out` in globals.css). Motion is used only for the drag gesture.
 */
export function BottomSheet({
  open,
  onOpenChange,
  title,
  description,
  children,
}: BottomSheetProps) {
  const controls = useDragControls();
  const scope = useThemeScope();
  // Whatever had focus when the sheet opened (usually the button that opened it). Radix only
  // restores focus on its own, so the opener has to be remembered here.
  const openerRef = useRef<HTMLElement | null>(null);

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay
          data-theme={scope}
          className="fixed inset-0 z-80 bg-scrim/55 data-[state=closed]:animate-[fade-out_200ms_linear_forwards] data-[state=open]:animate-[fade-in_200ms_linear]"
        />
        <Dialog.Content
          asChild
          {...(description ? {} : { "aria-describedby": undefined })}
          onOpenAutoFocus={() => {
            openerRef.current =
              document.activeElement instanceof HTMLElement ? document.activeElement : null;
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            openerRef.current?.focus();
          }}
        >
          <motion.div
            data-theme={scope}
            className="fixed inset-x-0 bottom-0 z-90 mx-auto flex max-h-[88dvh] w-full max-w-xl flex-col rounded-t-xs border-[1.5px] border-b-0 border-ink bg-paper text-ink data-[state=closed]:animate-[sheet-out_250ms_var(--ease-ticket)_forwards] data-[state=open]:animate-[sheet-in_250ms_var(--ease-ticket)]"
            drag="y"
            dragControls={controls}
            dragListener={false}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.5 }}
            onDragEnd={(_event, info) => {
              if (info.offset.y > 96 || info.velocity.y > 600) onOpenChange(false);
            }}
          >
            <div
              onPointerDown={(event) => controls.start(event)}
              className="grid h-11 shrink-0 cursor-grab touch-none place-items-center active:cursor-grabbing"
            >
              {/* The punch slot: where the conductor's punch would go. */}
              <span
                aria-hidden
                className="h-2.5 w-14 rounded-full border-[1.5px] border-ink bg-paper-2"
              />
            </div>
            <div className="flex items-start justify-between gap-4 px-5 pb-3">
              <div>
                <Dialog.Title className="font-headline text-2xl">{title}</Dialog.Title>
                {description ? (
                  <Dialog.Description className="mt-1 text-sm text-ink-2">
                    {description}
                  </Dialog.Description>
                ) : null}
              </div>
              <Dialog.Close
                aria-label="Close"
                className="-mt-1 -mr-2 grid size-11 shrink-0 place-items-center rounded-xs text-ink hover:bg-paper-2"
              >
                <X aria-hidden strokeWidth={1.75} className="size-5" />
              </Dialog.Close>
            </div>
            <Perforation className="shrink-0 px-5" />
            <div className="overflow-y-auto overscroll-contain px-5 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
              {children}
            </div>
          </motion.div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
