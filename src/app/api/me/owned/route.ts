import { getCurrentUser } from "@/lib/auth";
import { getOwnedSlugs } from "@/lib/purchases";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return Response.json({ owned: [] }, { headers: { "Cache-Control": "private, no-store" } });
  return Response.json({ owned: await getOwnedSlugs(user.id) }, { headers: { "Cache-Control": "private, no-store" } });
}
