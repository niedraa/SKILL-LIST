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
        toastOptions={{ classNames: { toast: "!rounded-none !border !border-fg !bg-bg !text-fg !shadow-none !font-sans", description: "!text-muted", actionButton: "!rounded-none !bg-fg !text-bg" } }}
      />
    </CommandPaletteProvider>
  );
}
