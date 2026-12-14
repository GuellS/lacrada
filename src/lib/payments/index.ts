import { dlocalProvider } from "./dlocal";
import { paddleProvider } from "./paddle";
import { wompiProvider } from "./wompi";
import type { PaymentProvider, PaymentProviderName } from "./types";
import type { PriceCurrency } from "@/config/pricing";

export function getPaymentProviderName(): PaymentProviderName {
  const v = (process.env.PAYMENT_PROVIDER || "paddle").toLowerCase();
  if (v === "dlocal") return "dlocal";
  if (v === "wompi") return "wompi";
  return "paddle";
}

/** Proveedor internacional para pagos con tarjeta en USD. */
export function getInternationalProvider(): PaymentProvider {
  return getPaymentProviderName() === "dlocal" ? dlocalProvider : paddleProvider;
}

export function getProviderByName(name: PaymentProviderName): PaymentProvider {
  if (name === "dlocal") return dlocalProvider;
  if (name === "wompi") return wompiProvider;
  return paddleProvider;
}

/** COP se cobra con Wompi (Nequi, Daviplata, PSE y tarjetas). USD con Paddle/dLocal. */
export function getProviderForCurrency(currency: PriceCurrency): PaymentProvider {
  return currency === "COP" ? wompiProvider : getInternationalProvider();
}

export function isWompiConfigured(): boolean {
  return Boolean(
    process.env.WOMPI_PUBLIC_KEY &&
      process.env.WOMPI_INTEGRITY_SECRET &&
      process.env.WOMPI_EVENTS_SECRET
  );
}

/** País detectado por Vercel (cabecera de geolocalización). */
export function getRequestCountry(request: Request): string | null {
  return (
    request.headers.get("x-vercel-ip-country") ||
    request.headers.get("cf-ipcountry") ||
    null
  );
}

export function getDefaultCurrency(request: Request): PriceCurrency {
  const override = (process.env.DEFAULT_CURRENCY || "").toUpperCase();
  if (override === "COP" || override === "USD") return override;
  const country = getRequestCountry(request);
  if (country && country.toUpperCase() === "CO") return "COP";
  return "USD";
}

export function getPaymentProvider(): PaymentProvider {
  return getProviderByName(getPaymentProviderName());
}

export { paddleProvider, dlocalProvider, wompiProvider };
