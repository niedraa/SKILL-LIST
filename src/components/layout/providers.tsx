"use client";

import { Toaster } from "sonner";
import { CommandPaletteProvider } from "./command-palette";
import { CartDrawer } from "./cart-drawer";
import { LocaleProvider } from "@/i18n/locale";
import { StateSync } from "./state-sync";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LocaleProvider>
    <CommandPaletteProvider>
      {children}
      <CartDrawer />
      <StateSync />
      <Toaster
        theme="light"
        position="bottom-right"
        toastOptions={{ classNames: { toast: "!rounded-2xl !border !border-border !bg-bg-elev !text-fg !shadow-lg !font-sans", description: "!text-muted", actionButton: "!rounded-full !bg-fg !text-bg" } }}
      />
    </CommandPaletteProvider>
    </LocaleProvider>
  );
}
