import { resolveCaller } from "@/lib/api-auth";
import { rateLimit } from "@/lib/rate-limit";
import { handleRpc, type RpcRequest, type RpcResponse } from "@/lib/mcp/server";
import { site } from "@/lib/config";

/**
 * POST /api/mcp — Yoda Skills MCP server (Streamable HTTP transport, JSON responses, stateless).
 * Auth: `Authorization: Bearer skl_…` (Account → API tokens).
 */
export async function POST(req: Request) {
  if (!/^Bearer\s+skl_/.test(req.headers.get("authorization") ?? ""))
    return Response.json(
      { jsonrpc: "2.0", id: null, error: { code: -32001, message: `Unauthorized: create an API token at ${site.url}/account and send it as "Authorization: Bearer skl_…".` } },
      { status: 401, headers: { "WWW-Authenticate": 'Bearer realm="Yoda Skills MCP"' } },
    );
  const caller = await resolveCaller(req);
  if (!caller) return Response.json({ jsonrpc: "2.0", id: null, error: { code: -32001, message: "Invalid or revoked API token." } }, { status: 401, headers: { "WWW-Authenticate": 'Bearer realm="Yoda Skills MCP", error="invalid_token"' } });

  const limited = rateLimit(`mcp:${caller.user.id}`, 120, 60_000);
  if (!limited.ok) return Response.json({ jsonrpc: "2.0", id: null, error: { code: -32029, message: "Rate limited" } }, { status: 429, headers: { "Retry-After": String(limited.retryAfter) } });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }, { status: 400 });
  }
  const batch = Array.isArray(body);
  const msgs = (batch ? body : [body]) as RpcRequest[];
  if (!msgs.length || msgs.length > 20) return Response.json({ jsonrpc: "2.0", id: null, error: { code: -32600, message: "Invalid Request" } }, { status: 400 });

  const out: RpcResponse[] = [];
  for (const m of msgs) {
    try {
      const r = await handleRpc(caller.user, m);
      if (r) out.push(r);
    } catch (e) {
      console.error("[mcp]", e);
      out.push({ jsonrpc: "2.0", id: (m as RpcRequest)?.id ?? null, error: { code: -32603, message: "Internal error" } });
    }
  }
  if (!out.length) return new Response(null, { status: 202 });
  return Response.json(batch ? out : out[0], { headers: { "Cache-Control": "no-store" } });
}

export function GET() {
  // No server-initiated stream: this server answers each POST with a JSON response.
  return new Response("Method Not Allowed", { status: 405, headers: { Allow: "POST" } });
}

export function DELETE() {
  return new Response("Method Not Allowed", { status: 405, headers: { Allow: "POST" } });
}
