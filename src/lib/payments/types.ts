export type PaymentProviderName = "paddle" | "dlocal" | "wompi";

export type CheckoutInput = {
  cartaId: string;
  planId: "esencial" | "especial" | "prueba";
  email: string;
  /** Referencia única del pago (la guardamos en `pagos.referencia`). */
  reference: string;
  country?: string;
  currency?: string;
  amountCents: number;
  successUrl: string;
  cancelUrl: string;
};

export type CheckoutResult = {
  provider: PaymentProviderName;
  checkoutId: string;
  checkoutUrl?: string; // for redirect-based providers
  clientToken?: string; // for embedded checkout if needed
};

export type WebhookVerification = {
  ok: boolean;
  eventId?: string;
  eventType?: string;
  reference?: string; // our payment reference
  transactionId?: string;
  amount?: number;
  currency?: string;
  status?: "approved" | "pending" | "failed" | "refunded";
  raw?: unknown;
  error?: string;
};

export type PaymentStatus = {
  status: "pending" | "approved" | "failed" | "refunded" | "unknown";
  transactionId?: string;
  reference?: string;
};

export interface PaymentProvider {
  name: PaymentProviderName;
  createCheckout(input: CheckoutInput): Promise<CheckoutResult>;
  verifyWebhook(request: Request, rawBody: string): Promise<WebhookVerification>;
  getStatus(reference: string): Promise<PaymentStatus>;
  refund(transactionId: string, amount?: number): Promise<{ ok: boolean; error?: string }>;
}
