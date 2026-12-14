import { PRICING, toCents, type PriceCurrency, type PlanId } from "@/config/pricing";

export type PaidPlanId = PlanId;

export function getPlanById(planId: string) {
  return PRICING.plans.find((p) => p.id === planId) ?? null;
}

export function getPlanPriceCents(planId: PaidPlanId, currency: PriceCurrency = "USD"): number {
  const plan = getPlanById(planId);
  if (!plan) throw new Error("Plan inválido.");
  return toCents(currency === "COP" ? plan.priceCop : plan.priceUsd);
}

export function getPlanPriceUsdCents(planId: PaidPlanId): number {
  return getPlanPriceCents(planId, "USD");
}

export function getPaddlePriceId(planId: "esencial" | "especial"): string {
  const map: Record<"esencial" | "especial", string | undefined> = {
    esencial: process.env.PADDLE_PRICE_ESENCIAL_ID,
    especial: process.env.PADDLE_PRICE_ESPECIAL_ID,
  };
  const id = map[planId];
  if (!id) throw new Error(`Falta configurar el precio de Paddle para el plan ${planId}.`);
  return id;
}

export function getAppUrl() {
  return process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
}
