import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin";
import { adminFindCartas } from "@/lib/letters/service";
import { getClientIp, rateLimit, rateLimitResponse } from "@/lib/rate-limit";

export async function GET(request: Request) {
  const denied = requireAdmin(request);
  if (denied) return denied;

  const ip = getClientIp(request);
  const rl = rateLimit({ key: `admin:list:${ip}`, limit: 60, windowMs: 10 * 60 * 1000 });
  if (!rl.ok) return rateLimitResponse(rl.resetAt);

  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get("q") || "";
    const cartas = await adminFindCartas(q);
    return NextResponse.json({ cartas });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Error al buscar cartas.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
