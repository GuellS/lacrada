import crypto from "crypto";
import type {
  CheckoutInput,
  CheckoutResult,
  PaymentProvider,
  PaymentStatus,
  WebhookVerification,
} from "./types";
import { getAppUrl } from "./config";

function baseUrl() {
  return process.env.DLOCAL_ENV === "production"
    ? "https://api.dlocalgo.com/v1"
    : "https://api-sbx.dlocalgo.com/v1";
}

function creds() {
  const apiKey = process.env.DLOCAL_API_KEY;
  const secretKey = process.env.DLOCAL_SECRET_KEY;
  if (!apiKey || !secretKey) {
    throw new Error("Faltan DLOCAL_API_KEY o DLOCAL_SECRET_KEY.");
  }
  return { apiKey, secretKey };
}

function authHeader() {
  const { apiKey, secretKey } = creds();
  return `Bearer ${apiKey}:${secretKey}`;
}

function parseDlocalSignature(header: string | null): string | null {
  if (!header) return null;
  // Expected: "V2-HMAC-SHA256, Signature: <hex>"
  const m = header.match(/Signature:\s*([a-f0-9]+)/i);
  return m?.[1] ?? null;
}

function verifySignature(rawBody: string, header: string | null): boolean {
  const provided = parseDlocalSignature(header);
  if (!provided) return false;
  const { apiKey, secretKey } = creds();
  const message = `${apiKey}${rawBody}`;
  const computed = crypto.createHmac("sha256", secretKey).update(message).digest("hex");
  try {
    const a = Buffer.from(computed, "hex");
    const b = Buffer.from(provided, "hex");
    if (a.length !== b.length) return false;
    return crypto.timingSafeEqual(a, b);
  } catch {
    return false;
  }
}

type DlocalPayment = {
  id?: string;
  amount?: number;
  currency?: string;
  status?: string;
  status_detail?: string;
  order_id?: string;
  description?: string;
  redirect_url?: string;
  success_url?: string;
  back_url?: string;
  notification_url?: string;
};

async function retrievePayment(paymentId: string): Promise<DlocalPayment | null> {
  const res = await fetch(`${baseUrl()}/payments/${encodeURIComponent(paymentId)}`, {
    headers: {
      Authorization: authHeader(),
      "Content-Type": "application/json",
    },
    cache: "no-store",
  });
  if (!res.ok) return null;
  return (await res.json()) as DlocalPayment;
}

export const dlocalProvider: PaymentProvider = {
  name: "dlocal",

  async createCheckout(input: CheckoutInput): Promise<CheckoutResult> {
    const appUrl = getAppUrl();
    const amount = Number((input.amountCents / 100).toFixed(2));
    if (!Number.isFinite(amount) || amount <= 0) {
      throw new Error("Monto inválido para dLocal Go.");
    }

    const res = await fetch(`${baseUrl()}/payments`, {
      method: "POST",
      headers: {
        Authorization: authHeader(),
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        currency: input.currency || "USD",
        amount,
        order_id: input.reference || input.cartaId,
        description: `Lacrada - plan ${input.planId}`,
        success_url: input.successUrl,
        back_url: input.cancelUrl,
        notification_url: `${appUrl}/api/payments/dlocal/webhook`,
        payer: { email: input.email },
      }),
    });

    const data = (await res.json().catch(() => null)) as DlocalPayment | { message?: string; code?: number } | null;
    if (!res.ok || !data || !("id" in data) || !data.id) {
      const msg = (data && "message" in data && data.message) || "No se pudo crear el pago con dLocal Go.";
      throw new Error(msg);
    }

    return {
      provider: "dlocal",
      checkoutId: String(data.id),
      checkoutUrl: data.redirect_url,
    };
  },

  async verifyWebhook(request: Request, rawBody: string): Promise<WebhookVerification> {
    const ok = verifySignature(rawBody, request.headers.get("authorization"));
    if (!ok) return { ok: false, error: "Firma inválida." };

    let payload: unknown;
    try {
      payload = JSON.parse(rawBody);
    } catch {
      return { ok: false, error: "JSON inválido." };
    }

    const obj = (payload && typeof payload === "object" ? payload : {}) as Record<string, unknown>;
    const paymentId = typeof obj.payment_id === "string" ? obj.payment_id : undefined;
    if (!paymentId) {
      // Could be a refund notification; ignore safely.
      return { ok: true, status: "pending", raw: payload, eventType: "unknown" };
    }

    const payment = await retrievePayment(paymentId);
    if (!payment) {
      return { ok: false, error: "No se pudo consultar el pago en dLocal Go." };
    }

    const statusRaw = (payment.status || "").toUpperCase();
    let status: WebhookVerification["status"] = "pending";
    if (statusRaw === "PAID") status = "approved";
    else if (statusRaw === "REJECTED" || statusRaw === "CANCELLED" || statusRaw === "EXPIRED") status = "failed";

    // dLocal amount is in currency units; convert to cents for comparison.
    const amountCents =
      typeof payment.amount === "number" && Number.isFinite(payment.amount)
        ? Math.round(payment.amount * 100)
        : undefined;

    return {
      ok: true,
      eventId: paymentId,
      eventType: `payment.${statusRaw.toLowerCase() || "unknown"}`,
      reference: payment.order_id, // we set order_id = cartaId
      transactionId: payment.id,
      amount: amountCents,
      currency: payment.currency,
      status,
      raw: { notification: payload, payment },
    };
  },

  async getStatus(reference: string): Promise<PaymentStatus> {
    // reference is payment id
    const payment = await retrievePayment(reference);
    if (!payment) return { status: "unknown", reference };
    const s = (payment.status || "").toUpperCase();
    const status: PaymentStatus["status"] =
      s === "PAID" ? "approved" : s === "PENDING" ? "pending" : s === "REJECTED" || s === "CANCELLED" ? "failed" : "unknown";
    return { status, transactionId: payment.id, reference: payment.order_id };
  },

  async refund(): Promise<{ ok: boolean; error?: string }> {
    return { ok: false, error: "Reembolso manual desde dLocal Go (fase admin)." };
  },
};
