"use client";

import { useActionState, useState, useTransition } from "react";
import { KeyRound, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { createToken, revokeToken, updateProfile } from "@/app/actions/account";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/field";
import { CopyButton } from "@/components/ui/copy-button";

export function ProfileForm({ name, bio, email }: { name: string; bio: string; email: string }) {
  const [state, action, pending] = useActionState(updateProfile, {});
  return (
    <form action={action} className="space-y-4">
      <div>
        <Label htmlFor="name">Display name</Label>
        <Input id="name" name="name" defaultValue={name} required maxLength={80} />
      </div>
      <div>
        <Label htmlFor="email">Email</Label>
        <Input id="email" value={email} disabled readOnly />
      </div>
      <div>
        <Label htmlFor="bio" hint="280 max">
          Bio
        </Label>
        <Textarea id="bio" name="bio" defaultValue={bio} maxLength={280} rows={3} placeholder="Blender generalist, 10 years in product viz…" />
      </div>
      <div className="flex items-center gap-3">
        <Button type="submit" loading={pending}>
          Save
        </Button>
        {state.ok && <span className="text-sm text-success">Saved</span>}
        {state.error && <span className="text-sm text-danger">{state.error}</span>}
      </div>
    </form>
  );
}

type Token = { id: string; name: string; prefix: string; createdAt: string; lastUsedAt: string | null };

export function TokenManager({ tokens, origin }: { tokens: Token[]; origin: string }) {
  const [name, setName] = useState("");
  const [fresh, setFresh] = useState<string | null>(null);
  const [pending, start] = useTransition();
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
        <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Token name, e.g. MacBook" maxLength={60} aria-label="Token name" />
        <Button type="submit" loading={pending} className="h-11 shrink-0">
          <KeyRound /> Create
        </Button>
      </form>
      {fresh && (
        <div className="rounded-xl border border-success/30 bg-success/5 p-4" data-testid="new-token">
          <div className="text-sm font-medium text-success">Copy your token now — it won’t be shown again.</div>
          <div className="mt-2 flex items-center gap-2 rounded-lg bg-bg-sunken px-3 py-2">
            <code className="flex-1 truncate font-mono text-xs">{fresh}</code>
            <CopyButton value={fresh} />
          </div>
          <div className="mt-3 text-xs text-muted">Usage:</div>
          <div className="mt-1 flex items-center gap-2 rounded-lg bg-bg-sunken px-3 py-2">
            <code className="flex-1 truncate font-mono text-[11px]">{`curl -H "Authorization: Bearer ${fresh}" ${origin}/api/v1/skills/<slug>/download -o skill.zip`}</code>
            <CopyButton value={`curl -H "Authorization: Bearer ${fresh}" ${origin}/api/v1/skills/<slug>/download -o skill.zip`} />
          </div>
        </div>
      )}
      {tokens.length > 0 && (
        <ul className="divide-y divide-border rounded-xl border border-border">
          {tokens.map((t) => (
            <li key={t.id} className="flex items-center gap-3 px-4 py-3 text-sm">
              <KeyRound className="size-4 text-muted" />
              <div className="min-w-0 flex-1">
                <div className="font-medium">{t.name}</div>
                <div className="font-mono text-xs text-muted">
                  {t.prefix}… · created {t.createdAt} · {t.lastUsedAt ? `last used ${t.lastUsedAt}` : "never used"}
                </div>
              </div>
              <button
                onClick={() => start(async () => void (await revokeToken(t.id), toast("Token revoked")))}
                className="grid size-8 place-items-center rounded-full text-muted hover:bg-danger/10 hover:text-danger"
                aria-label={`Revoke ${t.name}`}
              >
                <Trash2 className="size-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
