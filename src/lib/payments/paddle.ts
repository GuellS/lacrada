import crypto from "crypto";
import type { PaymentProvider, CheckoutInput, CheckoutResult, WebhookVerification, PaymentStatus } from "./types";
import { getPaddlePriceId } from "./config";

function paddleApiBase() {
  return process.env.PADDLE_ENV === "production"
    ? "https://api.paddle.com"
    : "https://sandbox-api.paddle.com";
}

function paddleApiKey() {
  const key = process.env.PADDLE_API_KEY;
  if (!key) throw new Error("Falta PADDLE_API_KEY.");
  return key;
}

function paddleWebhookSecret() {
  const secret = process.env.PADDLE_WEBHOOK_SECRET;
  if (!secret) throw new Error("Falta PADDLE_WEBHOOK_SECRET.");
  return secret;
}

function parseSignature(header: string | null): { ts: string; h1: string } | null {
  if (!header) return null;
  const parts = header.split(";").map((p) => p.trim());
  const ts = parts.find((p) => p.startsWith("ts="))?.slice(3);
  const h1 = parts.find((p) => p.startsWith("h1="))?.slice(3);
  if (!ts || !h1) return null;
  return { ts, h1 };
}

function verifyPaddleSignature(rawBody: string, header: string | null): boolean {
  const parsed = parseSignature(header);
  if (!parsed) return false;
  const secret = paddleWebhookSecret();
  const payload = `${parsed.ts}:${rawBody}`;
  const computed = crypto.createHmac("sha256", secret).update(payload).digest("hex");
  try {
    const a = Buffer.from(computed, "hex");
    const b = Buffer.from(parsed.h1, "hex");
    if (a.length !== b.length) return false;
    return crypto.timingSafeEqual(a, b);
  } catch {
    return false;
  }
}

export const paddleProvider: PaymentProvider = {
  name: "paddle",

  async createCheckout(input: CheckoutInput): Promise<CheckoutResult> {
    if (input.planId === "prueba") {
      throw new Error("El plan de prueba no usa Paddle.");
    }
    const priceId = getPaddlePriceId(input.planId);
    const apiKey = paddleApiKey();

    // Create a Paddle Billing transaction server-side. Price is resolved server-side.
    const res = await fetch(`${paddleApiBase()}/transactions`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        items: [{ price_id: priceId, quantity: 1 }],
        collection_mode: "automatic",
        currency_code: "USD",
        custom_data: {
          carta_id: input.cartaId,
          referencia: input.reference,
          plan_id: input.planId,
        },
        // Reference for idempotency/lookup
        checkout: {
          url: input.successUrl,
        },
      }),
    });

    const data = (await res.json()) as {
      data?: { id?: string; checkout?: { url?: string } };
      error?: { detail?: string; message?: string };
    };

    if (!res.ok || !data.data?.id) {
      const msg = data.error?.detail || data.error?.message || "No se pudo crear el pago con Paddle.";
      throw new Error(msg);
    }

    return {
      provider: "paddle",
      checkoutId: data.data.id,
      checkoutUrl: data.data.checkout?.url,
      clientToken: process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN,
    };
  },

  async verifyWebhook(request: Request, rawBody: string): Promise<WebhookVerification> {
    const signature = request.headers.get("paddle-signature");
    const ok = verifyPaddleSignature(rawBody, signature);
    if (!ok) return { ok: false, error: "Firma inválida." };

    let payload: unknown;
    try {
      payload = JSON.parse(rawBody);
    } catch {
      return { ok: false, error: "JSON inválido." };
    }

    const obj = (payload && typeof payload === "object" ? payload : {}) as Record<string, unknown>;
    const data = (obj.data && typeof obj.data === "object" ? obj.data : {}) as Record<string, unknown>;

    const eventType = typeof obj.event_type === "string" ? obj.event_type : undefined;
    const eventId = typeof obj.event_id === "string" ? obj.event_id : undefined;

    // We care about completed/paid transactions.
    const statusRaw = typeof data.status === "string" ? data.status : undefined;
    let status: WebhookVerification["status"] = "pending";
    if (statusRaw === "completed" || statusRaw === "paid" || statusRaw === "billed") status = "approved";
    else if (statusRaw === "canceled" || statusRaw === "past_due") status = "failed";

    // Also handle transaction.completed event type
    if (eventType === "transaction.completed") status = "approved";
    if (eventType === "transaction.payment_failed") status = "failed";

    const custom = (data.custom_data && typeof data.custom_data === "object" ? data.custom_data : {}) as Record<string, unknown>;
    const reference =
      typeof custom.referencia === "string"
        ? custom.referencia
        : typeof custom.carta_id === "string"
          ? custom.carta_id
          : undefined;

    // Amount/currency from Paddle (minor units as string in totals)
    const details = (data.details && typeof data.details === "object" ? data.details : {}) as Record<string, unknown>;
    const totals = (details.totals && typeof details.totals === "object" ? details.totals : {}) as Record<string, unknown>;
    const total = totals.total;
    const currency = typeof data.currency_code === "string" ? data.currency_code : undefined;
    const amount = typeof total === "string" ? Number(total) : typeof total === "number" ? total : undefined;

    return {
      ok: true,
      eventId,
      eventType,
      reference,
      transactionId: data?.id as string | undefined,
      amount: Number.isFinite(amount) ? amount : undefined,
      currency,
      status,
      raw: payload,
    };
  },

  async getStatus(reference: string): Promise<PaymentStatus> {
    // reference is our carta id; look up in our DB is done by caller. This can also query Paddle by transaction id.
    // Minimal implementation: caller checks DB.
    return { status: "unknown", reference };
  },

  async refund(): Promise<{ ok: boolean; error?: string }> {
    // Refunds are handled from admin/Paddle dashboard in later phase. Interface present.
    return { ok: false, error: "Reembolso manual desde Paddle (fase admin)." };
  },
};
