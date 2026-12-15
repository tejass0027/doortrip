"use client";

import { CircleAlert, CircleCheck, Info, X } from "lucide-react";
import { Toast as RadixToast } from "radix-ui";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";
import { useThemeScope } from "@/components/theme/ThemeScope";

export type ToastTone = "info" | "success" | "alert";

export interface ToastInput {
  title: string;
  description?: string;
  tone?: ToastTone;
  /** A small mono tag, e.g. "Live" or "Approx". */
  code?: string;
  /** Milliseconds before it leaves by itself. Use Infinity to keep it until dismissed. */
  duration?: number;
}

interface ToastItem extends ToastInput {
  id: number;
  open: boolean;
}

interface ToastApi {
  toast: (input: ToastInput) => void;
}

const ToastContext = createContext<ToastApi | null>(null);

const toneStyles: Record<ToastTone, { bar: string; Icon: typeof Info }> = {
  info: { bar: "bg-ink", Icon: Info },
  success: { bar: "bg-railway", Icon: CircleCheck },
  alert: { bar: "bg-alert", Icon: CircleAlert },
};

export function useToast(): ToastApi {
  const api = useContext(ToastContext);
  if (!api) throw new Error("useToast must be used inside <ToastProvider>");
  return api;
}

/**
 * `placement="screen"` pins toasts to the bottom of the screen (the app).
 * `placement="container"` pins them inside the nearest `relative` box (the /design page).
 */
export function ToastProvider({
  children,
  placement = "screen",
}: {
  children: ReactNode;
  placement?: "screen" | "container";
}) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const nextId = useRef(0);
  const scope = useThemeScope();

  const toast = useCallback((input: ToastInput) => {
    nextId.current += 1;
    const id = nextId.current;
    setItems((current) => [...current, { ...input, id, open: true }]);
  }, []);

  const close = useCallback((id: number) => {
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, open: false } : item)),
    );
    // Let the exit animation play, then forget it.
    window.setTimeout(() => setItems((current) => current.filter((item) => item.id !== id)), 300);
  }, []);

  const api = useMemo<ToastApi>(() => ({ toast }), [toast]);

  return (
    <ToastContext value={api}>
      <RadixToast.Provider swipeDirection="down" duration={5000}>
        {children}
        {items.map((item) => {
          const { bar, Icon } = toneStyles[item.tone ?? "info"];
          return (
            <RadixToast.Root
              key={item.id}
              open={item.open}
              duration={item.duration}
              onOpenChange={(open) => {
                if (!open) close(item.id);
              }}
              data-theme={scope}
              className="relative flex overflow-hidden rounded-xs border-[1.5px] border-ink bg-paper text-ink shadow-stamp data-[state=closed]:animate-[toast-out_150ms_ease-in_forwards] data-[state=open]:animate-[toast-in_200ms_var(--ease-ticket)] data-[swipe=move]:translate-y-(--radix-toast-swipe-move-y)"
            >
              <span aria-hidden className={cn("w-2 shrink-0", bar)} />
              <div className="flex min-w-0 flex-1 items-start gap-3 py-3 pr-1 pl-3">
                <Icon aria-hidden strokeWidth={1.75} className="mt-0.5 size-5 shrink-0" />
                <div className="min-w-0 flex-1">
                  {item.code ? (
                    <p className="label-caps figures mb-0.5 text-ink-3">{item.code}</p>
                  ) : null}
                  <RadixToast.Title className="text-base font-semibold">
                    {item.title}
                  </RadixToast.Title>
                  {item.description ? (
                    <RadixToast.Description className="text-sm text-ink-2">
                      {item.description}
                    </RadixToast.Description>
                  ) : null}
                </div>
                <RadixToast.Close
                  aria-label="Dismiss"
                  className="grid size-11 shrink-0 place-items-center rounded-xs text-ink hover:bg-paper-2"
                >
                  <X aria-hidden strokeWidth={1.75} className="size-4" />
                </RadixToast.Close>
              </div>
            </RadixToast.Root>
          );
        })}
        <RadixToast.Viewport
          data-theme={scope}
          label="Notifications"
          className={cn(
            "m-0 flex list-none flex-col gap-2 p-0 outline-none",
            // On screen a toast sits above sheets (z-95 > the sheet's z-90). Held inside a
            // demo box it stays low, so it never paints over a sheet opened from the page.
            placement === "screen"
              ? "fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-95 sm:inset-x-auto sm:right-5 sm:bottom-5 sm:w-96"
              : "absolute inset-x-3 bottom-3 z-10",
          )}
        />
      </RadixToast.Provider>
    </ToastContext>
  );
}
