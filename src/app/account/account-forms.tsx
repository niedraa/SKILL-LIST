"use client";

import { useActionState, useState, useTransition } from "react";
import { toast } from "sonner";
import { createToken, revokeToken, updateProfile } from "@/app/actions/account";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/field";
import { CopyButton } from "@/components/ui/copy-button";
import { useLocale } from "@/i18n/locale";

export function ProfileForm({ name, bio, email }: { name: string; bio: string; email: string }) {
  const [state, action, pending] = useActionState(updateProfile, {});
  const { t } = useLocale();
  return (
    <form action={action} className="space-y-4">
      <div>
        <Label htmlFor="name">{t("account.displayName")}</Label>
        <Input id="name" name="name" defaultValue={name} required maxLength={80} />
      </div>
      <div>
        <Label htmlFor="email">{t("auth.email")}</Label>
        <Input id="email" value={email} disabled readOnly />
      </div>
      <div>
        <Label htmlFor="bio" hint={t("account.bioHint")}>
          {t("account.bio")}
        </Label>
        <Textarea id="bio" name="bio" defaultValue={bio} maxLength={280} rows={3} placeholder={t("account.bioPlaceholder")} />
      </div>
      <div className="flex items-center gap-3">
        <Button type="submit" loading={pending}>
          {t("account.save")}
        </Button>
        {state.ok && <span className="text-sm text-emerald-700">{t("account.saved")}</span>}
        {state.error && <span className="text-sm">{state.error}</span>}
      </div>
    </form>
  );
}

type Token = { id: string; name: string; prefix: string; createdAt: string; lastUsedAt: string | null };

export function TokenManager({ tokens, origin }: { tokens: Token[]; origin: string }) {
  const [name, setName] = useState("");
  const [fresh, setFresh] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const { t } = useLocale();
  return (
    <div className="space-y-4">
      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          start(async () => {
            const res = await createToken(name || "CLI");
            if (res.error) toast.error(res.error);
            else {
              setFresh(res.token!);
              setName("");
            }
          });
        }}
      >
        <Input value={name} onChange={(e) => setName(e.target.value)} placeholder={t("account.tokenPlaceholder")} maxLength={60} aria-label={t("account.tokenName")} />
        <Button type="submit" loading={pending} className="h-11 shrink-0">
          {t("account.create")}
        </Button>
      </form>
      {fresh && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4" data-testid="new-token">
          <div className="text-sm font-medium">{t("account.copyNow")}</div>
          <div className="mt-2 flex items-center gap-2 rounded-xl bg-bg-elev px-3 py-2">
            <code className="flex-1 truncate font-mono text-xs">{fresh}</code>
            <CopyButton value={fresh} />
          </div>
          <div className="mt-3 text-xs text-muted">{t("account.usage")}</div>
          <div className="mt-1 flex items-center gap-2 rounded-xl bg-bg-elev px-3 py-2">
            <code className="flex-1 truncate font-mono text-[11px]">{`curl -H "Authorization: Bearer ${fresh}" ${origin}/api/v1/skills/<slug>/download -o skill.zip`}</code>
            <CopyButton value={`curl -H "Authorization: Bearer ${fresh}" ${origin}/api/v1/skills/<slug>/download -o skill.zip`} />
          </div>
        </div>
      )}
      {tokens.length > 0 && (
        <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border">
          {tokens.map((tk) => (
            <li key={tk.id} className="flex items-center gap-3 px-4 py-3 text-sm">
              <div className="min-w-0 flex-1">
                <div className="font-medium">{tk.name}</div>
                <div className="font-mono text-xs text-muted">
                  {tk.prefix}… · {t("account.created", { date: tk.createdAt })} · {tk.lastUsedAt ? t("account.lastUsed", { date: tk.lastUsedAt }) : t("account.neverUsed")}
                </div>
              </div>
              <button
                onClick={() => start(async () => void (await revokeToken(tk.id), toast(t("account.revoked"))))}
                className="rounded-full px-3 py-1 text-[13px] text-muted transition-colors hover:bg-bg-sunken hover:text-fg"
                aria-label={t("account.revokeAria", { name: tk.name })}
              >
                {t("account.revoke")}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
