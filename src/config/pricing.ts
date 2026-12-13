export type PlanId = "esencial" | "especial";

export type Plan = {
  id: PlanId;
  name: string;
  priceUsd: number;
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
