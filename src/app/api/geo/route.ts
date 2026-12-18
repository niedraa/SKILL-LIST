/** Visitor country from the edge (Cloudflare `cf-ipcountry`, Vercel `x-vercel-ip-country`). Used to pick a currency. */
export function GET(req: Request) {
  const raw = req.headers.get("cf-ipcountry") ?? req.headers.get("x-vercel-ip-country") ?? "";
  const country = /^[A-Z]{2}$/.test(raw) && raw !== "XX" && raw !== "T1" ? raw : null;
  return Response.json({ country }, { headers: { "Cache-Control": "private, no-store" } });
}
