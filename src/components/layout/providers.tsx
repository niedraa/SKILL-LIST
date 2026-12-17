"use client";

import { Toaster } from "sonner";
import { CommandPaletteProvider } from "./command-palette";
import { useIsDark } from "./theme";

export function Providers({ children }: { children: React.ReactNode }) {
  const dark = useIsDark();
  return (
    <CommandPaletteProvider>
      {children}
      <Toaster
        theme={dark ? "dark" : "light"}
        position="bottom-right"
        toastOptions={{ classNames: { toast: "!rounded-2xl !border-border-strong !bg-bg-elev !text-fg !shadow-2xl", description: "!text-muted" } }}
      />
    </CommandPaletteProvider>
  );
}
