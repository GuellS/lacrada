import { NextResponse } from "next/server";
import { createCarta } from "@/lib/letters/service";
import type { LetterDraft } from "@/lib/letter/types";
import { getClientIp, rateLimit, rateLimitResponse } from "@/lib/rate-limit";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rl = rateLimit({ key: `letters:create:${ip}`, limit: 30, windowMs: 60 * 60 * 1000 });
  if (!rl.ok) return rateLimitResponse(rl.resetAt);
  try {
    const body = (await request.json()) as {
      plantilla?: string;
      contenido?: LetterDraft;
      plan?: "esencial" | "especial" | "prueba";
      email?: string | null;
    };

    if (!body.plantilla || !body.contenido) {
      return NextResponse.json({ error: "Faltan datos de la carta." }, { status: 400 });
    }

    const result = await createCarta({
      plantilla: body.plantilla,
      contenido: body.contenido,
      plan: body.plan,
      email: body.email ?? null,
    });

    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Error al crear la carta.";
    const status = message.includes("Supabase no está configurado") ? 503 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
