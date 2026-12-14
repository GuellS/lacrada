import { NextResponse } from "next/server";
import { getCartaByIdForEdit, updateCarta } from "@/lib/letters/service";
import type { LetterDraft } from "@/lib/letter/types";
import { getClientIp, rateLimit, rateLimitResponse } from "@/lib/rate-limit";

function getToken(request: Request) {
  const auth = request.headers.get("authorization") || "";
  if (auth.toLowerCase().startsWith("bearer ")) return auth.slice(7).trim();
  return null;
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const ip = getClientIp(request);
    const rl = rateLimit({ key: `letters:get:${ip}`, limit: 120, windowMs: 10 * 60 * 1000 });
    if (!rl.ok) return rateLimitResponse(rl.resetAt);
    const { id } = await params;
    const token = getToken(request);
    if (!token) return NextResponse.json({ error: "No autorizado." }, { status: 401 });

    const carta = await getCartaByIdForEdit(id, token);
    if (!carta) return NextResponse.json({ error: "No encontrada." }, { status: 404 });

    // Never return token hash.
    const { token_edicion_hash: _hash, ...safe } = carta;
    void _hash;
    return NextResponse.json({ carta: safe });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Error al cargar la carta.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const ip = getClientIp(request);
    const rl = rateLimit({ key: `letters:patch:${ip}`, limit: 120, windowMs: 10 * 60 * 1000 });
    if (!rl.ok) return rateLimitResponse(rl.resetAt);
    const { id } = await params;
    const token = getToken(request);
    if (!token) return NextResponse.json({ error: "No autorizado." }, { status: 401 });

    const body = (await request.json()) as {
      contenido?: LetterDraft;
      plan?: "esencial" | "especial" | "prueba";
      email?: string | null;
    };
    if (!body.contenido) {
      return NextResponse.json({ error: "Falta el contenido." }, { status: 400 });
    }

    const carta = await updateCarta({
      cartaId: id,
      editToken: token,
      contenido: body.contenido,
      plan: body.plan,
      email: body.email ?? null,
    });

    return NextResponse.json({ carta });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Error al guardar la carta.";
    const status = message.includes("No autorizado") ? 401 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
