import { getCurrentUser } from "@/lib/auth";
import { getUserState, parsePatch, saveUserState } from "@/lib/user-state";
import { rateLimit } from "@/lib/rate-limit";

const headers = { "Cache-Control": "private, no-store" };

/** The signed-in user's synced state (cart, wishlist, recently viewed, language, currency). */
export async function GET() {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "unauthorized" }, { status: 401, headers });
  return Response.json(await getUserState(user.id), { headers });
}

export async function PUT(req: Request) {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "unauthorized" }, { status: 401, headers });
  if (process.env.DISABLE_RATE_LIMIT !== "true" && !rateLimit(`state:${user.id}`, 120, 60_000).ok) return Response.json({ error: "rate_limited" }, { status: 429, headers });
  const body = await req.json().catch(() => null);
  const patch = parsePatch(body);
  if (!Object.keys(patch).length) return Response.json({ error: "empty" }, { status: 400, headers });
  return Response.json(await saveUserState(user.id, patch), { headers });
}
