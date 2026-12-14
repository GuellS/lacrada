export type PlanId = "esencial" | "especial";
export type PriceCurrency = "USD" | "COP";

export type Plan = {
  id: PlanId;
  name: string;
  /** Precio internacional en dólares. */
  priceUsd: number;
  /** Precio para Colombia en pesos (sin centavos). */
  priceCop: number;
  currencyBase: "USD";
  description: string;
  features: string[];
  photoLimit: number;
  linkDurationLabel: string;
  highlighted?: boolean;
  ctaLabel: string;
};

export const PRICING = {
  currencyBase: "USD" as const,
  plans: [
    {
      id: "esencial",
      name: "Esencial",
      priceUsd: 4.99,
      priceCop: 19900,
      currencyBase: "USD",
      description: "Lo esencial para decir lo que sientes, con un detalle hermoso.",
      features: [
        "1 plantilla a elección",
        "Hasta 5 fotos",
        "Enlace personal para compartir",
        "Enlace activo por 1 año",
      ],
      photoLimit: 5,
      linkDurationLabel: "1 año",
      ctaLabel: "Elegir Esencial",
    },
    {
      id: "especial",
      name: "Especial",
      priceUsd: 7.99,
      priceCop: 29900,
      currencyBase: "USD",
      description: "Para cuando quieres que la carta se sienta inolvidable.",
      features: [
        "Todo lo de Esencial",
        "Hasta 15 fotos",
        "Música",
        "Contador de tiempo juntos",
        "Código QR descargable",
      ],
      photoLimit: 15,
      linkDurationLabel: "1 año",
      highlighted: true,
      ctaLabel: "Elegir Especial",
    },
  ] satisfies Plan[],
};

export function formatUsd(amount: number): string {
  return `US$${amount.toFixed(2).replace(".", ",")}`;
}

export function formatCop(amount: number): string {
  return `$${Math.round(amount).toLocaleString("es-CO")}`;
}

export function formatPrice(amount: number, currency: PriceCurrency): string {
  return currency === "COP" ? `${formatCop(amount)} COP` : `${formatUsd(amount)} USD`;
}

export function getPlanAmount(plan: Pick<Plan, "priceUsd" | "priceCop">, currency: PriceCurrency): number {
  return currency === "COP" ? plan.priceCop : plan.priceUsd;
}

/** Monto en la unidad mínima que espera la pasarela (centavos). */
export function toCents(amount: number): number {
  return Math.round(amount * 100);
}
