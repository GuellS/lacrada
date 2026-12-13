import { NextResponse } from "next/server";
import { ensureSupabaseConfigured } from "@/lib/letters/service";
import { dlocalProvider } from "@/lib/payments/dlocal";
import { fulfillVerifiedPayment } from "@/lib/payments/fulfill";

export async function POST(request: Request) {
  try {
    ensureSupabaseConfigured();
    const rawBody = await request.text();
    const verification = await dlocalProvider.verifyWebhook(request, rawBody);

    if (!verification.ok) {
      return NextResponse.json({ error: verification.error || "Firma inválida." }, { status: 400 });
    }

    const result = await fulfillVerifiedPayment("dlocal", verification);
    if (!result.ok) {
      return NextResponse.json({ error: result.error }, { status: result.status });
    }
    return NextResponse.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Error en webhook.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
