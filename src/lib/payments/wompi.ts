import crypto from "crypto";
import type {
  CheckoutInput,
  CheckoutResult,
  PaymentProvider,
  PaymentStatus,
  WebhookVerification,
} from "./types";

function isProduction() {
  return process.env.WOMPI_ENV === "production";
}

function wompiPublicKey() {
  const key = process.env.WOMPI_PUBLIC_KEY?.trim();
  if (!key) throw new Error("Falta WOMPI_PUBLIC_KEY.");
  const sandbox = !isProduction();
  if (sandbox && key.startsWith("pub_prod_")) {
    throw new Error("Wompi está en sandbox pero WOMPI_PUBLIC_KEY es de producción. Usa una llave pub_test_.");
  }
  if (!sandbox && key.startsWith("pub_test_")) {
    throw new Error("Wompi está en producción pero WOMPI_PUBLIC_KEY es de pruebas. Usa una llave pub_prod_.");
  }
  return key;
}

function wompiIntegritySecret() {
  const secret = process.env.WOMPI_INTEGRITY_SECRET?.trim();
  if (!secret) throw new Error("Falta WOMPI_INTEGRITY_SECRET.");
  const sandbox = !isProduction();
  if (sandbox && secret.startsWith("prod_integrity_")) {
    throw new Error("WOMPI_INTEGRITY_SECRET es de producción pero WOMPI_ENV está en sandbox.");
  }
  if (!sandbox && secret.startsWith("test_integrity_")) {
    throw new Error("WOMPI_INTEGRITY_SECRET es de pruebas pero WOMPI_ENV está en producción.");
  }
  return secret;
}

function wompiEventsSecret() {
  const secret = process.env.WOMPI_EVENTS_SECRET?.trim();
  if (!secret) throw new Error("Falta WOMPI_EVENTS_SECRET.");
  const sandbox = !isProduction();
  if (sandbox && secret.startsWith("prod_events_")) {
    throw new Error("WOMPI_EVENTS_SECRET es de producción pero WOMPI_ENV está en sandbox.");
  }
  if (!sandbox && secret.startsWith("test_events_")) {
    throw new Error("WOMPI_EVENTS_SECRET es de pruebas pero WOMPI_ENV está en producción.");
  }
  return secret;
}

function apiBase() {
  return isProduction() ? "https://production.wompi.co/v1" : "https://sandbox.wompi.co/v1";
}

/** Firma de integridad exigida por el Web Checkout: referencia + monto + moneda + secreto. */
export function buildIntegritySignature(reference: string, amountInCents: number, currency = "COP") {
  const payload = `${reference}${amountInCents}${currency}${wompiIntegritySecret()}`;
  return crypto.createHash("sha256").update(payload).digest("hex");
}

function safeEqual(a: string, b: string) {
  const bufA = Buffer.from(a.toLowerCase(), "utf8");
  const bufB = Buffer.from(b.toLowerCase(), "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

type WompiTransaction = {
  id?: string;
  reference?: string;
  status?: string;
  amount_in_cents?: number;
  currency?: string;
  customer_email?: string;
  payment_method_type?: string;
};

/** Lee una propiedad tipo "transaction.id" dentro de `data`. */
function readProperty(data: Record<string, unknown>, path: string): string {
  const parts = path.split(".");
  let current: unknown = data;
  for (const part of parts) {
    if (!current || typeof current !== "object") return "";
    current = (current as Record<string, unknown>)[part];
  }
  if (current === null || current === undefined) return "";
  return String(current);
}

async function retrieveTransaction(id: string): Promise<WompiTransaction | null> {
  const res = await fetch(`${apiBase()}/transactions/${encodeURIComponent(id)}`, {
    headers: {
      Authorization: `Bearer ${wompiPublicKey()}`,
      "Content-Type": "application/json",
    },
    cache: "no-store",
  });
  if (!res.ok) return null;
  const body = (await res.json().catch(() => null)) as { data?: WompiTransaction } | null;
  return body?.data ?? null;
}

export const wompiProvider: PaymentProvider = {
  name: "wompi",

  async createCheckout(input: CheckoutInput): Promise<CheckoutResult> {
    const amount = Math.round(Number(input.amountCents));
    if (!Number.isFinite(amount) || amount <= 0) {
      throw new Error("Monto inválido para Wompi.");
    }

    const reference = String(input.reference || "").trim();
    if (!reference) throw new Error("Falta la referencia del pago para Wompi.");

    const publicKey = wompiPublicKey().trim();
    const currency = "COP";
    const integrity = buildIntegritySignature(reference, amount, currency);

    // No usar URLSearchParams para claves con ":" (signature:integrity, customer-data:email)
    // porque las codifica como %3A y Wompi puede no reconocerlas.
    const params: string[] = [
      `public-key=${encodeURIComponent(publicKey)}`,
      `currency=${encodeURIComponent(currency)}`,
      `amount-in-cents=${encodeURIComponent(String(amount))}`,
      `reference=${encodeURIComponent(reference)}`,
      `signature:integrity=${encodeURIComponent(integrity)}`,
    ];

    if (input.successUrl) params.push(`redirect-url=${encodeURIComponent(input.successUrl)}`);
    if (input.email) params.push(`customer-data:email=${encodeURIComponent(input.email.trim())}`);

    const checkoutUrl = `https://checkout.wompi.co/p/?${params.join("&")}`;

    // Guardia: evitar enviar valores vacíos/undefined al checkout.
    for (const [k, v] of [
      ["public-key", publicKey],
      ["reference", reference],
      ["currency", currency],
      ["amount-in-cents", String(amount)],
      ["signature:integrity", integrity],
    ] as const) {
      if (!v || v === "undefined" || v === "null") {
        throw new Error(`Configuración de Wompi incompleta: ${k}.`);
      }
    }

    return {
      provider: "wompi",
      checkoutId: reference,
      checkoutUrl,
    };
  },

  async verifyWebhook(_request: Request, rawBody: string): Promise<WebhookVerification> {
    let payload: unknown;
    try {
      payload = JSON.parse(rawBody);
    } catch {
      return { ok: false, error: "JSON inválido." };
    }

    const obj = (payload && typeof payload === "object" ? payload : {}) as Record<string, unknown>;
    const data = (obj.data && typeof obj.data === "object" ? obj.data : {}) as Record<string, unknown>;
    const signature = (obj.signature && typeof obj.signature === "object" ? obj.signature : {}) as Record<string, unknown>;
    const properties = Array.isArray(signature.properties) ? (signature.properties as unknown[]) : [];
    const checksum = typeof signature.checksum === "string" ? signature.checksum : "";
    const timestamp = typeof obj.timestamp === "number" ? obj.timestamp : Number(obj.timestamp);

    if (!checksum || !Number.isFinite(timestamp) || properties.length === 0) {
      return { ok: false, error: "Firma incompleta." };
    }

    const concatenated = properties
      .map((p) => readProperty(data, String(p)))
      .join("");
    const expected = crypto
      .createHash("sha256")
      .update(`${concatenated}${timestamp}${wompiEventsSecret()}`)
      .digest("hex");

    if (!safeEqual(expected, checksum)) {
      return { ok: false, error: "Firma inválida." };
    }

    const transaction = (data.transaction && typeof data.transaction === "object"
      ? data.transaction
      : {}) as WompiTransaction;

    const statusRaw = (transaction.status || "").toUpperCase();
    let status: WebhookVerification["status"] = "pending";
    if (statusRaw === "APPROVED") status = "approved";
    else if (["DECLINED", "VOIDED", "ERROR"].includes(statusRaw)) status = "failed";

    return {
      ok: true,
      eventId: transaction.id,
      eventType: typeof obj.event === "string" ? obj.event : "transaction.updated",
      reference: transaction.reference,
      transactionId: transaction.id,
      amount: typeof transaction.amount_in_cents === "number" ? transaction.amount_in_cents : undefined,
      currency: transaction.currency,
      status,
      raw: payload,
    };
  },

  async getStatus(transactionId: string): Promise<PaymentStatus> {
    const transaction = await retrieveTransaction(transactionId);
    if (!transaction) return { status: "unknown" };
    const s = (transaction.status || "").toUpperCase();
    const status: PaymentStatus["status"] =
      s === "APPROVED"
        ? "approved"
        : s === "DECLINED" || s === "VOIDED" || s === "ERROR"
          ? "failed"
          : s === "PENDING"
            ? "pending"
            : "unknown";
    return { status, transactionId: transaction.id, reference: transaction.reference };
  },

  async refund(): Promise<{ ok: boolean; error?: string }> {
    return { ok: false, error: "Reembolso manual desde el panel de Wompi." };
  },
};
