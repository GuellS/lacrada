import { PRICING } from "@/config/pricing";

export type PaidPlanId = "esencial" | "especial";

export function getPlanById(planId: string) {
  return PRICING.plans.find((p) => p.id === planId) ?? null;
}

export function getPlanPriceUsdCents(planId: PaidPlanId): number {
  const plan = getPlanById(planId);
  if (!plan) throw new Error("Plan inválido.");
  return Math.round(plan.priceUsd * 100);
}

export function getPaddlePriceId(planId: PaidPlanId): string {
  const map: Record<PaidPlanId, string | undefined> = {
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
