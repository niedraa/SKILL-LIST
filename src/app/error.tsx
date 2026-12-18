"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/i18n/locale";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const { t } = useLocale();
  useEffect(() => console.error(error), [error]);
  return (
    <div className="container-page grid min-h-[60vh] place-items-center py-20 text-center">
      <div className="flex flex-col items-center">
        <span className="eyebrow">{t("errors.errorEyebrow")}</span>
        <h1 className="mt-4 text-[clamp(1.8rem,4vw,2.6rem)] font-semibold tracking-[-0.04em]">{t("errors.errorTitle")}</h1>
        <p className="mt-3 text-[16px] text-muted">{t("errors.errorBody")}</p>
        {error.digest && <p className="mt-2 font-mono text-xs text-muted">ref {error.digest}</p>}
        <Button size="lg" className="mt-7" onClick={reset}>
          {t("errors.retry")}
        </Button>
      </div>
    </div>
  );
}
