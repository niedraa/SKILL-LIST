import "server-only";
import { site } from "./config";

type Mail = { to: string; subject: string; html: string; text: string };

/** Sends transactional email through Resend when configured, otherwise logs it (dev). */
export async function sendEmail(mail: Mail): Promise<{ delivered: boolean }> {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    if (process.env.NODE_ENV !== "test") console.info(`[email:dev] to=${mail.to} subject="${mail.subject}"\n${mail.text}`);
    return { delivered: false };
  }
  const { Resend } = await import("resend");
  const resend = new Resend(key);
  const from = process.env.EMAIL_FROM ?? `${site.name} <noreply@${new URL(site.url).hostname}>`;
  const { error } = await resend.emails.send({ from, ...mail });
  if (error) {
    console.error("[email] failed", error);
    return { delivered: false };
  }
  return { delivered: true };
}

export function layout(title: string, inner: string) {
  return `<!doctype html><html><body style="margin:0;background:#0b0b10;font-family:Inter,Segoe UI,Arial,sans-serif;color:#e7e7ee">
  <div style="max-width:560px;margin:0 auto;padding:40px 24px">
    <div style="font-weight:700;font-size:18px;letter-spacing:-.02em;margin-bottom:24px">◆ ${site.name}</div>
    <div style="background:#13131b;border:1px solid #23232f;border-radius:16px;padding:28px">
      <h1 style="font-size:20px;margin:0 0 12px">${title}</h1>${inner}
    </div>
    <p style="color:#77778a;font-size:12px;margin-top:24px">${site.name} · ${site.tagline}</p>
  </div></body></html>`;
}

export function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}
